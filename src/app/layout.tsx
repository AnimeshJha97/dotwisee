import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { Geist_Mono, Inter, Source_Serif_4 } from "next/font/google";
import { ChartTooltip } from "@/components/ChartTooltip";
import { Logo } from "@/components/Logo";
import { site, topics } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: the world in charts`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/feed.xml", title: `${site.name} RSS` }] },
  },
  openGraph: { type: "website", siteName: site.name, locale: "en_US", url: "/" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

const nav = topics.filter((t) => t.tag !== "countries");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable} ${mono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-background focus:px-3 focus:py-2">
          Skip to content
        </a>
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
            <Link href="/" aria-label={`${site.name} home`}>
              <Logo />
            </Link>
            <Link href="/about" className="text-sm text-zinc-600 hover:text-foreground dark:text-zinc-400">
              About
            </Link>
          </div>
          <nav aria-label="Topics" className="mx-auto max-w-6xl overflow-x-auto px-5">
            <ul className="flex gap-5 whitespace-nowrap pb-3 text-sm">
              {nav.map((t) => (
                <li key={t.tag}>
                  <Link href={`/topics/${t.tag}`} className="text-zinc-600 hover:text-foreground dark:text-zinc-400">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
          {children}
        </main>
        <footer className="mt-16 border-t border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 text-sm sm:grid-cols-[2fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-3 max-w-sm text-zinc-600 dark:text-zinc-400">
                {site.tagline} Daily charts on how countries compare. Every number links to its source.
              </p>
            </div>
            <ul className="space-y-2 text-zinc-600 dark:text-zinc-400">
              {topics.map((t) => (
                <li key={t.tag}>
                  <Link href={`/topics/${t.tag}`} className="hover:text-foreground">{t.name}</Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-2 text-zinc-600 dark:text-zinc-400">
              <li><Link href="/about" className="hover:text-foreground">About</Link></li>
              <li><Link href="/methodology" className="hover:text-foreground">Methodology</Link></li>
              <li><Link href="/corrections" className="hover:text-foreground">Corrections</Link></li>
              <li><Link href="/privacy" className="hover:text-foreground">Privacy</Link></li>
              <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
              <li><a href="/feed.xml" className="hover:text-foreground">RSS</a></li>
            </ul>
          </div>
          <p className="mx-auto max-w-6xl px-5 pb-8 text-xs text-zinc-500">
            © {new Date().getFullYear()} {site.name}. A project by{" "}
            <a href={site.parent.url} className="underline hover:text-foreground">{site.parent.name}</a>.
          </p>
        </footer>
        <ChartTooltip />
        {site.adsenseClient && (
          <Script
            id="adsense"
            async
            strategy="afterInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`}
          />
        )}
        <Analytics />
      </body>
    </html>
  );
}
