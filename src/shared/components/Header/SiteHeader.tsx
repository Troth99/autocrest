import Link from "next/link";
import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import HeaderNavigation from "@/shared/components/Header/HeaderNavigation";
import HeaderNavLinks from "@/shared/components/Header/headerNavLinks";
import LanguageSwitcher from "@/shared/components/LanguageSwitcher/LanguageSwitcher";
import { getPreferredLanguage } from "@/shared/actions/language.actions";
import { initLingui } from "@/shared/lib/i18n/server";

export default async function SiteHeader() {
  const language = await getPreferredLanguage();
  // Initialize translations before rendering this server component.
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);

  return (
    <header className="site-header">
      <nav aria-label={t(msg`Main navigation`)} className="header-nav">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-lg outline-offset-4 focus-visible:outline-2 focus-visible:outline-focus"
        >
          <svg
            viewBox="0 0 36 32"
            className="h-7 w-8 shrink-0 text-accent"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18 3 24 10 18 17 12 10Z" />
            <path d="M10.5 12 16.5 19 8 29H0Z" opacity="0.85" />
            <path d="M25.5 12 36 29H27.5L19.5 19Z" opacity="0.7" />
            <path d="M18 22 24 29H12Z" />
          </svg>
          <span className="text-xl font-bold tracking-tight text-text-primary">
            AutoCrest
          </span>
        </Link>

        <div className="header-marketing-links">
          <HeaderNavLinks href="/why-autocrest">
            <Trans>Why AutoCrest</Trans>
          </HeaderNavLinks>
          <HeaderNavLinks href="/how-it-works">
            <Trans>How it works</Trans>
          </HeaderNavLinks>
          <HeaderNavLinks href="/help">
            <Trans>Help</Trans>
          </HeaderNavLinks>
          <HeaderNavLinks href="/contacts">
            <Trans>Contacts</Trans>
          </HeaderNavLinks>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher initialLanguage={language} />
          <HeaderNavigation />
        </div>
      </nav>
    </header>
  );
}
