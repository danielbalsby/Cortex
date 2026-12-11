// Bevægeapparatets fem regioner. Rækkefølgen bestemmer tasten (1–5).
export const REGIONER = [
  { id: "skulder", navn: "Skulder" },
  { id: "albue", navn: "Albue" },
  { id: "ryg", navn: "Lænderyg" },
  { id: "knae", navn: "Knæ" },
  { id: "ankel", navn: "Ankel" }
] as const;

// Infektionsblokken. Tasten er et bogstav på startskærmen (tallene hører til bevægeapparatet).
export const INFEKTIONER = [{ id: "hals", navn: "Hals/tonsiller", tast: "H" }] as const;

/** Alle regioner med indholdsfil, i den rækkefølge de vises. */
export const ALLE_REGIONER = [...REGIONER, ...INFEKTIONER];

export type MskId = (typeof REGIONER)[number]["id"];
export type RegionId = MskId | (typeof INFEKTIONER)[number]["id"];

/** Oversætter et tastetryk ("1"–"5" eller en infektions bogstav) til en region. Alt andet giver undefined. */
export function regionFraTast(tast: string): RegionId | undefined {
  if (/^[1-9]$/.test(tast)) return REGIONER[Number(tast) - 1]?.id;
  return INFEKTIONER.find((item) => item.tast === tast.toUpperCase())?.id;
}
