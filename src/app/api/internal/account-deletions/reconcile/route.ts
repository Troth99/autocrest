import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { reconcileDeletedAccounts } from "@/features/auth/services/account-deletion.service";

export const runtime = "nodejs";
export const maxDuration = 70;

export async function POST(request: Request) {
  const secret = process.env.ACCOUNT_DELETION_RECOVERY_SECRET;
  if (!secret) {
    return Response.json({ error: "Recovery is not configured." }, { status: 503 });
  }

  const expected = Buffer.from(`Bearer ${secret}`);
  const supplied = Buffer.from(request.headers.get("authorization") ?? "");
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const after = new URL(request.url).searchParams.get("after");
  if (after !== null && !z.uuid().safeParse(after).success) {
    return Response.json({ error: "Invalid recovery cursor." }, { status: 400 });
  }

  try {
    return Response.json(await reconcileDeletedAccounts(after ?? undefined));
  } catch (recoveryError) {
    console.error("Account deletion reconciliation failed", { recoveryError });
    return Response.json({ error: "Recovery could not be completed." }, { status: 503 });
  }
}
