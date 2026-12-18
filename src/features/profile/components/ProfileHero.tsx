import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { Trans } from "@lingui/react/macro";

import { CalendarDays, KeyRound, PencilLine } from "lucide-react";
import Link from "next/link";
import { getInitials } from "@/features/profile/utils/getInitials";
import { buttonVariants } from "@/shared/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";

export default async function ProfileHero({
  name,
  email,
  memberSince,
  avatarUrl,
}: {
  name: string;
  email: string;
  memberSince: string;
  avatarUrl: string | null;
}) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const initials = getInitials(name, email);

  return (
    <section className="profile-hero">
      <div className="relative flex flex-col gap-4">
        <Avatar className="size-20 rounded-[1.7rem] ring-4 ring-info-soft after:rounded-[1.7rem] after:border-accent/35">
          {avatarUrl && (
            <AvatarImage
              // Let the browser paint the image above the fallback before hydration.
              keepMounted
              src={avatarUrl}
              alt={t(msg`Profile picture of ${name}`)}
              width={80}
              height={80}
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 z-10 rounded-[1.7rem] data-error:invisible"
            />
          )}
          <AvatarFallback className="rounded-[1.7rem] bg-accent/10 text-2xl font-bold tracking-tighter text-accent-text">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h2 className="truncate text-lg font-semibold tracking-[-0.04em] text-text-primary">
              {name}
            </h2>
          </div>
        </div>
        <p className="break-all text-xs text-muted">{email}</p>
        <nav aria-label={t(msg`Profile sections`)} className="grid gap-2 text-sm">
          <a
            href="#personal-information"
            className="rounded-lg bg-info-soft px-3 py-2 text-info"
          >
            <Trans>Personal information</Trans>
          </a>
          <a
            href="#account-security"
            className="rounded-lg px-3 py-2 text-muted hover:text-info"
          >
            <Trans>Account security</Trans>
          </a>
        </nav>
        <div className="border-line border-t pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.13em] text-subtle">
            <Trans>With AutoCrest since</Trans>
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-text-primary">
            <CalendarDays className="size-4 text-info" />
            {memberSince}
          </p>
        </div>
        <div className="grid gap-2 pt-1">
          <Link
            href="/profile/edit"
            className={buttonVariants({
              className:
                "w-full cursor-pointer bg-accent text-ink hover:bg-accent/85",
            })}
          >
            <PencilLine />
            <Trans>Update profile</Trans>
          </Link>
          <Link
            href="/change-password"
            className={buttonVariants({
              variant: "outline",
              className: "w-full cursor-pointer",
            })}
          >
            <KeyRound />
            <Trans>Change password</Trans>
          </Link>
          
        </div>
      </div>
    </section>
  );
}
