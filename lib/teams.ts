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
  asOf: "2026-11-12",
  ratedTeams: 244,
} as const;

export const TEAMS: Team[] = [
  { rank: 1, name: "Spain", code: "ESP", flag: "🇪🇸", rating: 2287, confederation: "UEFA", wcTitles: 1, peakRating: 2287 },
  { rank: 2, name: "Argentina", code: "ARG", flag: "🇦🇷", rating: 2175, confederation: "CONMEBOL", wcTitles: 3, peakRating: 2200 },
  { rank: 3, name: "England", code: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", rating: 2146, confederation: "UEFA", wcTitles: 1, peakRating: 2213 },
  { rank: 4, name: "France", code: "FRA", flag: "🇫🇷", rating: 2104, confederation: "UEFA", wcTitles: 2, peakRating: 2163 },
  { rank: 5, name: "Portugal", code: "POR", flag: "🇵🇹", rating: 2055, confederation: "UEFA", peakRating: 2060 },
  { rank: 6, name: "Brazil", code: "BRA", flag: "🇧🇷", rating: 2001, confederation: "CONMEBOL", wcTitles: 5, peakRating: 2196 },
  { rank: 7, name: "Colombia", code: "COL", flag: "🇨🇴", rating: 1990, confederation: "CONMEBOL", peakRating: 2069 },
  { rank: 8, name: "Switzerland", code: "SUI", flag: "🇨🇭", rating: 1975, confederation: "UEFA", peakRating: 1975 },
  { rank: 9, name: "Netherlands", code: "NED", flag: "🇳🇱", rating: 1974, confederation: "UEFA", peakRating: 2153 },
  { rank: 10, name: "Belgium", code: "BEL", flag: "🇧🇪", rating: 1956, confederation: "UEFA", peakRating: 2157 },
  { rank: 11, name: "Italy", code: "ITA", flag: "🇮🇹", rating: 1910, confederation: "UEFA", wcTitles: 4, peakRating: 2135 },
  { rank: 12, name: "Norway", code: "NOR", flag: "🇳🇴", rating: 1901, confederation: "UEFA", peakRating: 1973 },
  { rank: 13, name: "Japan", code: "JPN", flag: "🇯🇵", rating: 1897, confederation: "AFC", peakRating: 1925 },
  { rank: 14, name: "Morocco", code: "MAR", flag: "🇲🇦", rating: 1896, confederation: "CAF", peakRating: 1923 },
  { rank: 15, name: "Germany", code: "GER", flag: "🇩🇪", rating: 1895, confederation: "UEFA", wcTitles: 4, peakRating: 2222 },
  { rank: 16, name: "Mexico", code: "MEX", flag: "🇲🇽", rating: 1868, confederation: "CONCACAF", host: true, qualified: true, peakRating: 1985 },
  { rank: 17, name: "Denmark", code: "DEN", flag: "🇩🇰", rating: 1861, confederation: "UEFA", peakRating: 2074 },
  { rank: 18, name: "Croatia", code: "CRO", flag: "🇭🇷", rating: 1856, confederation: "UEFA", peakRating: 2015 },
  { rank: 19, name: "Uruguay", code: "URU", flag: "🇺🇾", rating: 1851, confederation: "CONMEBOL", wcTitles: 2, peakRating: 2104 },
  { rank: 20, name: "Ecuador", code: "ECU", flag: "🇪🇨", rating: 1849, confederation: "CONMEBOL", peakRating: 1938 },
  { rank: 21, name: "Austria", code: "AUT", flag: "🇦🇹", rating: 1841, confederation: "UEFA", peakRating: 2070 },
  { rank: 22, name: "Paraguay", code: "PAR", flag: "🇵🇾", rating: 1836, confederation: "CONMEBOL", peakRating: 1955 },
  { rank: 23, name: "Senegal", code: "SEN", flag: "🇸🇳", rating: 1805, confederation: "CAF", peakRating: 1879 },
  { rank: 24, name: "Greece", code: "GRE", flag: "🇬🇷", rating: 1804, confederation: "UEFA", peakRating: 1932 },
  { rank: 25, name: "United States", code: "USA", flag: "🇺🇸", rating: 1792, confederation: "CONCACAF", host: true, qualified: true, peakRating: 1890 },
  { rank: 26, name: "Russia", code: "RUS", flag: "🇷🇺", rating: 1787, confederation: "UEFA", peakRating: 2085 },
  { rank: 27, name: "Australia", code: "AUS", flag: "🇦🇺", rating: 1786, confederation: "AFC", peakRating: 1876 },
  { rank: 28, name: "Sweden", code: "SWE", flag: "🇸🇪", rating: 1774, confederation: "UEFA", peakRating: 2012 },
  { rank: 29, name: "Turkey", code: "TUR", flag: "🇹🇷", rating: 1768, confederation: "UEFA", peakRating: 1910 },
  { rank: 30, name: "Algeria", code: "ALG", flag: "🇩🇿", rating: 1744, confederation: "CAF", peakRating: 1807 },
  { rank: 31, name: "Canada", code: "CAN", flag: "🇨🇦", rating: 1739, confederation: "CONCACAF", host: true, qualified: true, peakRating: 1841 },
  { rank: 32, name: "Iran", code: "IRN", flag: "🇮🇷", rating: 1738, confederation: "AFC", peakRating: 1853 },
  { rank: 33, name: "Venezuela", code: "VEN", flag: "🇻🇪", rating: 1732, confederation: "CONMEBOL", peakRating: 1829 },
  { rank: 34, name: "South Korea", code: "KOR", flag: "🇰🇷", rating: 1730, confederation: "AFC", peakRating: 1845 },
  { rank: 35, name: "Hungary", code: "HUN", flag: "🇭🇺", rating: 1725, confederation: "UEFA", peakRating: 2234 },
  { rank: 36, name: "Ukraine", code: "UKR", flag: "🇺🇦", rating: 1724, confederation: "UEFA", peakRating: 1873 },
  { rank: 37, name: "Chile", code: "CHI", flag: "🇨🇱", rating: 1723, confederation: "CONMEBOL", peakRating: 2040 },
  { rank: 37, name: "Ivory Coast", code: "CIV", flag: "🇨🇮", rating: 1723, confederation: "CAF", peakRating: 1863 },
  { rank: 39, name: "Scotland", code: "SCO", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", rating: 1718, confederation: "UEFA", peakRating: 2104 },
  { rank: 39, name: "Slovenia", code: "SVN", flag: "🇸🇮", rating: 1718, confederation: "UEFA", peakRating: 1777 },
  { rank: 41, name: "Egypt", code: "EGY", flag: "🇪🇬", rating: 1716, confederation: "CAF", peakRating: 1872 },
  { rank: 42, name: "Nigeria", code: "NGA", flag: "🇳🇬", rating: 1711, confederation: "CAF", peakRating: 1826 },
  { rank: 42, name: "Ireland", code: "IRL", flag: "🇮🇪", rating: 1711, confederation: "UEFA", peakRating: 1917 },
  { rank: 44, name: "Kosovo", code: "KVX", flag: "🇽🇰", rating: 1710, confederation: "UEFA", peakRating: 1737 },
  { rank: 45, name: "DR Congo", code: "COD", flag: "🇨🇩", rating: 1691, confederation: "CAF", peakRating: 1782 },
  { rank: 46, name: "Poland", code: "POL", flag: "🇵🇱", rating: 1685, confederation: "UEFA", peakRating: 2084 },
  { rank: 47, name: "Serbia", code: "SRB", flag: "🇷🇸", rating: 1683, confederation: "UEFA", peakRating: 2018 },
  { rank: 48, name: "Wales", code: "WAL", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", rating: 1681, confederation: "UEFA", peakRating: 1909 },
  { rank: 48, name: "Peru", code: "PER", flag: "🇵🇪", rating: 1681, confederation: "CONMEBOL", peakRating: 1916 },
  { rank: 50, name: "Slovakia", code: "SVK", flag: "🇸🇰", rating: 1678, confederation: "UEFA", peakRating: 1775 },
  { rank: 51, name: "Northern Ireland", code: "NIR", flag: "🇬🇧", rating: 1672, confederation: "UEFA", peakRating: 1853 },
  { rank: 51, name: "Bosnia & Herzegovina", code: "BIH", flag: "🇧🇦", rating: 1672, confederation: "UEFA", peakRating: 1806 },
  { rank: 53, name: "Czechia", code: "CZE", flag: "🇨🇿", rating: 1656, confederation: "UEFA", peakRating: 2033 },
  { rank: 54, name: "Panama", code: "PAN", flag: "🇵🇦", rating: 1654, confederation: "CONCACAF", peakRating: 1773 },
  { rank: 55, name: "Saudi Arabia", code: "KSA", flag: "🇸🇦", rating: 1639, confederation: "AFC", peakRating: 1735 },
  { rank: 56, name: "Uzbekistan", code: "UZB", flag: "🇺🇿", rating: 1636, confederation: "AFC", peakRating: 1766 },
  { rank: 57, name: "Mali", code: "MLI", flag: "🇲🇱", rating: 1629, confederation: "CAF", peakRating: 1651 },
  { rank: 58, name: "Georgia", code: "GEO", flag: "🇬🇪", rating: 1628, confederation: "UEFA", peakRating: 1754 },
  { rank: 59, name: "Jordan", code: "JOR", flag: "🇯🇴", rating: 1622, confederation: "AFC", peakRating: 1701 },
  { rank: 59, name: "Cameroon", code: "CMR", flag: "🇨🇲", rating: 1622, confederation: "CAF", peakRating: 1850 },
  { rank: 61, name: "Israel", code: "ISR", flag: "🇮🇱", rating: 1619, confederation: "UEFA", peakRating: 1775 },
  { rank: 62, name: "Bolivia", code: "BOL", flag: "🇧🇴", rating: 1613, confederation: "CONMEBOL", peakRating: 1798 },
  { rank: 63, name: "Albania", code: "ALB", flag: "🇦🇱", rating: 1612, confederation: "UEFA", peakRating: 1675 },
  { rank: 64, name: "Iceland", code: "ISL", flag: "🇮🇸", rating: 1597, confederation: "UEFA", peakRating: 1841 },
  { rank: 65, name: "South Africa", code: "RSA", flag: "🇿🇦", rating: 1595, confederation: "CAF", peakRating: 1847 },
  { rank: 66, name: "Costa Rica", code: "CRC", flag: "🇨🇷", rating: 1586, confederation: "CONCACAF", peakRating: 1866 },
  { rank: 67, name: "Haiti", code: "HAI", flag: "🇭🇹", rating: 1563, confederation: "CONCACAF", peakRating: 1673 },
  { rank: 68, name: "Angola", code: "ANG", flag: "🇦🇴", rating: 1562, confederation: "CAF", peakRating: 1629 },
  { rank: 69, name: "New Zealand", code: "NZL", flag: "🇳🇿", rating: 1561, confederation: "OFC", peakRating: 1642 },
  { rank: 70, name: "Cape Verde", code: "CPV", flag: "🇨🇻", rating: 1560, confederation: "CAF", peakRating: 1625 },
  { rank: 70, name: "United Arab Emirates", code: "UAE", flag: "🇦🇪", rating: 1560, confederation: "AFC", peakRating: 1692 },
  { rank: 72, name: "Romania", code: "ROU", flag: "🇷🇴", rating: 1554, confederation: "UEFA", peakRating: 1944 },
  { rank: 73, name: "Iraq", code: "IRQ", flag: "🇮🇶", rating: 1546, confederation: "AFC", peakRating: 1739 },
  { rank: 74, name: "Jamaica", code: "JAM", flag: "🇯🇲", rating: 1543, confederation: "CONCACAF", peakRating: 1700 },
  { rank: 75, name: "Belarus", code: "BLR", flag: "🇧🇾", rating: 1537, confederation: "UEFA", peakRating: 1666 },
  { rank: 76, name: "Tunisia", code: "TUN", flag: "🇹🇳", rating: 1533, confederation: "CAF", peakRating: 1757 },
  { rank: 76, name: "North Macedonia", code: "MKD", flag: "🇲🇰", rating: 1533, confederation: "UEFA", peakRating: 1667 },
  { rank: 78, name: "Honduras", code: "HON", flag: "🇭🇳", rating: 1530, confederation: "CONCACAF", peakRating: 1789 },
  { rank: 78, name: "Finland", code: "FIN", flag: "🇫🇮", rating: 1530, confederation: "UEFA", peakRating: 1757 },
  { rank: 80, name: "Guatemala", code: "GUA", flag: "🇬🇹", rating: 1524, confederation: "CONCACAF", peakRating: 1642 },
  { rank: 81, name: "Burkina Faso", code: "BFA", flag: "🇧🇫", rating: 1523, confederation: "CAF", peakRating: 1617 },
  { rank: 82, name: "Ghana", code: "GHA", flag: "🇬🇭", rating: 1514, confederation: "CAF", peakRating: 1877 },
  { rank: 83, name: "Palestine", code: "PLE", flag: "🇵🇸", rating: 1511, confederation: "AFC", peakRating: 1511 },
  { rank: 84, name: "Curaçao", code: "CUW", flag: "🇨🇼", rating: 1491, confederation: "CONCACAF", peakRating: 1617 },
  { rank: 85, name: "Montenegro", code: "MNE", flag: "🇲🇪", rating: 1489, confederation: "UEFA", peakRating: 1720 },
  { rank: 86, name: "Syria", code: "SYR", flag: "🇸🇾", rating: 1479, confederation: "AFC", peakRating: 1618 },
  { rank: 87, name: "Oman", code: "OMA", flag: "🇴🇲", rating: 1469, confederation: "AFC", peakRating: 1633 },
  { rank: 87, name: "Qatar", code: "QAT", flag: "🇶🇦", rating: 1469, confederation: "AFC", peakRating: 1771 },
  { rank: 87, name: "Gambia", code: "GAM", flag: "🇬🇲", rating: 1469, confederation: "CAF", peakRating: 1469 },
  { rank: 90, name: "Guinea", code: "GUI", flag: "🇬🇳", rating: 1463, confederation: "CAF", peakRating: 1773 },
  { rank: 91, name: "Suriname", code: "SUR", flag: "🇸🇷", rating: 1455, confederation: "CONCACAF", peakRating: 1592 },
  { rank: 93, name: "Bulgaria", code: "BUL", flag: "🇧🇬", rating: 1450, confederation: "UEFA", peakRating: 1912 },
  { rank: 95, name: "Benin", code: "BEN", flag: "🇧🇯", rating: 1433, confederation: "CAF", peakRating: 1540 },
  { rank: 97, name: "Gabon", code: "GAB", flag: "🇬🇦", rating: 1421, confederation: "CAF", peakRating: 1593 },
  { rank: 101, name: "Libya", code: "LBY", flag: "🇱🇾", rating: 1394, confederation: "CAF", peakRating: 1617 },
  { rank: 104, name: "Kazakhstan", code: "KAZ", flag: "🇰🇿", rating: 1387, confederation: "UEFA", peakRating: 1622 },
  { rank: 113, name: "Niger", code: "NIG", flag: "🇳🇪", rating: 1370, confederation: "CAF", peakRating: 1409 },
  { rank: 131, name: "Bahrain", code: "BHR", flag: "🇧🇭", rating: 1314, confederation: "AFC", peakRating: 1634 },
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
