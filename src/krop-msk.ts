import type { KropPunkt } from "./Krop";
import { REGIONER, type RegionId } from "./regioner";

// Bevægeapparatets regioner på kropsoversigten (startskærmen). Ren layoutdata, intet klinisk.
// Koordinater i Krop.tsx' viewBox. Bilaterale regioner har to punkter, som begge åbner samme
// region. Etiketterne står skiftevis venstre/højre, så de ikke står oven i hinanden.
const PLACERING: Record<RegionId, Pick<KropPunkt, "punkter" | "etiket">> = {
  skulder: { punkter: [{ x: 148, y: 84 }, { x: 212, y: 84 }], etiket: { side: "hoejre", y: 84 } },
  albue: { punkter: [{ x: 137, y: 150 }, { x: 223, y: 150 }], etiket: { side: "venstre", y: 150 } },
  ryg: { punkter: [{ x: 180, y: 178 }], etiket: { side: "hoejre", y: 178 } },
  knae: { punkter: [{ x: 164, y: 282 }, { x: 196, y: 282 }], etiket: { side: "venstre", y: 282 } },
  ankel: { punkter: [{ x: 162, y: 362 }, { x: 198, y: 362 }], etiket: { side: "hoejre", y: 362 } }
};

/** Punkterne til kroppen; regioner uden indhold vises nedtonet. Tasten er regionens nummer (1–5). */
export function mskPunkter(harIndhold: (id: RegionId) => boolean): KropPunkt[] {
  return REGIONER.map((r, i) => ({ id: r.id, navn: r.navn, tast: String(i + 1), ...PLACERING[r.id], uden: !harIndhold(r.id) }));
}
