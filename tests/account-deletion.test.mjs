import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";

function loadService(path, admin) {
  const source = fs.readFileSync(new URL(path, import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const exports = {};
  vm.runInNewContext(compiled, {
    exports, crypto, console: { error() {} },
    require: () => ({ createAdminClient: () => admin }),
  });
  return exports;
}

function fixture() {
  const operation = { user_id: "user", completed_at: null };
  const files = { avatars: ["avatar"], "vehicle-photos": ["photo"] };
  const state = {
    pending: true, activeWrites: 0, runner: null, deleted: false,
    listings: 0, failRemove: false, failAuth: false,
    failCompletion: false, leaveFile: false, beforeList: null,
  };
  const admin = {
    rpc(name, args) {
      if (name === "begin_account_deletion") {
        return { async single() {
          state.pending = true;
          return { data: { ...operation } };
        } };
      }
      return (async () => {
        if (name === "claim_account_deletion") {
          if (state.activeWrites || state.runner) return { data: false };
          state.runner = args.claim_id;
          return { data: true };
        }
        if (name === "begin_account_file_write") {
          if (state.pending) return { data: false };
          state.activeWrites++;
          return { data: true };
        }
        if (name === "finish_account_file_write") {
          state.activeWrites--;
          return {};
        }
        throw new Error(name);
      })();
    },
    from() {
      return { update(values) {
        const query = {
          eq() { return query; }, select() { return query; },
          async single() {
            if (values.completed_at && state.failCompletion) return { error: new Error("checkpoint") };
            if ("runner_id" in values) state.runner = values.runner_id;
            Object.assign(operation, values);
            return { data: { user_id: "user" } };
          },
        };
        return query;
      } };
    },
    storage: { from: (bucket) => ({
      async list(folder, { offset, limit }) {
        state.listings++;
        if (state.beforeList) await state.beforeList();
        return { data: files[bucket].slice(offset, offset + limit).map((name) => ({ id: name, name })) };
      },
      async remove(paths) {
        if (state.failRemove) return { error: new Error("storage") };
        if (!state.leaveFile) files[bucket] = files[bucket].filter((name) => !paths.includes(`user/${name}`));
        return {};
      },
    }) },
    auth: { admin: {
      async getUserById() {
        return state.deleted ? { error: { code: "user_not_found" } } : {};
      },
      async deleteUser() {
        if (state.failAuth) return { error: new Error("auth") };
        state.deleted = true;
        return {};
      },
    } },
  };
  const deletion = loadService("../src/features/auth/services/account-deletion.service.ts", admin);
  const writes = loadService("../src/shared/services/account-file-write.service.ts", admin);
  const resume = async () => await deletion.resumeDeletion(admin, { ...operation });
  return { admin, operation, state, files, deletion, writes, resume };
}

test("deletion waits for a registered upload and rejects subsequent uploads", async () => {
  const f = fixture();
  f.state.pending = false;
  const started = Promise.withResolvers();
  const finish = Promise.withResolvers();
  const upload = f.writes.withAccountFileWrite("user", async () => {
    started.resolve();
    await finish.promise;
  });
  await started.promise;
  await f.deletion.getOrCreateDeletionOperation(f.admin, "user");
  assert.equal((await f.resume()).status, "cleanup_pending");
  assert.equal(f.state.listings, 0);
  await assert.rejects(f.writes.withAccountFileWrite("user", async () => {
    assert.fail("A later upload must not run");
  }), /being deleted/);
  finish.resolve();
  await upload;
  assert.equal((await f.resume()).status, "deleted");
});

test("two deletion requests cannot clean storage concurrently", async () => {
  const f = fixture();
  const started = Promise.withResolvers();
  const finish = Promise.withResolvers();
  f.state.beforeList = async () => { started.resolve(); await finish.promise; };
  const first = f.resume();
  await started.promise;
  assert.equal((await f.resume()).status, "cleanup_pending");
  assert.equal(f.state.listings, 1);
  finish.resolve();
  assert.equal((await first).status, "deleted");
  assert.equal(f.state.runner, null);
});

test("verification prevents Auth deletion when storage still contains a file", async () => {
  const f = fixture();
  f.state.leaveFile = true;
  assert.equal((await f.resume()).status, "cleanup_pending");
  assert.equal(f.state.deleted, false);
  assert.equal(f.state.runner, null);
});

test("retry rechecks buckets even when an earlier checkpoint says they are clean", async () => {
  const f = fixture();
  f.operation.avatars_removed = true;
  f.operation.vehicle_photos_removed = true;
  assert.equal((await f.resume()).status, "deleted");
  assert.equal(f.files.avatars.length + f.files["vehicle-photos"].length, 0);
});

for (const failure of ["failRemove", "failAuth", "failCompletion"]) {
  test(`retry recovers after ${failure} and releases the claim`, async () => {
    const f = fixture();
    f.state[failure] = true;
    assert.equal((await f.resume()).status, "cleanup_pending");
    assert.equal(f.state.runner, null);
    f.state[failure] = false;
    assert.equal((await f.resume()).status, "deleted");
  });
}

test("failed uploads release their registration in finally", async () => {
  const f = fixture();
  f.state.pending = false;
  await assert.rejects(f.writes.withAccountFileWrite("user", async () => {
    throw new Error("upload failed");
  }), /upload failed/);
  assert.equal(f.state.activeWrites, 0);
});
