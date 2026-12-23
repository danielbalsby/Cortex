import type { KropPunkt } from "./Krop";
import { REGIONER, type MskId } from "./regioner";

// Bevægeapparatets regioner på kropsoversigten (startskærmen). Ren layoutdata, intet klinisk.
// Koordinater i Krop.tsx' viewBox. Bilaterale regioner har to punkter, som begge åbner samme
// region. Etiketterne står skiftevis venstre/højre, så de ikke står oven i hinanden.
const PLACERING: Record<MskId, Pick<KropPunkt, "punkter" | "etiket">> = {
  skulder: { punkter: [{ x: 142, y: 91 }, { x: 218, y: 91 }], etiket: { side: "hoejre", y: 91 } },
  albue: { punkter: [{ x: 133, y: 151 }, { x: 227, y: 151 }], etiket: { side: "venstre", y: 151 } },
  ryg: { punkter: [{ x: 180, y: 170.5 }], etiket: { side: "hoejre", y: 170.5 } },
  knae: { punkter: [{ x: 161, y: 285 }, { x: 199, y: 285 }], etiket: { side: "venstre", y: 285 } },
  ankel: { punkter: [{ x: 160, y: 361 }, { x: 200, y: 361 }], etiket: { side: "hoejre", y: 361 } }
};

/** Punkterne til kroppen; regioner uden indhold vises nedtonet. Tasten er regionens nummer (1–5). */
export function mskPunkter(harIndhold: (id: MskId) => boolean): KropPunkt[] {
  return REGIONER.map((r, i) => ({ id: r.id, navn: r.navn, tast: String(i + 1), ...PLACERING[r.id], uden: !harIndhold(r.id) }));
}
