import type { Felt, Region, Svar } from "../indhold/typer";
import { alleFelter, erSynligt, passer, saetSvar } from "./notat";

/**
 * Står feltet på skærmen? Synligt (visHvis) og – for ekstra fund – enten udfoldet,
 * besvaret eller fremhævet af fremHvis. Et besvaret felt foldes aldrig væk.
 */
export function erVist(felt: Felt, svar: Svar, flereFund: boolean): boolean {
  if (!erSynligt(felt, svar)) return false;
  if (!felt.ekstra || flereFund || felt.id in svar) return true;
  return (felt.fremHvis ?? []).some((gruppe) => passer(gruppe, svar));
}

/** Ekstra fund, der lige nu er foldet væk (synlige, men ikke vist). */
export function sammenfoldede(felter: readonly Felt[], svar: Svar): Felt[] {
  return felter.filter((felt) => felt.ekstra && erSynligt(felt, svar) && !erVist(felt, svar, false));
}

export function synligeFelter(region: Region, svar: Svar, flereFund = true): Felt[] {
  return alleFelter(region).filter((felt) => erVist(felt, svar, flereFund));
}

/** Feltet før/efter det aktive blandt de viste. Bliver stående i enderne. */
export function naboFelt(
  region: Region,
  svar: Svar,
  aktivId: string | undefined,
  retning: 1 | -1,
  flereFund = true
): string | undefined {
  const felter = synligeFelter(region, svar, flereFund);
  if (felter.length === 0) return undefined;
  const index = felter.findIndex((felt) => felt.id === aktivId);
  if (index === -1) {
    // Det aktive felt er foldet væk: gå til nærmeste viste felt i den ønskede retning.
    const alle = alleFelter(region);
    const fra = alle.findIndex((felt) => felt.id === aktivId);
    if (fra === -1) return felter[0].id;
    const vist = new Set(felter.map((felt) => felt.id));
    const efter = alle.slice(fra + 1).find((felt) => vist.has(felt.id));
    const foer = alle.slice(0, fra).reverse().find((felt) => vist.has(felt.id));
    return (retning === 1 ? efter ?? foer : foer ?? efter)?.id;
  }
  return felter[Math.min(felter.length - 1, Math.max(0, index + retning))].id;
}

/**
 * Næste felt efter et svar (tal) eller Enter. Springer fritekst over: ellers havner markøren i
 * "Supplerende", og genvejene D, V og A bliver skrevet som bogstaver i notatet. Er der ikke flere
 * valgfelter, er svaret det sidste valgfelt. Fritekst nås med piletasterne eller musen.
 * `forudfyldte` (standardforløb) springes også over, så lægen kun stopper ved det, der mangler svar.
 */
export function naesteValgfelt(
  region: Region,
  svar: Svar,
  aktivId: string | undefined,
  flereFund = true,
  forudfyldte: Svar = {}
): string | undefined {
  const alle = alleFelter(region);
  const fra = alle.findIndex((felt) => felt.id === aktivId);
  const kandidat = (felt: Felt) => felt.type !== "tekst" && erVist(felt, svar, flereFund);
  return (alle.slice(fra + 1).find((felt) => kandidat(felt) && !(felt.id in forudfyldte)) ?? alle.slice(0, fra + 1).reverse().find(kandidat))?.id ?? aktivId;
}

/**
 * Slår ét valg til/fra i et flervalgsfelt. Et valg med `alene` udelukker de andre: vælges det,
 * fravælges resten; vælges et andet valg, fravælges det. Bruges af både mus og tastatur.
 */
export function skiftFlere(felt: Felt, valgte: readonly string[], valgId: string): string[] {
  if (valgte.includes(valgId)) return valgte.filter((id) => id !== valgId);
  const valg = felt.valg?.find((v) => v.id === valgId);
  if (valg?.alene) return [valgId];
  const alene = new Set((felt.valg ?? []).filter((v) => v.alene).map((v) => v.id));
  return [...valgte.filter((id) => !alene.has(id)), valgId];
}

/**
 * Tastetryk 1–9 i et valgfelt. Enkeltvalg: vælger og rykker frem; samme tal
 * igen fravælger og bliver stående. Flervalg: slår til/fra og bliver stående.
 */
export function vaelgMedTal(
  region: Region,
  svar: Svar,
  feltId: string,
  tal: number
): { svar: Svar; rykFrem: boolean } {
  const felt = alleFelter(region).find((item) => item.id === feltId);
  const valg = felt?.valg?.[tal - 1];
  if (!felt || !valg || felt.type === "tekst" || !erSynligt(felt, svar)) return { svar, rykFrem: false };

  const nu = svar[feltId];
  if (felt.type === "flere") {
    const valgte = Array.isArray(nu) ? nu : [];
    return { svar: saetSvar(region, svar, feltId, skiftFlere(felt, valgte, valg.id)), rykFrem: false };
  }
  if (nu === valg.id) return { svar: saetSvar(region, svar, feltId, ""), rykFrem: false };
  return { svar: saetSvar(region, svar, feltId, valg.id), rykFrem: true };
}

/**
 * N-genvejen: udfylder normalfundet i de viste felter, der har et
 * normalfund og endnu ikke er besvaret. Overskriver aldrig et eksisterende svar.
 */
export function udfyldNormale(region: Region, svar: Svar, flereFund = true): Svar {
  let naeste = svar;
  for (const felt of alleFelter(region)) {
    const normal = felt.valg?.find((valg) => valg.normal);
    // Felter, der er foldet væk, udfyldes ikke: lægen har ikke set dem.
    if (!normal || felt.id in naeste || !erVist(felt, naeste, flereFund)) continue;
    naeste = saetSvar(region, naeste, felt.id, felt.type === "flere" ? [normal.id] : normal.id);
  }
  return naeste;
}
