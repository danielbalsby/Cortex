import type { Score, Svar } from "../indhold/typer";
import { passer } from "./notat";

// Tæller en kildebelagt score (fx Centor) ud fra lægens svar. Ren aritmetik: kriterierne og
// handlingstrinene står i indholdsfilen med kilder. Intet vægtes, intet skønnes.

export type ScoreResultat = {
  id: string;
  navn: string;
  point: number;
  ikkeVurderet: number; // kriterier, hvis felt ikke er besvaret
  trin?: string; // kildens handling ved pointtallet – kun når alle kriterier er vurderet
};

export function taelScore(score: Score, svar: Svar): ScoreResultat[] {
  return score.varianter.map((variant) => {
    const vurderede = variant.kriterier.filter((k) => svar[k.felt] !== undefined);
    const point = vurderede.filter(
      (k) =>
        k.hvis.some((gruppe) => gruppe.length > 0 && passer(gruppe, svar)) &&
        !(k.medmindre ?? []).some((gruppe) => gruppe.length > 0 && passer(gruppe, svar))
    ).length;
    const ikkeVurderet = variant.kriterier.length - vurderede.length;
    const trin = ikkeVurderet === 0 ? score.trin.find((t) => point >= t.fra && point <= t.til)?.tekst : undefined;
    return { id: variant.id, navn: variant.navn, point, ikkeVurderet, trin };
  });
}

/** Kort tekst: "Centor 3" når varianterne er enige, ellers "Centor 3 (DSAM ≥ 38 °C) / 2 (…)". */
export function scoreTekst(score: Score, resultater: ScoreResultat[]): string {
  const ens = resultater.every((r) => r.point === resultater[0]?.point);
  if (ens) return `${score.navn} ${resultater[0]?.point ?? 0}`;
  return `${score.navn} ${resultater.map((r) => `${r.point} (${r.navn})`).join(" / ")}`;
}

/** Sætningen til notatet – kun når alle kriterier er vurderet. Ellers tom. */
export function scoreNotat(score: Score | undefined, svar: Svar): string {
  if (!score) return "";
  const resultater = taelScore(score, svar);
  if (resultater.some((r) => r.ikkeVurderet > 0)) return "";
  return `${scoreTekst(score, resultater)}.`;
}
