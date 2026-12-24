import { blokFraTast, regionFraTast, type BlokId } from "./regioner";

// Afgør, hvad et tastetryk skal gøre. Ren funktion uden DOM, så hele
// tastaturbetjeningen kan testes automatisk. App.tsx oversætter selve
// tastetrykket til input og udfører det svar, der kommer tilbage.

/** Hvor fokus står: et feltrække/siden, et tekstfelt, en knap/link/fold-ud, eller beslutningsstøtten. */
export type Fokus = "felt" | "tekst" | "egen" | "panel";

/** Hvad der vises: startskærm (eller region uden indhold), en region med felter, eller gennemgangssiden. */
export type Skaerm = "start" | "region" | "gennemgang";

export type Tast = { key: string; ctrl?: boolean; meta?: boolean; alt?: boolean; repeat?: boolean };

export type Handling =
  | { type: "ingen" }
  | { type: "kopier" }
  | { type: "esc" }
  | { type: "aabn"; maal: string }
  | { type: "blok"; blok: BlokId }
  | { type: "flyt"; retning: 1 | -1 }
  | { type: "naeste" }
  | { type: "tal"; tal: number }
  | { type: "normal" }
  | { type: "standardforloeb" }
  | { type: "godkendForudfyldte" }
  | { type: "flereFund" }
  | { type: "fortryd" }
  | { type: "tilNotat" }
  | { type: "tagForslag" }
  | { type: "tilDiagnoser" };

const INGEN: Handling = { type: "ingen" };

export function tolkTast(tast: Tast, fokus: Fokus, skaerm: Skaerm, blok: BlokId = "msk"): Handling {
  // En holdt tast gentages ikke – kun piletasterne må gentage (bladre). Ellers kan en
  // holdt Esc nulstille, og et holdt tal vælge og rykke videre i flere felter.
  if (tast.repeat && tast.key !== "ArrowDown" && tast.key !== "ArrowUp") return INGEN;
  if ((tast.ctrl || tast.meta) && tast.key === "Enter") return { type: "kopier" };
  // Ctrl/⌘+Z fortryder sidste ændring – også en nulstilling (Esc Esc) eller et regionsskift –
  // men ikke i tekstfelter, hvor browseren selv fortryder.
  if ((tast.ctrl || tast.meta) && (tast.key === "z" || tast.key === "Z") && skaerm !== "gennemgang" && fokus !== "tekst")
    return { type: "fortryd" };
  if (tast.ctrl || tast.meta || tast.alt) return INGEN;
  if (tast.key === "Escape") return { type: "esc" };

  if (skaerm === "gennemgang") return INGEN;

  if (skaerm === "start") {
    if (fokus === "tekst") return INGEN;
    if (tast.key === "0") return { type: "aabn", maal: "eksempel" };
    if (tast.key === "g" || tast.key === "G") return { type: "aabn", maal: "gennemgang" };
    // B/I skifter blok (bevægeapparat/infektion); tallene vælger region i den valgte blok.
    const nyBlok = blokFraTast(tast.key);
    if (nyBlok) return { type: "blok", blok: nyBlok };
    const region = regionFraTast(tast.key, blok);
    return region ? { type: "aabn", maal: region } : INGEN;
  }

  // Knapper, links og fold-ud-felter beholder deres egen Enter og piletaster, og i
  // beslutningsstøtten må tasterne aldrig ændre felterne til venstre.
  // V/P på et fokuseret punkt i beslutningsstøtten tilføjer eller fjerner det i notatet.
  if ((fokus === "egen" || fokus === "panel") && ["v", "V", "p", "P"].includes(tast.key)) return { type: "tilNotat" };
  // A tager "Forslag til plan" med i P (ét tryk, én fortryd); D flytter fokus til de forenelige diagnoser.
  if (fokus !== "tekst" && (tast.key === "a" || tast.key === "A")) return { type: "tagForslag" };
  if (fokus !== "tekst" && (tast.key === "d" || tast.key === "D")) return { type: "tilDiagnoser" };
  // G godkender alle forudfyldte fund fra standardforløbet (ét tryk, én fortryd).
  if (fokus !== "tekst" && (tast.key === "g" || tast.key === "G")) return { type: "godkendForudfyldte" };
  if (fokus === "egen" || fokus === "panel") return INGEN;

  // Enter går til næste valgfelt og springer fritekst over; piletasterne går også i fritekst.
  if (tast.key === "Enter") return { type: "naeste" };
  if (tast.key === "ArrowDown") return { type: "flyt", retning: 1 };
  if (tast.key === "ArrowUp") return { type: "flyt", retning: -1 };

  if (fokus === "tekst") return INGEN; // almindelig skrivning
  if (/^[1-9]$/.test(tast.key)) return { type: "tal", tal: Number(tast.key) };
  if (tast.key === "n" || tast.key === "N") return { type: "normal" };
  // S forudfylder regionens standardforløb. Fundene kommer først i notatet, når de er godkendt (G).
  if (tast.key === "s" || tast.key === "S") return { type: "standardforloeb" };
  // F folder de ekstra fund ud eller ind (fx skulderens bekræftende tests).
  if (tast.key === "f" || tast.key === "F") return { type: "flereFund" };
  return INGEN;
}
