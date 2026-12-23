import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";

export type DeleteResult =
  | { status: "deleted" }
  | { status: "cleanup_pending" }
  | { status: "not_started" };

type AdminClient = ReturnType<typeof createAdminClient>;
type DeletionOperation = {
  user_id: string;
  avatars_removed: boolean;
  vehicle_photos_removed: boolean;
  completed_at: string | null;
};

export async function getOrCreateDeletionOperation(
  admin: AdminClient,
  userId: string,
): Promise<DeletionOperation> {
  const { data, error } = await admin
    .rpc("begin_account_deletion", { account_id: userId })
    .single<DeletionOperation>();
  if (error) throw error;
  if (!data) throw new Error("Missing account deletion operation");
  return data;
}

async function listUserFiles(admin: AdminClient, userId: string, bucketName: string) {
  const bucket = admin.storage.from(bucketName);
  const paths: string[] = [];

  async function collectFiles(folder: string): Promise<void> {
    for (let offset = 0; ; offset += 100) {
      const { data, error } = await bucket.list(folder, {
        limit: 100,
        offset,
        sortBy: { column: "name", order: "asc" },
      });
      if (error) throw error;
      if (!data) throw new Error("Missing storage listing");
      for (const entry of data) {
        const path = `${folder}/${entry.name}`;
        if (entry.id) paths.push(path);
        else await collectFiles(path);
      }
      if (data.length < 100) return;
    }
  }

  // Finish pagination before removing files so offsets cannot shift.
  await collectFiles(userId);
  return paths;
}

async function removeUserFiles(admin: AdminClient, userId: string, bucketName: string) {
  const bucket = admin.storage.from(bucketName);
  const paths = await listUserFiles(admin, userId, bucketName);
  for (let offset = 0; offset < paths.length; offset += 100) {
    const { error } = await bucket.remove(paths.slice(offset, offset + 100));
    if (error) throw error;
  }
}

export async function resumeDeletion(
  admin: AdminClient,
  operation: DeletionOperation,
): Promise<DeleteResult> {
  if (operation.completed_at) return { status: "deleted" };

  const runnerId = crypto.randomUUID();
  let claimed = false;
  let identityDeleted = false;
  try {
    const { data, error: claimError } = await admin.rpc("claim_account_deletion", {
      account_id: operation.user_id,
      claim_id: runnerId,
    });
    if (claimError) throw claimError;
    if (data !== true) return { status: "cleanup_pending" };
    claimed = true;

    for (const [bucket, checkpoint] of [
      ["avatars", "avatars_removed"],
      ["vehicle-photos", "vehicle_photos_removed"],
    ] as const) {
      // Re-list even completed stages: checkpoints do not prove files are absent.
      await removeUserFiles(admin, operation.user_id, bucket);
      const { error } = await admin
        .from("account_deletion_operations")
        .update({ [checkpoint]: true })
        .eq("user_id", operation.user_id)
        .eq("runner_id", runnerId)
        .select("user_id")
        .single();
      if (error) throw error;
    }

    // Admission is closed and all registered writes have finished before claiming.
    // Verify both buckets immediately before touching the identity.
    for (const bucket of ["avatars", "vehicle-photos"]) {
      if ((await listUserFiles(admin, operation.user_id, bucket)).length) {
        return { status: "cleanup_pending" };
      }
    }

    // Recover if Auth deletion succeeded but recording completion failed.
    const { error: lookupError } = await admin.auth.admin.getUserById(operation.user_id);
    if (lookupError && lookupError.code !== "user_not_found") throw lookupError;
    if (!lookupError) {
      const { error } = await admin.auth.admin.deleteUser(operation.user_id);
      if (error && error.code !== "user_not_found") throw error;
    }
    identityDeleted = true;

    const { error } = await admin
      .from("account_deletion_operations")
      .update({ completed_at: new Date().toISOString() })
      .eq("user_id", operation.user_id)
      .eq("runner_id", runnerId)
      .select("user_id")
      .single();
    if (error) throw error;
    return { status: "deleted" };
  } catch (deletionError) {
    console.error(
      identityDeleted
        ? "Account deleted; completion checkpoint remains pending"
        : "Account deletion remains pending",
      { userId: operation.user_id, deletionError },
    );
    // A checkpoint failure cannot restore the identity or its authenticated session.
    return { status: identityDeleted ? "deleted" : "cleanup_pending" };
  } finally {
    if (claimed) {
      try {
        const { error } = await admin
          .from("account_deletion_operations")
          .update({ runner_id: null, runner_started_at: null })
          .eq("user_id", operation.user_id)
          .eq("runner_id", runnerId)
          .select("user_id")
          .single();
        if (error) throw error;
      } catch (releaseError) {
        // Never allow another runner to take over while completion is uncertain.
        console.error("Could not release account deletion runner", {
          userId: operation.user_id,
          runnerId,
          releaseError,
        });
      }
    }
  }
}

export async function reconcileDeletedAccounts(after?: string) {
  const admin = createAdminClient();
  const batchSize = 20;
  let query = admin
    .from("account_deletion_operations")
    .select("user_id, avatars_removed, vehicle_photos_removed, completed_at")
    .is("completed_at", null)
    .is("runner_id", null)
    .order("user_id")
    .limit(batchSize);
  if (after) query = query.gt("user_id", after);

  const { data: operations, error } = await query.returns<DeletionOperation[]>();
  if (error) throw error;

  for (const operation of operations) {
    const { error: lookupError } = await admin.auth.admin.getUserById(operation.user_id);
    // This maintenance path only reconciles accounts whose identity is already gone.
    if (!lookupError) continue;
    if (lookupError.code !== "user_not_found") throw lookupError;
    // Reuse admission checks, exclusive claims and verified storage cleanup.
    await resumeDeletion(admin, operation);
  }

  return {
    checked: operations.length,
    nextAfter: operations.length === batchSize ? operations[operations.length - 1].user_id : null,
  };
}
