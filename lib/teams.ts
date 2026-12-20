export type Confederation =
  | "UEFA"
  | "CONMEBOL"
  | "CONCACAF"
  | "AFC"
  | "CAF"
  | "OFC";

export type Team = {
  rank: number;
  name: string;
  code: string;
  flag: string;
  rating: number;
  confederation: Confederation;
  host?: boolean;
  qualified?: boolean;
  wcTitles?: number;
  peakRating?: number;
};

// Ratings, peaks and world ranks copied from the World Football Elo Ratings file
// (eloratings.net/World) as published on asOf. Tied ratings share a world rank.
export const RATINGS_SOURCE = {
  name: "World Football Elo Ratings",
  url: "https://eloratings.net/World",
  asOf: "2026-12-17",
  ratedTeams: 244,
} as const;

export const TEAMS: Team[] = [
  { rank: 1, name: "Spain", code: "ESP", flag: "🇪🇸", rating: 2258, confederation: "UEFA", wcTitles: 2, peakRating: 2290 },
  { rank: 2, name: "England", code: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", rating: 2182, confederation: "UEFA", wcTitles: 1, peakRating: 2213 },
  { rank: 3, name: "Argentina", code: "ARG", flag: "🇦🇷", rating: 2158, confederation: "CONMEBOL", wcTitles: 3, peakRating: 2200 },
  { rank: 4, name: "France", code: "FRA", flag: "🇫🇷", rating: 2069, confederation: "UEFA", wcTitles: 2, peakRating: 2163 },
  { rank: 5, name: "Portugal", code: "POR", flag: "🇵🇹", rating: 2005, confederation: "UEFA", peakRating: 2060 },
  { rank: 6, name: "Belgium", code: "BEL", flag: "🇧🇪", rating: 1994, confederation: "UEFA", peakRating: 2157 },
  { rank: 7, name: "Colombia", code: "COL", flag: "🇨🇴", rating: 1987, confederation: "CONMEBOL", peakRating: 2069 },
  { rank: 8, name: "Brazil", code: "BRA", flag: "🇧🇷", rating: 1983, confederation: "CONMEBOL", wcTitles: 5, peakRating: 2196 },
  { rank: 9, name: "Switzerland", code: "SUI", flag: "🇨🇭", rating: 1976, confederation: "UEFA", peakRating: 1976 },
  { rank: 10, name: "Germany", code: "GER", flag: "🇩🇪", rating: 1953, confederation: "UEFA", wcTitles: 4, peakRating: 2222 },
  { rank: 10, name: "Netherlands", code: "NED", flag: "🇳🇱", rating: 1953, confederation: "UEFA", peakRating: 2153 },
  { rank: 12, name: "Norway", code: "NOR", flag: "🇳🇴", rating: 1934, confederation: "UEFA", peakRating: 1972 },
  { rank: 13, name: "Italy", code: "ITA", flag: "🇮🇹", rating: 1925, confederation: "UEFA", wcTitles: 4, peakRating: 2135 },
  { rank: 14, name: "Morocco", code: "MAR", flag: "🇲🇦", rating: 1899, confederation: "CAF", peakRating: 1923 },
  { rank: 15, name: "Japan", code: "JPN", flag: "🇯🇵", rating: 1898, confederation: "AFC", peakRating: 1925 },
  { rank: 16, name: "Denmark", code: "DEN", flag: "🇩🇰", rating: 1894, confederation: "UEFA", peakRating: 2074 },
  { rank: 17, name: "Uruguay", code: "URU", flag: "🇺🇾", rating: 1870, confederation: "CONMEBOL", wcTitles: 2, peakRating: 2104 },
  { rank: 18, name: "Croatia", code: "CRO", flag: "🇭🇷", rating: 1858, confederation: "UEFA", peakRating: 2015 },
  { rank: 19, name: "Ecuador", code: "ECU", flag: "🇪🇨", rating: 1856, confederation: "CONMEBOL", peakRating: 1938 },
  { rank: 19, name: "Paraguay", code: "PAR", flag: "🇵🇾", rating: 1856, confederation: "CONMEBOL", peakRating: 1955 },
  { rank: 21, name: "Mexico", code: "MEX", flag: "🇲🇽", rating: 1842, confederation: "CONCACAF", host: true, qualified: true, peakRating: 1985 },
  { rank: 22, name: "Austria", code: "AUT", flag: "🇦🇹", rating: 1838, confederation: "UEFA", peakRating: 2070 },
  { rank: 23, name: "United States", code: "USA", flag: "🇺🇸", rating: 1816, confederation: "CONCACAF", host: true, qualified: true, peakRating: 1890 },
  { rank: 24, name: "Senegal", code: "SEN", flag: "🇸🇳", rating: 1812, confederation: "CAF", peakRating: 1879 },
  { rank: 25, name: "Greece", code: "GRE", flag: "🇬🇷", rating: 1797, confederation: "UEFA", peakRating: 1931 },
  { rank: 26, name: "Russia", code: "RUS", flag: "🇷🇺", rating: 1796, confederation: "UEFA", peakRating: 2086 },
  { rank: 27, name: "Sweden", code: "SWE", flag: "🇸🇪", rating: 1783, confederation: "UEFA", peakRating: 2012 },
  { rank: 28, name: "Australia", code: "AUS", flag: "🇦🇺", rating: 1773, confederation: "AFC", peakRating: 1875 },
  { rank: 29, name: "Canada", code: "CAN", flag: "🇨🇦", rating: 1762, confederation: "CONCACAF", host: true, qualified: true, peakRating: 1842 },
  { rank: 30, name: "Slovenia", code: "SVN", flag: "🇸🇮", rating: 1751, confederation: "UEFA", peakRating: 1777 },
  { rank: 31, name: "Turkey", code: "TUR", flag: "🇹🇷", rating: 1750, confederation: "UEFA", peakRating: 1910 },
  { rank: 32, name: "Hungary", code: "HUN", flag: "🇭🇺", rating: 1746, confederation: "UEFA", peakRating: 2234 },
  { rank: 33, name: "Iran", code: "IRN", flag: "🇮🇷", rating: 1743, confederation: "AFC", peakRating: 1853 },
  { rank: 34, name: "Ireland", code: "IRL", flag: "🇮🇪", rating: 1728, confederation: "UEFA", peakRating: 1918 },
  { rank: 35, name: "Chile", code: "CHI", flag: "🇨🇱", rating: 1726, confederation: "CONMEBOL", peakRating: 2040 },
  { rank: 36, name: "South Korea", code: "KOR", flag: "🇰🇷", rating: 1723, confederation: "AFC", peakRating: 1845 },
  { rank: 36, name: "Venezuela", code: "VEN", flag: "🇻🇪", rating: 1723, confederation: "CONMEBOL", peakRating: 1829 },
  { rank: 38, name: "Ukraine", code: "UKR", flag: "🇺🇦", rating: 1721, confederation: "UEFA", peakRating: 1873 },
  { rank: 39, name: "Ivory Coast", code: "CIV", flag: "🇨🇮", rating: 1719, confederation: "CAF", peakRating: 1864 },
  { rank: 40, name: "Scotland", code: "SCO", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", rating: 1715, confederation: "UEFA", peakRating: 2104 },
  { rank: 41, name: "Egypt", code: "EGY", flag: "🇪🇬", rating: 1703, confederation: "CAF", peakRating: 1870 },
  { rank: 42, name: "Peru", code: "PER", flag: "🇵🇪", rating: 1701, confederation: "CONMEBOL", peakRating: 1916 },
  { rank: 43, name: "Nigeria", code: "NGA", flag: "🇳🇬", rating: 1699, confederation: "CAF", peakRating: 1826 },
  { rank: 44, name: "Northern Ireland", code: "NIR", flag: "🇬🇧", rating: 1698, confederation: "UEFA", peakRating: 1853 },
  { rank: 45, name: "Algeria", code: "ALG", flag: "🇩🇿", rating: 1688, confederation: "CAF", peakRating: 1807 },
  { rank: 46, name: "DR Congo", code: "COD", flag: "🇨🇩", rating: 1675, confederation: "CAF", peakRating: 1782 },
  { rank: 46, name: "Kosovo", code: "KVX", flag: "🇽🇰", rating: 1675, confederation: "UEFA", peakRating: 1737 },
  { rank: 48, name: "Bosnia & Herzegovina", code: "BIH", flag: "🇧🇦", rating: 1672, confederation: "UEFA", peakRating: 1806 },
  { rank: 49, name: "Poland", code: "POL", flag: "🇵🇱", rating: 1664, confederation: "UEFA", peakRating: 2084 },
  { rank: 49, name: "Wales", code: "WAL", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", rating: 1664, confederation: "UEFA", peakRating: 1909 },
  { rank: 51, name: "Serbia", code: "SRB", flag: "🇷🇸", rating: 1653, confederation: "UEFA", peakRating: 2018 },
  { rank: 52, name: "Mali", code: "MLI", flag: "🇲🇱", rating: 1652, confederation: "CAF", peakRating: 1652 },
  { rank: 52, name: "Slovakia", code: "SVK", flag: "🇸🇰", rating: 1652, confederation: "UEFA", peakRating: 1775 },
  { rank: 54, name: "Albania", code: "ALB", flag: "🇦🇱", rating: 1651, confederation: "UEFA", peakRating: 1675 },
  { rank: 55, name: "Panama", code: "PAN", flag: "🇵🇦", rating: 1649, confederation: "CONCACAF", peakRating: 1773 },
  { rank: 56, name: "Czechia", code: "CZE", flag: "🇨🇿", rating: 1647, confederation: "UEFA", peakRating: 2032 },
  { rank: 57, name: "Uzbekistan", code: "UZB", flag: "🇺🇿", rating: 1645, confederation: "AFC", peakRating: 1736 },
  { rank: 58, name: "Jordan", code: "JOR", flag: "🇯🇴", rating: 1644, confederation: "AFC", peakRating: 1701 },
  { rank: 59, name: "Saudi Arabia", code: "KSA", flag: "🇸🇦", rating: 1642, confederation: "AFC", peakRating: 1736 },
  { rank: 60, name: "Israel", code: "ISR", flag: "🇮🇱", rating: 1640, confederation: "UEFA", peakRating: 1775 },
  { rank: 61, name: "Iceland", code: "ISL", flag: "🇮🇸", rating: 1639, confederation: "UEFA", peakRating: 1841 },
  { rank: 62, name: "Cameroon", code: "CMR", flag: "🇨🇲", rating: 1636, confederation: "CAF", peakRating: 1849 },
  { rank: 63, name: "Bolivia", code: "BOL", flag: "🇧🇴", rating: 1601, confederation: "CONMEBOL", peakRating: 1798 },
  { rank: 64, name: "South Africa", code: "RSA", flag: "🇿🇦", rating: 1593, confederation: "CAF", peakRating: 1847 },
  { rank: 65, name: "Georgia", code: "GEO", flag: "🇬🇪", rating: 1584, confederation: "UEFA", peakRating: 1754 },
  { rank: 66, name: "Costa Rica", code: "CRC", flag: "🇨🇷", rating: 1583, confederation: "CONCACAF", peakRating: 1866 },
  { rank: 67, name: "United Arab Emirates", code: "UAE", flag: "🇦🇪", rating: 1577, confederation: "AFC", peakRating: 1692 },
  { rank: 68, name: "Angola", code: "ANG", flag: "🇦🇴", rating: 1568, confederation: "CAF", peakRating: 1628 },
  { rank: 69, name: "Romania", code: "ROU", flag: "🇷🇴", rating: 1566, confederation: "UEFA", peakRating: 1944 },
  { rank: 70, name: "Jamaica", code: "JAM", flag: "🇯🇲", rating: 1565, confederation: "CONCACAF", peakRating: 1700 },
  { rank: 71, name: "New Zealand", code: "NZL", flag: "🇳🇿", rating: 1563, confederation: "OFC", peakRating: 1642 },
  { rank: 72, name: "Burkina Faso", code: "BFA", flag: "🇧🇫", rating: 1551, confederation: "CAF", peakRating: 1617 },
  { rank: 73, name: "Haiti", code: "HAI", flag: "🇭🇹", rating: 1545, confederation: "CONCACAF", peakRating: 1673 },
  { rank: 74, name: "Iraq", code: "IRQ", flag: "🇮🇶", rating: 1539, confederation: "AFC", peakRating: 1740 },
  { rank: 75, name: "Honduras", code: "HON", flag: "🇭🇳", rating: 1530, confederation: "CONCACAF", peakRating: 1788 },
  { rank: 76, name: "Montenegro", code: "MNE", flag: "🇲🇪", rating: 1525, confederation: "UEFA", peakRating: 1720 },
  { rank: 77, name: "Cape Verde", code: "CPV", flag: "🇨🇻", rating: 1521, confederation: "CAF", peakRating: 1625 },
  { rank: 78, name: "Belarus", code: "BLR", flag: "🇧🇾", rating: 1517, confederation: "UEFA", peakRating: 1665 },
  { rank: 79, name: "Finland", code: "FIN", flag: "🇫🇮", rating: 1515, confederation: "UEFA", peakRating: 1757 },
  { rank: 79, name: "Ghana", code: "GHA", flag: "🇬🇭", rating: 1515, confederation: "CAF", peakRating: 1877 },
  { rank: 81, name: "Guatemala", code: "GUA", flag: "🇬🇹", rating: 1502, confederation: "CONCACAF", peakRating: 1642 },
  { rank: 81, name: "North Macedonia", code: "MKD", flag: "🇲🇰", rating: 1502, confederation: "UEFA", peakRating: 1667 },
  { rank: 83, name: "Palestine", code: "PLE", flag: "🇵🇸", rating: 1493, confederation: "AFC", peakRating: 1511 },
  { rank: 84, name: "Tunisia", code: "TUN", flag: "🇹🇳", rating: 1488, confederation: "CAF", peakRating: 1757 },
  { rank: 85, name: "Curaçao", code: "CUW", flag: "🇨🇼", rating: 1484, confederation: "CONCACAF", peakRating: 1617 },
  { rank: 86, name: "Guinea", code: "GUI", flag: "🇬🇳", rating: 1479, confederation: "CAF", peakRating: 1772 },
  { rank: 87, name: "Gambia", code: "GAM", flag: "🇬🇲", rating: 1473, confederation: "CAF", peakRating: 1473 },
  { rank: 88, name: "Suriname", code: "SUR", flag: "🇸🇷", rating: 1459, confederation: "CONCACAF", peakRating: 1592 },
  { rank: 89, name: "Benin", code: "BEN", flag: "🇧🇯", rating: 1455, confederation: "CAF", peakRating: 1540 },
  { rank: 89, name: "Qatar", code: "QAT", flag: "🇶🇦", rating: 1455, confederation: "AFC", peakRating: 1771 },
  { rank: 91, name: "Syria", code: "SYR", flag: "🇸🇾", rating: 1450, confederation: "AFC", peakRating: 1618 },
  { rank: 92, name: "Oman", code: "OMA", flag: "🇴🇲", rating: 1448, confederation: "AFC", peakRating: 1634 },
  { rank: 95, name: "Libya", code: "LBY", flag: "🇱🇾", rating: 1439, confederation: "CAF", peakRating: 1617 },
  { rank: 101, name: "Bulgaria", code: "BUL", flag: "🇧🇬", rating: 1401, confederation: "UEFA", peakRating: 1912 },
  { rank: 102, name: "Gabon", code: "GAB", flag: "🇬🇦", rating: 1397, confederation: "CAF", peakRating: 1594 },
  { rank: 108, name: "Kazakhstan", code: "KAZ", flag: "🇰🇿", rating: 1377, confederation: "UEFA", peakRating: 1666 },
  { rank: 111, name: "Niger", code: "NIG", flag: "🇳🇪", rating: 1367, confederation: "CAF", peakRating: 1409 },
  { rank: 124, name: "Bahrain", code: "BHR", flag: "🇧🇭", rating: 1337, confederation: "AFC", peakRating: 1634 },
];

// Pre-tournament (January 2026) ratings that seed the World Cup replay in lib/tournament.ts.
// Frozen so the tournament pages stay reproducible; current ratings are in TEAMS.
export const PRE_WORLD_CUP_RATINGS: Record<string, number> = {
  ESP: 2171, ARG: 2113, FRA: 2063, ENG: 2042, COL: 1998, BRA: 1979, POR: 1976, NED: 1959,
  CRO: 1933, ECU: 1933, NOR: 1922, GER: 1910, SUI: 1897, URU: 1890, TUR: 1880, JPN: 1879,
  SEN: 1869, DEN: 1864, ITA: 1859, BEL: 1849, MEX: 1834, PAR: 1833, AUT: 1818, MAR: 1806,
  CAN: 1806, UKR: 1802, SCO: 1790, KOR: 1784, RUS: 1782, AUS: 1774, SRB: 1769, GRE: 1761,
  IRN: 1754, USA: 1747, PAN: 1743, NGA: 1739, POL: 1735, UZB: 1735, CZE: 1731, CHI: 1731,
  ALG: 1728, WAL: 1715, VEN: 1715, KVX: 1714, PER: 1708, HUN: 1698, SVN: 1695, JOR: 1691,
  IRL: 1688, SVK: 1687, BOL: 1665, ALB: 1664, SWE: 1660, EGY: 1660, GEO: 1650, ROU: 1642,
  COD: 1639, CIV: 1637, CRC: 1632, ISR: 1631, TUN: 1614, CMR: 1606, NIR: 1602, MKD: 1592,
  KSA: 1592, MLI: 1589, NZL: 1586, IRQ: 1583, BIH: 1571, HON: 1567, ISL: 1566, CPV: 1561,
  HAI: 1542, ANG: 1541, UAE: 1540, BFA: 1533, JAM: 1530, RSA: 1529, GUA: 1526, GHA: 1509,
  FIN: 1509, BLR: 1496, OMA: 1490, SYR: 1487, GUI: 1485, PLE: 1470, CUW: 1467, BUL: 1453,
  MNE: 1444, SUR: 1440, QAT: 1427, LBY: 1424, GAM: 1424, BHR: 1417, BEN: 1411, KAZ: 1410,
  GAB: 1405, NIG: 1404,
};

export function getTeam(code: string): Team | undefined {
  return TEAMS.find((t) => t.code.toLowerCase() === code.toLowerCase());
}

export function getTeamsByConfederation(conf: Confederation): Team[] {
  return TEAMS.filter((t) => t.confederation === conf);
}

export const CONFEDERATIONS: Record<Confederation, { name: string; region: string; color: string }> = {
  UEFA: { name: "UEFA", region: "Europe", color: "#0066b3" },
  CONMEBOL: { name: "CONMEBOL", region: "South America", color: "#febe10" },
  CONCACAF: { name: "CONCACAF", region: "North America", color: "#e30613" },
  AFC: { name: "AFC", region: "Asia", color: "#003a70" },
  CAF: { name: "CAF", region: "Africa", color: "#009639" },
  OFC: { name: "OFC", region: "Oceania", color: "#0080c0" },
};

export function ratingTier(rating: number): { label: string; color: string } {
  if (rating >= 2100) return { label: "Elite", color: "text-amber-300" };
  if (rating >= 2000) return { label: "World Class", color: "text-emerald-300" };
  if (rating >= 1900) return { label: "Top Tier", color: "text-sky-300" };
  if (rating >= 1800) return { label: "Strong", color: "text-violet-300" };
  if (rating >= 1700) return { label: "Competitive", color: "text-zinc-300" };
  if (rating >= 1600) return { label: "Developing", color: "text-zinc-400" };
  return { label: "Emerging", color: "text-zinc-500" };
}

export function winProbability(rA: number, rB: number, homeAdvantage = 0): number {
  return 1 / (1 + Math.pow(10, (rB - rA - homeAdvantage) / 400));
}

// ISO 3166-1 alpha-2 codes (flagcdn slugs) for real flag images.
// Home nations use flagcdn's UK subdivision slugs.
export const ISO2: Record<string, string> = {
  ESP: "es", ARG: "ar", FRA: "fr", ENG: "gb-eng", COL: "co", BRA: "br",
  POR: "pt", NED: "nl", CRO: "hr", ECU: "ec", NOR: "no", GER: "de",
  SUI: "ch", URU: "uy", TUR: "tr", JPN: "jp", SEN: "sn", DEN: "dk",
  ITA: "it", BEL: "be", MEX: "mx", PAR: "py", AUT: "at", MAR: "ma",
  CAN: "ca", UKR: "ua", SCO: "gb-sct", KOR: "kr", RUS: "ru", AUS: "au",
  SRB: "rs", GRE: "gr", IRN: "ir", USA: "us", PAN: "pa", NGA: "ng",
  POL: "pl", UZB: "uz", CZE: "cz", CHI: "cl", ALG: "dz", WAL: "gb-wls",
  VEN: "ve", KVX: "xk", PER: "pe", HUN: "hu", SVN: "si", JOR: "jo",
  IRL: "ie", SVK: "sk", BOL: "bo", ALB: "al", SWE: "se", EGY: "eg",
  GEO: "ge", ROU: "ro", COD: "cd", CIV: "ci", CRC: "cr", ISR: "il",
  TUN: "tn", CMR: "cm", NIR: "gb-nir", MKD: "mk", KSA: "sa", MLI: "ml",
  NZL: "nz", IRQ: "iq", BIH: "ba", HON: "hn", ISL: "is", CPV: "cv",
  HAI: "ht", ANG: "ao", UAE: "ae", BFA: "bf", JAM: "jm", RSA: "za",
  GUA: "gt", GHA: "gh", FIN: "fi", BLR: "by", OMA: "om", SYR: "sy",
  GUI: "gn", PLE: "ps", CUW: "cw", BUL: "bg", MNE: "me", SUR: "sr",
  QAT: "qa", LBY: "ly", GAM: "gm", BHR: "bh", BEN: "bj", KAZ: "kz",
  GAB: "ga", NIG: "ne",
};

/** Real flag image URL (SVG, scales crisply at any size). */
export function flagUrl(code: string): string {
  const iso = ISO2[code.toUpperCase()];
  return iso ? `https://flagcdn.com/${iso}.svg` : "";
}

export type ExternalProfile = {
  site: string;
  label: string;
  url: string;
  note: string;
};

/** Deep links to this nation's presence on related football sites. */
export function externalProfiles(team: Team): ExternalProfile[] {
  const slug = team.name.replace(/ /g, "_");
  const profiles: ExternalProfile[] = [
    {
      site: "EloRatings",
      label: "eloratings.net",
      url: `https://www.eloratings.net/${encodeURIComponent(slug)}`,
      note: "Full national-team Elo history & match log",
    },
    {
      site: "PlayerElo",
      label: "playerelo.football",
      url: "https://playerelo.football/",
      note: "Squad & player-level Elo ratings",
    },
    {
      site: "Wikipedia",
      label: "wikipedia.org",
      url: `https://en.wikipedia.org/wiki/Special:Search?go=Go&search=${encodeURIComponent(
        team.name + " national football team"
      )}`,
      note: "Squad, history & records",
    },
  ];
  // ClubElo only tracks UEFA club sides, so surface it where it has real data.
  if (team.confederation === "UEFA") {
    profiles.splice(2, 0, {
      site: "ClubElo",
      label: "clubelo.com",
      url: `http://clubelo.com/${team.code}`,
      note: "Club sides from this nation",
    });
  }
  return profiles;
}

// Tri-nation host accent colors (2026 hosts) for the "Host" badge.
export function hostBadge(
  code: string
): { text: string; bg: string; border: string } | null {
  switch (code.toUpperCase()) {
    case "USA":
      return { text: "#79b8f7", bg: "rgba(0,102,179,0.15)", border: "rgba(0,102,179,0.4)" };
    case "CAN":
      return { text: "#ff9a9d", bg: "rgba(228,0,43,0.15)", border: "rgba(228,0,43,0.4)" };
    case "MEX":
      return { text: "#5fe39b", bg: "rgba(0,150,57,0.15)", border: "rgba(0,150,57,0.4)" };
    default:
      return null;
  }
}
