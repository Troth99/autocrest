import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";

// Call only after verifying the session and deriving userId from that session.
export async function withAccountFileWrite<T>(
  userId: string,
  operation: () => Promise<T>,
): Promise<T> {
  const admin = createAdminClient();
  const writeId = crypto.randomUUID();
  const args = { account_id: userId, write_id: writeId };
  const { data: admitted, error } = await admin.rpc("begin_account_file_write", args);
  if (error) {
    console.error("Could not register account file write", { userId, writeId, error });
    throw new Error("Could not start the file update. Please try again.");
  }
  if (admitted !== true) {
    throw new Error("Your account is being deleted. File updates are disabled.");
  }

  try {
    return await operation();
  } finally {
    try {
      const { error: finishError } = await admin.rpc("finish_account_file_write", args);
      if (finishError) throw finishError;
    } catch (finishError) {
      // Retain the registration on failure: deletion must not race an uncertain write.
      console.error("Could not release account file write", { userId, writeId, finishError });
    }
  }
}
