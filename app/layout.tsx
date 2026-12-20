import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import NewsBanner, { type NewsItem } from "@/components/NewsBanner";
import Emblem from "@/components/Emblem";
import { TEAMS } from "@/lib/teams";
import international from "@/data/international.json";
import Script from "next/script";

export const metadata: Metadata = {
  title: "World Cup Elo · Elo ratings for national football teams",
  description:
    "Current Elo ratings for 98 men's national football teams. See the rankings, recent rating changes and results, and compare any two teams.",
  metadataBase: new URL("https://worldcupelo.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "World Cup Elo",
    description: "Elo ratings for men's national football teams",
    url: "https://worldcupelo.com",
    siteName: "World Cup Elo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "World Cup Elo",
    description: "Elo ratings for men's national football teams",
  },
};

// Ticker headlines, built from the bundled ratings and results.
function tickerItems(): NewsItem[] {
  const { moves, results, next } = international;
  const items: NewsItem[] = TEAMS.slice(0, 3).map((t) => ({
    emoji: "🏅",
    text: `${t.name}: world no. ${t.rank} on ${t.rating}`,
    href: `/team/${t.code.toLowerCase()}`,
  }));
  for (const t of moves.teams.slice(0, 3)) {
    items.push({
      emoji: t.to > t.from ? "📈" : "📉",
      text: `${t.name} ${t.to > t.from ? "up" : "down"} ${Math.abs(t.to - t.from)} points to ${t.to}`,
      href: `/team/${t.code.toLowerCase()}`,
    });
  }
  for (const m of results.slice(0, 3)) {
    items.push({
      emoji: "⚽",
      text: `${m.home.name} ${m.score[0]}-${m.score[1]} ${m.away.name}`,
      href: `/team/${(m.home.code ?? m.away.code ?? "esp").toLowerCase()}`,
    });
  }
  const top = [...next].sort((x, y) => y.ratings[0] + y.ratings[1] - x.ratings[0] - x.ratings[1])[0];
  if (top) items.push({ emoji: "⏱️", text: `Coming up: ${top.home.name} v ${top.away.name}`, href: "/predict" });
  return items;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Expanded:wght@600;700;800;900&family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebSite\",\"@id\":\"https://worldcupelo.com/#website\",\"url\":\"https://worldcupelo.com\",\"name\":\"World Cup Elo\",\"description\":\"Live Elo ratings for every men's national football team.\",\"publisher\":{\"@id\":\"https://worldcupelo.com/#organization\"}},{\"@type\":\"Organization\",\"@id\":\"https://worldcupelo.com/#organization\",\"name\":\"World Cup Elo\",\"url\":\"https://worldcupelo.com\"}]}" }}
        />
        <Script id="posthog-fleet" strategy="afterInteractive">{`(function(){if(window.__posthogFleet)return;window.__posthogFleet=1;var s=document.createElement('script');s.async=true;s.src='https://us-assets.i.posthog.com/static/array.js';s.onload=function(){if(!window.posthog||!window.posthog.init)return;window.posthog.init('phc_FCpCP9mIsb9IcxpX0Qqi6FmJ48sVvscAYIrZmtRHIq4',{api_host:'https://us.i.posthog.com',person_profiles:'identified_only',capture_pageview:'history_change',capture_pageleave:true,autocapture:false,disable_session_recording:true,disable_surveys:true,loaded:function(p){p.register({site:location.hostname})}});};document.head.appendChild(s);})();`}</Script>
        <div className="min-h-screen flex flex-col">
          <NewsBanner items={tickerItems()} />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <Emblem size={28} className="shrink-0" />
          <span className="font-display font-extrabold text-[15px] tracking-tight">
            worldcup<span className="gold-text">elo</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-[13px] font-medium min-w-0 overflow-x-auto whitespace-nowrap">
          <Link
            href="/rankings"
            className="px-3 py-1.5 rounded-md text-zinc-300 hover:text-white hover:bg-white/5 transition"
          >
            Rankings
          </Link>
          <Link
            href="/predict"
            className="px-3 py-1.5 rounded-md text-zinc-300 hover:text-white hover:bg-white/5 transition"
          >
            Predict
          </Link>
          <Link
            href="/arena"
            className="px-3 py-1.5 rounded-md text-amber-300 hover:text-amber-200 hover:bg-amber-500/10 transition"
          >
            Arena
          </Link>
          <Link
            href="/bracket"
            className="px-3 py-1.5 rounded-md text-zinc-300 hover:text-white hover:bg-white/5 transition"
          >
            Bracket
          </Link>
          <Link
            href="/world-cup-2026"
            className="px-3 py-1.5 rounded-md text-zinc-300 hover:text-white hover:bg-white/5 transition"
          >
            <span className="hidden sm:inline">World Cup </span>2026
          </Link>
          <Link
            href="/methodology"
            className="px-3 py-1.5 rounded-md text-zinc-300 hover:text-white hover:bg-white/5 transition"
          >
            Method
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-[12px] text-zinc-500 flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <span className="font-semibold text-zinc-400">World Cup Elo</span> · An Elo
          ratings tracker for men's national football teams. Inspired by{" "}
          <a
            href="https://clubelo.com"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-zinc-300"
          >
            clubelo.com
          </a>{" "}
          and{" "}
          <a
            href="https://playerelo.com"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-zinc-300"
          >
            playerelo.com
          </a>
          .
        </div>
        <div className="flex gap-4">
          <Link href="/methodology" className="hover:text-zinc-300">
            Methodology
          </Link>
          <Link href="/world-cup-2026" className="hover:text-zinc-300">
            2026 WC
          </Link>
          <a
            href="https://github.com/adamtpang/worldcupelo"
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-300"
          >
            GitHub
          </a>
          <a
            href="https://adampang.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-300"
          >
            built by Adam Pangelinan
          </a>
        </div>
      </div>
    </footer>
  );
}
