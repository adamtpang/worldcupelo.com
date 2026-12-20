// Refresh national ratings, recent results and fixtures from eloratings.net.
// Usage: node tools/refresh-ratings.mjs   (then npm run build, review the diff, commit)
// Rewrites the TEAMS block and RATINGS_SOURCE date in lib/teams.ts, and all of
// data/international.json. Stops without writing if any tracked team is missing.
import { readFileSync, writeFileSync } from "node:fs";

const BASE = "https://www.eloratings.net/";
async function tsv(file) {
  const res = await fetch(BASE + file);
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  const rows = (await res.text()).split(/\r?\n/).filter(Boolean).map((l) => l.split("\t"));
  return { rows, modified: new Date(res.headers.get("last-modified")) };
}
const num = (s) => {
  const n = Number(String(s).replace("−", "-").replace("+", ""));
  if (!Number.isFinite(n)) throw new Error(`Not a number: ${s}`);
  return n;
};

const [world, names, tournaments, latest, fixtures] = await Promise.all(
  ["World.tsv", "en.teams.tsv", "en.tournaments.tsv", "latest.tsv", "fixtures.tsv"].map(tsv)
);
const asOf = world.modified.toISOString().slice(0, 10);
const nameOf = new Map(names.rows.map((r) => [r[0], r[1]]));
const codeOf = new Map(names.rows.flatMap((r) => r.slice(1).map((n) => [n.trim(), r[0]])));
const cupOf = new Map(tournaments.rows.map((r) => [r[0], r[1]]));
const rated = new Map(world.rows.map((r) => [r[2], { rank: num(r[1]), rating: num(r[3]), peak: num(r[5]) }]));

const path = new URL("../lib/teams.ts", import.meta.url);
let src = readFileSync(path, "utf8").replaceAll("\r\n", "\n");
const line = /^  \{ rank: \d+, name: "([^"]+)", code: "(\w+)".*$/gm;
const ours = new Map(); // source code -> { code, name, before }
const updated = [...src.matchAll(line)].map(([text, name, code]) => {
  const source = codeOf.get(name);
  const now = rated.get(source);
  if (!now) throw new Error(`No source rating for ${name}`);
  ours.set(source, { code, name, before: Number(text.match(/rating: (\d+)/)[1]), ...now });
  return {
    ...now, name,
    text: text.replace(/rank: \d+/, `rank: ${now.rank}`)
      .replace(/rating: \d+/, `rating: ${now.rating}`)
      .replace(/peakRating: \d+/, `peakRating: ${now.peak}`),
  };
}).sort((a, b) => a.rank - b.rank || b.rating - a.rating || a.name.localeCompare(b.name));
if (updated.length !== 98) throw new Error(`Expected 98 teams, found ${updated.length}`);

const prevDate = src.match(/asOf: "([\d-]+)"/)[1];
const dataPath = new URL("../data/international.json", import.meta.url);
let moves = null;
if (prevDate === asOf) moves = JSON.parse(readFileSync(dataPath, "utf8")).moves; // same source: keep the comparison
else moves = {
  since: prevDate,
  teams: [...ours.values()].map((t) => ({ code: t.code, name: t.name, from: t.before, to: t.rating }))
    .filter((t) => t.from !== t.to)
    .sort((a, b) => Math.abs(b.to - b.from) - Math.abs(a.to - a.from) || a.name.localeCompare(b.name))
    .slice(0, 6),
};

const opening = "export const TEAMS: Team[] = [\n";
const start = src.indexOf(opening) + opening.length;
const end = src.indexOf("\n];", start);
if (start < opening.length || end < 0) throw new Error("TEAMS block not found in lib/teams.ts");
src = src.slice(0, start) + updated.map((u) => u.text).join("\n") + src.slice(end);
src = src.replace(/asOf: "[\d-]+"/, `asOf: "${asOf}"`).replace(/ratedTeams: \d+/, `ratedTeams: ${rated.size}`);

const side = (c) => {
  if (!nameOf.has(c)) throw new Error(`Unknown team code ${c}`);
  return { code: ours.get(c)?.code ?? null, name: nameOf.get(c) };
};
const day = (r) => `${r[0]}-${r[1]}-${r[2]}`;
const best = (r) => Math.min(...[r[3], r[4]].map((c) => rated.get(c)?.rank ?? 999));
const cup = (c) => cupOf.get(c) ?? c;
// Columns: y m d home away goalsH goalsA tournament venue homeChange ratingH ratingA ...
const results = latest.rows.filter((r) => best(r) <= 50).slice(0, 6).map((r) => ({
  date: day(r), home: side(r[3]), away: side(r[4]), score: [num(r[5]), num(r[6])],
  competition: cup(r[7]), change: num(r[9]),
}));
// Columns: y m d home away tournament venue rankH rankA ratingH ratingA ...
const next = fixtures.rows.filter((r) => day(r) >= asOf && best(r) <= 50)
  .sort((a, b) => day(a).localeCompare(day(b)) || (num(a[7]) + num(a[8])) - (num(b[7]) + num(b[8])))
  .slice(0, 6)
  .map((r) => ({ date: day(r), home: side(r[3]), away: side(r[4]), competition: cup(r[5]), ratings: [num(r[9]), num(r[10])] }));

writeFileSync(path, src);
writeFileSync(dataPath, JSON.stringify({ asOf, lastMatch: day(latest.rows[0]), moves, results, next }, null, 2) + "\n");
console.log(`Ratings as of ${asOf}; last match ${day(latest.rows[0])}; moves since ${moves.since}`);
