"use client";

import Link from "next/link";
import { Trans, useLingui } from "@lingui/react/macro";
import GarageHeaderTools from "@/features/garage/components/garrage-header/GarageHeaderTools";
import UserMenu from "@/shared/components/Header/UserMenu/UserMenu";
import { useCurrentUser } from "@/shared/context/CurrentUserContext";
import HamburgerNavigation from "./HamburgerNavigation";

export default function HeaderNavigation() {
  const { t } = useLingui();
  const { user } = useCurrentUser();

  return (
    <>
      <HamburgerNavigation user={user} />
      <div className="ml-auto hidden max-w-full flex-wrap items-center justify-end gap-2 sm:gap-3 md:flex">
        {user ? (
          <>
            <GarageHeaderTools />
            <UserMenu
              username={user.username || t`Account`}
              email={user.email ?? ""}
              avatarUrl={user.avatarUrl || null}
            />
          </>
        ) : (
          <>
            <Link href="/login" className="header-sign-in">
              <Trans>Sign in</Trans>
            </Link>
            <Link
              href="/register"
              className="button-primary button-base px-4 py-2.5 text-sm shadow-none"
            >
              <Trans>Start your garage</Trans>
            </Link>
          </>
        )}
      </div>
    </>
  );
}
