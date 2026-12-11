import type { I18n } from "@lingui/core";
import { t } from "@lingui/core/macro";
import { createClient } from "@/lib/supabase/client";

export async function loginWithOAuth(provider: "google" | "facebook", i18n: I18n) {
  const callbackUrl = new URL("/auth/callback", window.location.origin);
  callbackUrl.searchParams.set("provider", provider);

  const supabase = createClient();
  const { error } = await supabase.auth.signInWithOAuth({
    provider,
    options: { redirectTo: callbackUrl.toString() },
  });

  return {
    error: error ? t(i18n)`Could not start sign-in. Please try again.` : null,
  };
}
