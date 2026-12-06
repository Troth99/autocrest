import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteFooter from "@/shared/components/Footer/SiteFooter";
import ThemeProvider from "@/shared/components/ThemeProvider/ThemeProvider";
import { CurrentUserProvider } from "@/shared/context/CurrentUserContext";
import getCurrentUser from "@/shared/services/current-user.service";

// Google Fonts configuration
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Google Fonts configuration for Geist Mono
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AutoCrest",
  description: "A connected view of your vehicle's lifecycle.",
};

export const viewport: Viewport = {
  themeColor: "#111113",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { user, profileError } = await getCurrentUser();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <CurrentUserProvider initialUser={user} initialProfileError={profileError}>
            <div className="flex min-h-dvh flex-1 flex-col">{children}</div>
            <SiteFooter />
          </CurrentUserProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
