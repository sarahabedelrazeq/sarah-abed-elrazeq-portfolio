import type { Metadata, Viewport } from "next";
import { Oswald } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CursorFollower } from "@/components/motion/CursorFollower";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { navItems, profile } from "@/data/profile";
import { siteConfig } from "@/lib/site";
import { getPersonJsonLd } from "@/lib/structured-data";
import { THEME_COLORS, themeInitScript } from "@/lib/theme";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.shortTitle}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.shortTitle,
  authors: [{ name: profile.name, url: siteConfig.url }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: siteConfig.shortTitle,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: siteConfig.locale,
    firstName: "Sarah",
    lastName: "Abed Elrazeq",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLORS.dark },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = getPersonJsonLd();

  return (
    <html
      lang="en"
      className={`${oswald.variable} antialiased`}
      // data-theme is set by the inline script before React hydrates.
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>

        <MotionProvider>
          <SiteHeader
            name={profile.name}
            navItems={navItems}
            cvPath={profile.cvPath}
            cvFileName={profile.cvFileName}
          />

          <main id="main" className="flex-1">
            {children}
          </main>

          <SiteFooter />
        </MotionProvider>

        <CursorFollower />

        <script
          type="application/ld+json"
          // JSON-LD must be inlined; escape "<" to prevent breaking out of the script tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
