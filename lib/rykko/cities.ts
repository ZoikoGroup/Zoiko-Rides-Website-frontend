/**
 * Cities shown on the Locations page (/locations). This is the single list: the Locations page
 * city search and Rykko's coverage answers both read it, so they can't disagree.
 * Pure data, no React or server APIs (safe to import anywhere, and unit-tested).
 */

export type City = { name: string; state: string; aliases?: string[] };

/** Cities where the Locations page says Zoiko Rides is active. */
export const ACTIVE_CITIES: City[] = [
  { name: "Bengaluru", state: "Karnataka", aliases: ["bangalore"] },
  { name: "Hyderabad", state: "Telangana" },
  { name: "Pune", state: "Maharashtra" },
  { name: "Mumbai", state: "Maharashtra", aliases: ["bombay"] },
  { name: "Delhi NCR", state: "Delhi", aliases: ["delhi", "new delhi", "ncr"] },
  { name: "Chennai", state: "Tamil Nadu", aliases: ["madras"] },
  { name: "Nagpur", state: "Maharashtra" },
];

/** Cities the Locations page lists as coming soon. */
export const COMING_SOON_CITIES: City[] = [
  { name: "Ahmedabad", state: "Gujarat" },
  { name: "Jaipur", state: "Rajasthan" },
  { name: "Kolkata", state: "West Bengal", aliases: ["calcutta"] },
  { name: "Lucknow", state: "Uttar Pradesh" },
];

export type CityStatus = { city: City; status: "active" | "coming-soon" };

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function mentions(text: string, city: City): boolean {
  const names = [city.name, ...(city.aliases ?? [])].map((n) => escape(n.toLowerCase()));
  return new RegExp(`\\b(${names.join("|")})\\b`).test(text.toLowerCase());
}

/** The listed city a question or search names, if any ("is it in bangalore?" → Bengaluru, active). */
export function findCity(text: string): CityStatus | null {
  const active = ACTIVE_CITIES.find((c) => mentions(text, c));
  if (active) return { city: active, status: "active" };
  const soon = COMING_SOON_CITIES.find((c) => mentions(text, c));
  return soon ? { city: soon, status: "coming-soon" } : null;
}

/** "A, B and C" */
export function listNames(cities: City[]): string {
  const names = cities.map((c) => c.name);
  return names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
