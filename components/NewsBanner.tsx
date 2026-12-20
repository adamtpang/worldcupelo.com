"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type NewsItem = { emoji: string; text: string; href: string };

// Per-day dismissal: the ticker carries fresh headlines every day, so a
// dismiss only silences it until tomorrow.
function dismissKey(): string {
  return "wce_news_dismissed_" + new Date().toISOString().slice(0, 10);
}

export default function NewsBanner({ items }: { items: NewsItem[] }) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.localStorage.getItem(dismissKey()) === "1"
    ) {
      setDismissed(true);
    }
  }, []);

  if (dismissed) return null;

  // Duplicate the list so the marquee loops seamlessly at translateX(-50%).
  const loop = [...items, ...items];

  return (
    <div className="news-marquee relative bg-[var(--wce-bg-true)] border-b border-[var(--border)] overflow-hidden">
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: "var(--wce-gradient-trination)" }}
      />
      <div className="flex items-stretch pt-[2px]">
        <div className="flex items-center gap-1.5 px-3 bg-[var(--wce-bg-true)] border-r border-[var(--border)] text-white text-[10px] font-black uppercase tracking-[0.15em] shrink-0 z-10">
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse-slow"
            style={{
              background: "var(--wce-neon-magenta)",
              boxShadow: "var(--wce-glow-magenta)",
            }}
          />
          Latest
        </div>

        <div
          className="overflow-hidden flex-1 py-2"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent)",
          }}
        >
          <div className="flex w-max animate-marquee">
            {loop.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="flex items-center gap-2 px-6 text-[12px] text-zinc-300 hover:text-[var(--wce-neon-cyan-text)] transition whitespace-nowrap group"
              >
                <span className="text-sm">{item.emoji}</span>
                <span className="font-medium">{item.text}</span>
                <span
                  aria-hidden
                  className="ml-4"
                  style={{ color: "var(--wce-gold)", opacity: 0.4 }}
                >
                  ·
                </span>
              </Link>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            setDismissed(true);
            if (typeof window !== "undefined") {
              window.localStorage.setItem(dismissKey(), "1");
            }
          }}
          aria-label="Dismiss news banner"
          className="px-3 text-zinc-500 hover:text-white hover:bg-white/5 transition shrink-0 text-sm"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
