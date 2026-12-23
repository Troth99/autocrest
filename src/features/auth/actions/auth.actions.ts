"use server";

import { cookies } from "next/headers";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  getOrCreateDeletionOperation,
  resumeDeletion,
  type DeleteResult,
} from "@/features/auth/services/account-deletion.service";
import requireUserWithMfa from "@/shared/services/auth-session.service";
import { cookieOptions } from "@/lib/supabase/auth-cookie-options";
import {
  REMEMBER_ME_COOKIE,
  REMEMBER_ME_MAX_AGE,
} from "@/lib/supabase/session-cookie-options";
import {
  createLoginSchema,
  type LoginFormValues,
} from "@/features/auth/validators/login.validator";
import {
  createRegisterSchema,
  type RegisterFormValues,
} from "@/features/auth/validators/register.validator";
import { getFieldErrors } from "@/shared/validators/getFieldErrors";

async function saveRememberMePreference(rememberMe: boolean) {
  const cookieStore = await cookies();

  cookieStore.set(REMEMBER_ME_COOKIE, String(rememberMe), {
    ...cookieOptions,
    ...(rememberMe ? { maxAge: REMEMBER_ME_MAX_AGE } : {}),
  });
}

async function saveEmailProvider() {
  const cookieStore = await cookies();
  cookieStore.set("autocrest-login-provider", "email", cookieOptions);
}

export async function registerUser(input: unknown) {
  // initialize i18n and bind the translation function
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);

  const result = createRegisterSchema(i18n).safeParse(input);
  if (!result.success) {
    return { errors: getFieldErrors<keyof RegisterFormValues>(result.error) };
  }
  const { username, email, password } = result.data;
  const supabase = await createClient();
  const { data: taken, error: availabilityError } = await supabase.rpc(
    "is_username_taken",
    { candidate_username: username },
  );
  if (availabilityError || typeof taken !== "boolean") {
    return {
      errors: {
        username: t(
          msg`Unable to check username availability. Please try again.`,
        ),
      },
    };
  }
  if (taken) {
    return {
      errors: {
        username: t(
          msg`This username is already taken. Please choose another one.`,
        ),
      },
    };
  }

  // Set the preference before signup can write session cookies.
  await saveRememberMePreference(true);
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { username } },
  });
  if (error) {
    // Translate known provider errors and keep unexpected responses user-friendly.
    switch (error.code) {
      case "user_already_exists":
      case "email_exists":
        return {
          errors: { email: t(msg`An account with this email already exists.`) },
        };
      case "weak_password":
        return {
          errors: { password: t(msg`Please choose a stronger password.`) },
        };
      case "over_email_send_rate_limit":
      case "over_request_rate_limit":
        return {
          errors: {
            email: t(msg`Too many sign-up attempts. Please try again later.`),
          },
        };
      case "signup_disabled":
        return {
          errors: {
            email: t(msg`Account registration is currently unavailable.`),
          },
        };
      case "email_address_invalid":
        return { errors: { email: t(msg`Invalid email address.`) } };
      default:
        return {
          errors: {
            email: t(msg`Could not create your account. Please try again.`),
          },
        };
    }
  }
  if (data.user && data.user.identities?.length === 0) {
    return {
      errors: { email: t(msg`An account with this email already exists.`) },
    };
  }
  if (!data.session) {
    return {
      errors: {
        email: t(
          msg`Your account was created, but you could not be signed in. Please try signing in.`,
        ),
      },
    };
  }
  await saveEmailProvider();
  return { errors: {} };
}

export async function loginUser(input: LoginFormValues) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const result = createLoginSchema(i18n).safeParse(input);
  if (!result.success) {
    return {
      errors: getFieldErrors<keyof LoginFormValues>(result.error),
    };
  }
  const { email, password, rememberMe } = result.data;
  await saveRememberMePreference(rememberMe);
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    const message =
      error.code === "invalid_credentials"
        ? t(msg`Invalid email or password.`)
        : t(msg`Could not sign in. Please try again.`);
    return { errors: { email: message, password: message } };
  }
  await saveEmailProvider();
  return { errors: {} };
}

export async function logoutUser(): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  const cookieStore = await cookies();
  cookieStore.delete("autocrest-login-provider");
}

export async function deleteUserAccount(confirmation: string): Promise<DeleteResult> {
  if (confirmation !== "delete") return { status: "not_started" };

  let session;
  let admin;
  try {
    session = await requireUserWithMfa();
    admin = createAdminClient();
  } catch {
    return { status: "not_started" };
  }

  let result: DeleteResult;
  try {
    const operation = await getOrCreateDeletionOperation(admin, session.user.id);
    result = await resumeDeletion(admin, operation);
  } catch {
    // The operation may have committed even if its response was lost.
    return { status: "cleanup_pending" };
  }
  if (result.status !== "deleted") return result;

  try {
    await session.supabase.auth.signOut({ scope: "local" });
    const cookieStore = await cookies();
    cookieStore.delete("autocrest-login-provider");
    cookieStore.delete(REMEMBER_ME_COOKIE);
  } catch {
    // Browser session cleanup cannot undo confirmed account deletion.
  }
  return result;
}
