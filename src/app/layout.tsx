import { msg } from "@lingui/core/macro";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteFooter from "@/shared/components/Footer/SiteFooter";
import ThemeProvider from "@/shared/components/ThemeProvider/ThemeProvider";
import { CurrentUserProvider } from "@/shared/context/CurrentUserContext";
import getCurrentUser from "@/shared/services/current-user.service";
import LinguiProvider from "@/shared/components/LinguiProvider/LinguiProvider";
import { initLingui } from "@/shared/lib/i18n/server";
import { getPreferredLanguage } from "@/shared/actions/language.actions";

// Google Fonts configuration
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Google Fonts configuration for Geist Mono
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  // Load the font when a page uses monospace text instead of on every route.
  preload: false,
});

export async function generateMetadata(): Promise<Metadata> {
  const i18n = await initLingui();
  return {
    title: "AutoCrest",
    description: i18n._(msg`A connected view of your vehicle's lifecycle.`),
  };
}

export const viewport: Viewport = {
  themeColor: "#111113",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { user, profileError } = await getCurrentUser();
  // Load the saved language and initialize server-side translations.
  const language = await getPreferredLanguage();
  const i18n = await initLingui();

  return (
    <html
      lang={language}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <CurrentUserProvider
            initialUser={user}
            initialProfileError={profileError}
          >
            <LinguiProvider locale={language} messages={i18n.messages}>
              <div className="flex min-h-dvh flex-1 flex-col">{children}</div>
              <SiteFooter />
            </LinguiProvider>
          </CurrentUserProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
