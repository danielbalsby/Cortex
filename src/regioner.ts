// Cortex har to blokke, som vælges i fanerne øverst. Hver blok viser kun sine egne regioner.
// Inden for en blok bestemmer rækkefølgen tasten (1, 2, 3 …).

// Bevægeapparatets fem regioner.
export const REGIONER = [
  { id: "skulder", navn: "Skulder" },
  { id: "albue", navn: "Albue" },
  { id: "ryg", navn: "Lænderyg" },
  { id: "knae", navn: "Knæ" },
  { id: "ankel", navn: "Ankel" }
] as const;

// Infektionsblokken.
export const INFEKTIONER = [
  { id: "hals", navn: "Hals/tonsiller" },
  { id: "lunger", navn: "Lunger" },
  { id: "urinveje", navn: "Urinveje" },
  { id: "oere", navn: "Ører" },
  { id: "bihuler", navn: "Bihuler" },
  { id: "hud", navn: "Hud" }
] as const;

export type MskId = (typeof REGIONER)[number]["id"];
export type RegionId = MskId | (typeof INFEKTIONER)[number]["id"];

export const BLOKKE = [
  { id: "msk", navn: "Bevægeapparat", tast: "B", regioner: REGIONER },
  { id: "infektion", navn: "Infektion", tast: "I", regioner: INFEKTIONER }
] as const;

export type BlokId = (typeof BLOKKE)[number]["id"];

/** Alle regioner med indholdsfil, i den rækkefølge de vises. */
export const ALLE_REGIONER: readonly { id: RegionId; navn: string }[] = [...REGIONER, ...INFEKTIONER];

export function regionerI(blok: BlokId): readonly { id: RegionId; navn: string }[] {
  return BLOKKE.find((b) => b.id === blok)?.regioner ?? [];
}

/** Den blok, en region hører til. */
export function blokFor(id: string): BlokId | undefined {
  return BLOKKE.find((b) => b.regioner.some((r) => r.id === id))?.id;
}

/** Oversætter et tal ("1"–"9") til en region i den valgte blok. Alt andet giver undefined. */
export function regionFraTast(tast: string, blok: BlokId = "msk"): RegionId | undefined {
  if (!/^[1-9]$/.test(tast)) return undefined;
  return regionerI(blok)[Number(tast) - 1]?.id;
}

/** Oversætter B/I til en blok. Alt andet giver undefined. */
export function blokFraTast(tast: string): BlokId | undefined {
  return BLOKKE.find((b) => b.tast === tast.toUpperCase())?.id;
}
