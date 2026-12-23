import { before, test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs";
import { setTimeout } from "node:timers/promises";

// Opt in only with a fresh, disposable local database. Never load app credentials.
const database = process.env.ACCOUNT_DELETION_TEST_DATABASE_URL;
const psql = process.env.PSQL_BIN || "psql";
const execute = promisify(execFile);
const options = { skip: !database };

if (database) {
  const url = new URL(database);
  if (!["localhost", "127.0.0.1"].includes(url.hostname)
    || !url.pathname.startsWith("/autocrest_deletion_test")) {
    throw new Error("Use a disposable local autocrest_deletion_test database");
  }
}

async function sql(query) {
  const { stdout } = await execute(psql, [
    database, "-X", "-A", "-t", "-v", "ON_ERROR_STOP=1", "-c", query,
  ], { timeout: 15000 });
  return stdout.trim();
}

before(async () => {
  if (!database) return;
  await sql(`
    DO $$ BEGIN
      IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'anon') THEN CREATE ROLE anon; END IF;
      IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'authenticated') THEN CREATE ROLE authenticated; END IF;
      IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'service_role') THEN CREATE ROLE service_role BYPASSRLS; END IF;
    END $$;
    CREATE SCHEMA private;
    CREATE SCHEMA auth;
    CREATE SCHEMA storage;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$
      SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
    $$;
    GRANT USAGE ON SCHEMA public, private, auth, storage TO authenticated;
    CREATE TABLE storage.objects (id uuid PRIMARY KEY, bucket_id text, name text);
    ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;
    CREATE POLICY ownership_stub ON storage.objects FOR ALL TO authenticated USING (true) WITH CHECK (true);
    GRANT SELECT, INSERT, UPDATE ON storage.objects TO authenticated;
    DO $$ DECLARE target text; BEGIN
      FOREACH target IN ARRAY ARRAY['profiles', 'vehicles', 'vehicle_photos', 'vehicle_services', 'vehicle_expenses'] LOOP
        EXECUTE format('CREATE TABLE public.%I (id uuid)', target);
        EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', target);
        EXECUTE format('CREATE POLICY ownership_stub ON public.%I FOR ALL TO authenticated USING (true) WITH CHECK (true)', target);
        EXECUTE format('GRANT SELECT, INSERT, UPDATE ON public.%I TO authenticated', target);
      END LOOP;
    END $$;
  `);
  for (const migration of [
    "202612230001_account_deletion_operations.sql",
    "202612230002_serialize_account_deletion.sql",
  ]) {
    await sql(fs.readFileSync(new URL(`../supabase/migrations/${migration}`, import.meta.url), "utf8"));
  }
});

test("SQL: active writes block a runner; deletion rejects later write admission", options, async () => {
  const user = "00000000-0000-4000-8000-000000000001";
  const write = "00000000-0000-4000-8000-000000000002";
  const runner = "00000000-0000-4000-8000-000000000003";
  assert.equal(await sql(`SELECT public.begin_account_file_write('${user}', '${write}')`), "t");
  await sql(`SELECT public.begin_account_deletion('${user}')`);
  assert.equal(await sql(`SELECT public.claim_account_deletion('${user}', '${runner}')`), "f");
  assert.equal(await sql(`SELECT public.begin_account_file_write('${user}', gen_random_uuid())`), "f");
  await sql(`SELECT public.finish_account_file_write('${user}', '${write}')`);
  assert.equal(await sql(`SELECT public.claim_account_deletion('${user}', '${runner}')`), "t");
});

test("SQL: competing sessions get exactly one deletion claim", options, async () => {
  const user = "00000000-0000-4000-8000-000000000010";
  await sql(`SELECT public.begin_account_deletion('${user}')`);
  const results = await Promise.all([
    sql(`SELECT public.claim_account_deletion('${user}', gen_random_uuid())`),
    sql(`SELECT public.claim_account_deletion('${user}', gen_random_uuid())`),
  ]);
  assert.deepEqual(results.sort(), ["f", "t"]);
});

test("SQL: write admission waits for an uncommitted deletion gate", options, async () => {
  const user = "00000000-0000-4000-8000-000000000020";
  const gate = sql(`
    BEGIN;
    SET LOCAL application_name = 'autocrest-deletion-test-lock';
    SELECT public.begin_account_deletion('${user}');
    SELECT pg_sleep(1);
    COMMIT;
  `);
  let locked = false;
  for (let attempt = 0; attempt < 30; attempt++) {
    const result = await sql(`SELECT EXISTS (
      SELECT FROM pg_locks l JOIN pg_stat_activity a ON l.pid = a.pid
      WHERE a.application_name = 'autocrest-deletion-test-lock'
        AND l.locktype = 'advisory' AND l.granted
    )`);
    if (result === "t") { locked = true; break; }
    await setTimeout(10);
  }
  assert.equal(locked, true);
  const admission = await sql(`SELECT public.begin_account_file_write('${user}', gen_random_uuid())`);
  await gate;
  assert.equal(admission, "f");
});

test("SQL: policies reject storage and profile writes for a deleting account", options, async () => {
  const user = "00000000-0000-4000-8000-000000000030";
  const asUser = (query) => `BEGIN; SET LOCAL ROLE authenticated;
    SELECT set_config('request.jwt.claim.sub', '${user}', true); ${query}; COMMIT;`;
  await sql(asUser("INSERT INTO storage.objects VALUES (gen_random_uuid(), 'avatars', 'before')"));
  await sql(`SELECT public.begin_account_deletion('${user}')`);
  await assert.rejects(sql(asUser("INSERT INTO storage.objects VALUES (gen_random_uuid(), 'avatars', 'after')")), /row-level security/);
  await assert.rejects(sql(asUser("INSERT INTO public.profiles VALUES (gen_random_uuid())")), /row-level security/);
  assert.equal(await sql("SELECT has_function_privilege('authenticated', 'public.begin_account_file_write(uuid,uuid)', 'execute')"), "f");
});

test("SQL: storage policy rechecks deletion after waiting for its transaction", options, async () => {
  const user = "00000000-0000-4000-8000-000000000040";
  const gate = sql(`
    BEGIN;
    SET LOCAL application_name = 'autocrest-storage-policy-test';
    SELECT public.begin_account_deletion('${user}');
    SELECT pg_sleep(1);
    COMMIT;
  `);
  let locked = false;
  for (let attempt = 0; attempt < 30; attempt++) {
    if (await sql(`SELECT EXISTS (
      SELECT FROM pg_locks l JOIN pg_stat_activity a ON l.pid = a.pid
      WHERE a.application_name = 'autocrest-storage-policy-test'
        AND l.locktype = 'advisory' AND l.granted
    )`) === "t") {
      locked = true;
      break;
    }
    await setTimeout(10);
  }
  assert.equal(locked, true);
  await assert.rejects(sql(`
    BEGIN; SET LOCAL ROLE authenticated;
    SELECT set_config('request.jwt.claim.sub', '${user}', true);
    INSERT INTO storage.objects VALUES (gen_random_uuid(), 'vehicle-photos', 'late-file');
    COMMIT;
  `), /row-level security/);
  await gate;
});

test("SQL: another account remains able to upload and update its profile", options, async () => {
  const user = "00000000-0000-4000-8000-000000000050";
  await sql(`
    BEGIN; SET LOCAL ROLE authenticated;
    SELECT set_config('request.jwt.claim.sub', '${user}', true);
    INSERT INTO storage.objects VALUES (gen_random_uuid(), 'avatars', 'allowed');
    INSERT INTO public.profiles VALUES ('${user}');
    UPDATE public.profiles SET id = id WHERE id = '${user}';
    COMMIT;
  `);
  assert.equal(await sql(`SELECT public.begin_account_file_write('${user}', gen_random_uuid())`), "t");
});
