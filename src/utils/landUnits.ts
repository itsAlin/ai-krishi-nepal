/**
 * Nepali land measurement units + conversions.
 * All values normalised to square metres.
 */
export interface LandUnit {
  id: string;
  label: string;
  ne: string;
  sqm: number;
  region: "Hill" | "Terai" | "International";
  note: string;
}

export const LAND_UNITS: LandUnit[] = [
  // Hill region
  { id: "ropani",  label: "Ropani",   ne: "रोपनी",    sqm: 508.72,   region: "Hill",          note: "1 Ropani = 16 Aana" },
  { id: "aana",    label: "Aana",     ne: "आना",      sqm: 31.795,   region: "Hill",          note: "1 Aana = 4 Paisa" },
  { id: "paisa",   label: "Paisa",    ne: "पैसा",     sqm: 7.949,    region: "Hill",          note: "1 Paisa = 4 Dam" },
  { id: "dam",     label: "Dam",      ne: "दाम",      sqm: 1.987,    region: "Hill",          note: "Smallest hill unit" },
  // Terai region
  { id: "bigha",   label: "Bigha",    ne: "बिघा",     sqm: 6772.63,  region: "Terai",         note: "1 Bigha = 20 Kattha" },
  { id: "kattha",  label: "Kattha",   ne: "कट्ठा",    sqm: 338.63,   region: "Terai",         note: "1 Kattha = 20 Dhur" },
  { id: "dhur",    label: "Dhur",     ne: "धुर",      sqm: 16.93,    region: "Terai",         note: "Smallest Terai unit" },
  // International
  { id: "hectare", label: "Hectare",  ne: "हेक्टर",   sqm: 10000,    region: "International", note: "1 Ha = 10,000 sq.m" },
  { id: "acre",    label: "Acre",     ne: "एकर",      sqm: 4046.86,  region: "International", note: "1 Acre = 4,047 sq.m" },
  { id: "sqm",     label: "Sq. Metre", ne: "वर्ग मि.", sqm: 1,       region: "International", note: "Base SI unit" },
];

export const UNIT_BY_ID: Record<string, LandUnit> = Object.fromEntries(
  LAND_UNITS.map(u => [u.id, u])
);

/** Convert any value+unit into square metres. */
export function toSqm(value: number, unitId: string): number {
  return value * (UNIT_BY_ID[unitId]?.sqm ?? 1);
}

/** Convert any value+unit into hectares (agronomy rates are per-hectare). */
export function toHectares(value: number, unitId: string): number {
  return toSqm(value, unitId) / 10000;
}

/** Convert any value+unit into Ropani (common conversational reference). */
export function toRopani(value: number, unitId: string): number {
  return toSqm(value, unitId) / 508.72;
}

export function unitLabel(unitId: string): string {
  const u = UNIT_BY_ID[unitId];
  return u ? `${u.label} (${u.ne})` : unitId;
}

/** Human readable equivalence strip for the selected unit. */
export function describeUnit(unitId: string): string {
  const u = UNIT_BY_ID[unitId];
  if (!u) return "";
  if (u.id === "hectare") return "1 Hectare ≈ 19.66 Ropani ≈ 1.48 Bigha ≈ 2.47 Acre";
  if (u.id === "acre") return "1 Acre ≈ 7.95 Ropani ≈ 0.60 Bigha ≈ 0.40 Hectare";
  if (u.id === "ropani") return "1 Ropani = 16 Aana = 64 Paisa = 508.72 sq.m";
  if (u.id === "aana") return "1 Aana = 4 Paisa = 16 Dam = 31.80 sq.m";
  if (u.id === "paisa") return "1 Paisa = 4 Dam = 7.95 sq.m";
  if (u.id === "dam") return "1 Dam = 1.99 sq.m";
  if (u.id === "bigha") return "1 Bigha = 20 Kattha = 400 Dhur = 6,772.63 sq.m";
  if (u.id === "kattha") return "1 Kattha = 20 Dhur = 338.63 sq.m";
  if (u.id === "dhur") return "1 Dhur = 16.93 sq.m";
  return "1 sq.m = 0.0002 Hectare";
}

/** NPR currency formatting. */
export function npr(n: number): string {
  if (!isFinite(n)) return "—";
  return "Rs " + Math.round(n).toLocaleString("en-IN");
}
