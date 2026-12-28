import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { Geist_Mono, Inter, Source_Serif_4 } from "next/font/google";
import { ChartTooltip } from "@/components/ChartTooltip";
import { Logo } from "@/components/Logo";
import { Subscribe } from "@/components/Subscribe";
import { Tracker } from "@/components/Tracker";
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

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable} ${mono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <header className="border-b border-[var(--line)] bg-white">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-3.5">
            <Link href="/" aria-label={`${site.name} home`}>
              <Logo />
            </Link>
            <nav aria-label="Topics" className="hidden md:block">
              <ul className="flex items-center gap-6 text-sm font-medium">
                {topics.map((t) => (
                  <li key={t.tag}>
                    <Link href={`/topics/${t.tag}`} className="group flex items-center gap-2 text-zinc-700 hover:text-zinc-950">
                      <span className="h-2 w-2 rounded-full transition-transform group-hover:scale-125" style={{ background: t.color }} />
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-5 text-sm font-medium text-zinc-600">
              <Link href="/posts" className="hover:text-zinc-950">All charts</Link>
              <Link href="/about" className="hover:text-zinc-950">About</Link>
            </div>
          </div>
          <nav aria-label="Topics" className="overflow-x-auto border-t border-[var(--line)] px-5 md:hidden">
            <ul className="flex gap-2 whitespace-nowrap py-2.5 text-[0.8rem] font-medium">
              {topics.map((t) => (
                <li key={t.tag}>
                  <Link href={`/topics/${t.tag}`} className="inline-block rounded-full px-3 py-1" style={{ color: t.color, background: t.tint }}>
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <main id="main" className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-5 sm:py-8">
          {children}
        </main>
        <footer className="mt-16 border-t border-[var(--line)] bg-[#efede6]">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-12 text-sm sm:grid-cols-[2fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-3 max-w-sm text-zinc-600">
                {site.tagline} Daily charts on how countries compare. Every number links to its source.
              </p>
              <div className="mt-6 max-w-md empty:hidden">
                <Subscribe variant="footer" />
              </div>
            </div>
            <ul className="space-y-2 text-zinc-600">
              {topics.map((t) => (
                <li key={t.tag}>
                  <Link href={`/topics/${t.tag}`} className="hover:text-zinc-950">{t.name}</Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-2 text-zinc-600">
              <li><Link href="/posts" className="hover:text-zinc-950">All charts</Link></li>
              <li><Link href="/about" className="hover:text-zinc-950">About</Link></li>
              <li><Link href="/methodology" className="hover:text-zinc-950">Methodology</Link></li>
              <li><Link href="/corrections" className="hover:text-zinc-950">Corrections</Link></li>
              <li><Link href="/privacy" className="hover:text-zinc-950">Privacy</Link></li>
              <li><Link href="/contact" className="hover:text-zinc-950">Contact</Link></li>
              <li><a href="/feed.xml" className="hover:text-zinc-950">RSS</a></li>
              <li><a href={site.linkedin} target="_blank" rel="me noopener" className="hover:text-zinc-950">LinkedIn</a></li>
            </ul>
          </div>
          <p className="mx-auto max-w-[1200px] px-5 pb-8 text-xs text-zinc-500">
            © {new Date().getFullYear()} {site.name}. A project by{" "}
            <a href={site.parent.url} className="underline hover:text-zinc-950">{site.parent.name}</a>.
          </p>
        </footer>
        <ChartTooltip />
        <Tracker />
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
