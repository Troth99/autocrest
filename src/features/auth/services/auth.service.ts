"use server";

import { cookies } from "next/headers";
import { t } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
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
  const i18n = await initLingui();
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
        username: t(i18n)`Unable to check username availability. Please try again.`,
      },
    };
  }
  if (taken) {
    return {
      errors: {
        username: t(i18n)`This username is already taken. Please choose another one.`,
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
        return { errors: { email: t(i18n)`An account with this email already exists.` } };
      case "weak_password":
        return { errors: { password: t(i18n)`Please choose a stronger password.` } };
      case "over_email_send_rate_limit":
      case "over_request_rate_limit":
        return { errors: { email: t(i18n)`Too many sign-up attempts. Please try again later.` } };
      case "signup_disabled":
        return { errors: { email: t(i18n)`Account registration is currently unavailable.` } };
      case "email_address_invalid":
        return { errors: { email: t(i18n)`Invalid email address.` } };
      default:
        return { errors: { email: t(i18n)`Could not create your account. Please try again.` } };
    }
  }
  if (data.user && data.user.identities?.length === 0) {
    return { errors: { email: t(i18n)`An account with this email already exists.` } };
  }
  if (!data.session) {
    return {
      errors: {
        email:
          t(i18n)`Your account was created, but you could not be signed in. Please try signing in.`,
      },
    };
  }
  await saveEmailProvider();
  return { errors: {} };
}

export async function loginUser(input: LoginFormValues) {
  const i18n = await initLingui();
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
        ? t(i18n)`Invalid email or password.`
        : t(i18n)`Could not sign in. Please try again.`;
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
