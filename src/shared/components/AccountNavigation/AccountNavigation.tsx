"use client";

import { Trans, useLingui } from "@lingui/react/macro";
import { useId, useState } from "react";
import { usePathname } from "next/navigation";
import NavLink from "@/shared/components/NavLink/NavLink";
import {
  Bell,
  CarFront,
  ChevronDown,
  FileText,
  House,
  ReceiptText,
  Settings,
  UserRound,
} from "lucide-react";

export default function AccountNavigation() {
  const { t } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const navigationId = useId();
  const pathname = usePathname();
  const isAccountPage =
    pathname === "/change-password" || pathname.startsWith("/profile");
  const CurrentIcon = isAccountPage ? UserRound : CarFront;

  return (
    <nav aria-label={t`Account navigation`} className="account-navigation">
      <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted lg:mb-5">
        <Trans>YOUR WORKSPACE</Trans>
      </p>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={navigationId}
        onClick={() => setIsOpen(!isOpen)}
        className="header-nav-link flex w-full cursor-pointer items-center gap-3 text-left lg:hidden"
      >
        <CurrentIcon
          className="size-5 shrink-0 text-accent"
          aria-hidden="true"
        />
        <span>{isAccountPage ? t`Profile & security` : t`My Garage`}</span>
        <ChevronDown
          className={`ml-auto size-4 ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        id={navigationId}
        className={`${isOpen ? "flex" : "hidden"} flex-col gap-6 pt-4 lg:flex lg:pt-0`}
      >
        <div className="shrink-0">
          <span aria-disabled="true" className="account-navigation-placeholder">
            <House className="size-5 shrink-0" aria-hidden="true" />
            <span>
              <Trans>Dashboard</Trans>
            </span>
            <span className="account-navigation-badge">
              <Trans>Coming soon</Trans>
            </span>
          </span>
        </div>

        <div className="shrink-0">
          <h2 className="account-navigation-heading">
            <Trans>Garage</Trans>
          </h2>
          <div className="flex flex-col gap-1">
            <NavLink href="/garrage" onClick={() => setIsOpen(false)}>
              <CarFront className="size-5 shrink-0" aria-hidden="true" />
              <Trans>My Garage</Trans>
            </NavLink>

            <span
              aria-disabled="true"
              className="account-navigation-placeholder"
            >
              <FileText className="size-5 shrink-0" aria-hidden="true" />
              <span>
                <Trans>Documents</Trans>
              </span>
              <span className="account-navigation-badge">
                <Trans>Coming soon</Trans>
              </span>
            </span>

            <NavLink href="/expenses" onClick={() => setIsOpen(false)}>
              <ReceiptText className="size-5 shrink-0" aria-hidden="true" />
              <span>
                <Trans>Expenses</Trans>
              </span>
            </NavLink>
            <span
              aria-disabled="true"
              className="account-navigation-placeholder"
            >
              <Bell className="size-5 shrink-0" aria-hidden="true" />
              <span>
                <Trans>Reminders</Trans>
              </span>
              <span className="account-navigation-badge">
                <Trans>Coming soon</Trans>
              </span>
            </span>
          </div>
        </div>

        <div className="shrink-0">
          <h2 className="account-navigation-heading">
            <Trans>Account</Trans>
          </h2>
          <div className="flex flex-col gap-1">
            <NavLink
              href="/profile"
              additionalActivePaths={["/change-password"]}
              onClick={() => setIsOpen(false)}
            >
              <UserRound className="size-5 shrink-0" aria-hidden="true" />
              <Trans>Profile &amp; security</Trans>
            </NavLink>
            <span
              aria-disabled="true"
              className="account-navigation-placeholder"
            >
              <Settings className="size-5 shrink-0" aria-hidden="true" />
              <span>
                <Trans>Settings</Trans>
              </span>
              <span className="account-navigation-badge">
                <Trans>Coming soon</Trans>
              </span>
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
