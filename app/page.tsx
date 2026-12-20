import Link from "next/link";
import { CONFEDERATIONS, TEAMS, ratingTier, flagUrl, RATINGS_SOURCE } from "@/lib/teams";
import international from "@/data/international.json";
import RankingsTable from "@/components/RankingsTable";

// Everything here is bundled data, refreshed by tools/refresh-ratings.mjs.
type Side = { code: string | null; name: string };

function formatDay(iso: string, year = false): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: year ? "numeric" : undefined,
    timeZone: "UTC",
  });
}

function signed(n: number): string {
  return n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0";
}

function changeColor(n: number): string {
  return n > 0 ? "text-emerald-400" : n < 0 ? "text-red-400" : "text-zinc-500";
}

function TeamName({ side }: { side: Side }) {
  const label = (
    <>
      {side.code && (
        <img
          src={flagUrl(side.code)}
          alt=""
          loading="lazy"
          width={24}
          height={16}
          className="h-4 w-6 rounded-[2px] object-cover ring-1 ring-white/10 shrink-0"
        />
      )}
      <span className="truncate">{side.name}</span>
    </>
  );
  const className = "flex items-center gap-2 min-w-0 text-sm font-semibold";
  return side.code ? (
    <Link href={`/team/${side.code.toLowerCase()}`} className={`${className} hover:text-amber-300 transition`}>
      {label}
    </Link>
  ) : (
    <span className={className}>{label}</span>
  );
}

function Panel({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 bg-[var(--bg-card)] border border-[var(--border)] rounded-lg p-4">
      <h2 className="font-display text-lg font-bold tracking-tight">{title}</h2>
      <p className="text-zinc-500 text-[12px] mt-0.5 mb-3">{note}</p>
      <ul className="divide-y divide-[var(--border)]">{children}</ul>
    </div>
  );
}

export default function HomePage() {
  const { moves, results, next } = international;
  const [first, second, third] = TEAMS;

  return (
    <div>
      {/* Compact identity bar, keeps the table high on the page */}
      <section className="border-b border-[var(--border)] relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, #d4af37 0px, transparent 45%), radial-gradient(circle at 85% 80%, #ef4444 0px, transparent 45%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6 relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              National team <span className="gold-text gold-glow">Elo ratings</span>
            </h1>
            <p className="text-zinc-400 text-sm mt-1 max-w-xl">
              {first.name} lead on {first.rating}, then {second.name} on {second.rating} and{" "}
              {third.name} on {third.rating}. Ratings as of {formatDay(RATINGS_SOURCE.asOf, true)}, from{" "}
              <a href={RATINGS_SOURCE.url} className="underline hover:text-amber-300">
                {RATINGS_SOURCE.name}
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href="/predict"
              className="inline-flex items-center bg-gradient-to-b from-amber-300 to-amber-500 text-black font-bold px-4 py-2 rounded-md text-sm hover:from-amber-200 hover:to-amber-400 transition"
            >
              Predict a match
            </Link>
          </div>
        </div>
      </section>

      {/* PRIMARY ARTIFACT: the rankings table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-8">
        <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight">Global rankings</h2>
        <p className="text-zinc-500 text-sm mt-0.5 mb-3">
          {TEAMS.length} national teams, with world ranks among all {RATINGS_SOURCE.ratedTeams} rated teams
        </p>
        <RankingsTable teams={TEAMS} initial={20} />
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-10 grid gap-4 lg:grid-cols-3">
        <Panel title="Biggest moves" note={`Rating change since ${formatDay(moves.since)}`}>
          {moves.teams.map((t) => (
            <li key={t.code} className="flex items-center justify-between gap-3 py-2">
              <TeamName side={t} />
              <span className="text-mono tabular text-sm shrink-0">
                <span className="text-zinc-500">{t.to}</span>{" "}
                <span className={`font-bold ${changeColor(t.to - t.from)}`}>{signed(t.to - t.from)}</span>
              </span>
            </li>
          ))}
        </Panel>
        <Panel title="Latest results" note="Matches with a top 50 team, and the Elo points each side gained or lost">
          {results.map((m) => (
            <li key={`${m.date}-${m.home.name}`} className="py-2">
              <div className="text-[11px] text-zinc-500 mb-1">
                {formatDay(m.date)} · {m.competition}
              </div>
              {([[m.home, m.score[0], m.change], [m.away, m.score[1], -m.change]] as [Side, number, number][]).map(
                ([side, goals, change]) => (
                  <div key={side.name} className="flex items-center justify-between gap-3 py-0.5">
                    <TeamName side={side} />
                    <span className="text-mono tabular text-sm shrink-0 flex gap-3">
                      <span className={changeColor(change)}>{signed(change)}</span>
                      <span className="font-bold w-4 text-right">{goals}</span>
                    </span>
                  </div>
                )
              )}
            </li>
          ))}
        </Panel>
        <Panel title="Next matches" note="Upcoming matches with a top 50 team, and current ratings">
          {next.map((m) => (
            <li key={`${m.date}-${m.home.name}`} className="py-2">
              <div className="text-[11px] text-zinc-500 mb-1">
                {formatDay(m.date, true)} · {m.competition}
              </div>
              {[m.home, m.away].map((side, i) => (
                <div key={side.name} className="flex items-center justify-between gap-3 py-0.5">
                  <TeamName side={side} />
                  <span className="text-mono tabular text-sm text-amber-300 font-bold shrink-0">{m.ratings[i]}</span>
                </div>
              ))}
            </li>
          ))}
        </Panel>
      </section>

      {/* Secondary: confederation leaders */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-10">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-1">
          By confederation
        </h2>
        <p className="text-zinc-500 text-sm mb-5">Each region's strongest side</p>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {Object.entries(CONFEDERATIONS).map(([key, c]) => {
            const leader = TEAMS.find((x) => x.confederation === key);
            if (!leader) return null;
            const tier = ratingTier(leader.rating);
            return (
              <Link
                key={key}
                href={`/team/${leader.code.toLowerCase()}`}
                className="group bg-[var(--bg-card)] border border-[var(--border)] hover:border-white/20 rounded-lg p-4 transition"
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{
                      background: `${c.color}20`,
                      color: c.color,
                    }}
                  >
                    {c.name}
                  </span>
                  <span className="text-[10px] text-zinc-500">{c.region}</span>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src={flagUrl(leader.code)}
                    alt={`${leader.name} flag`}
                    loading="lazy"
                    width={40}
                    height={28}
                    className="h-7 w-10 shrink-0 rounded-[3px] object-cover ring-1 ring-white/10"
                  />
                  <div>
                    <div className="font-bold text-base">{leader.name}</div>
                    <div className="text-mono text-amber-300 text-lg font-bold tabular leading-none mt-0.5">
                      {leader.rating}
                    </div>
                  </div>
                </div>
                <div className={`text-[11px] mt-3 ${tier.color} font-semibold`}>
                  {tier.label}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="border-t border-[var(--border)] pt-6 text-sm text-zinc-400">
          Spain won the 2026 World Cup, beating Argentina 1-0 after extra time in the final.{" "}
          <Link href="/world-cup-2026" className="underline hover:text-amber-300">
            See the tournament archive
          </Link>
          .
        </div>
      </section>
    </div>
  );
}
