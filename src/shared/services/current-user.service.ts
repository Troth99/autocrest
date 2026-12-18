"use server";

import { cache } from "react";
import type { AppUser } from "@/shared/types/currentUser";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { getAuthenticatedUser } from "@/shared/services/auth-user.service";

const getCurrentUser = cache(async function getCurrentUser(): Promise<{
  user: AppUser | null;
  profileError: string | null;
}> {
  const supabase = await createClient();

  // Get the authenticated account, or null when nobody is signed in.
  const {
    data: { user },
  } = await getAuthenticatedUser(supabase);

  // Load the signed-in user's data from the profiles table.
  // maybeSingle allows a missing profile row without reporting a query error.
  const { data: profile, error: profileError } = user
    ? await supabase
        .from("profiles")
        .select("username, fullName, phone, city, avatarUrl, bio")
        .eq("id", user.id)
        .maybeSingle()
    : { data: null, error: null };

  // Read the tracked sign-in method used for the profile label.
  const cookieStore = await cookies();
  const savedProvider = cookieStore.get("autocrest-login-provider")?.value;

  const signInProvider =
    savedProvider === "email" ||
    savedProvider === "google" ||
    savedProvider === "facebook"
      ? savedProvider
      : null;

  return {
    // Merge Auth and profile data; profile fields override matching Auth fields.
    user: user ? { ...user, ...profile, signInProvider } : null,
    // Let consumers handle profile errors while keeping the Auth user available.
    profileError: profileError ? "Unable to load your profile" : null,
  };
});

export default getCurrentUser;
