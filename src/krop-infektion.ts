import type { KropPunkt } from "./Krop";
import { INFEKTIONER } from "./regioner";

// Infektionsblokkens punkter på kropsoversigten (startskærmen). Ren layoutdata, intet klinisk.
// Koordinater i Krop.tsx' viewBox. Punkter uden indholdsfil vises nedtonet og gør intet – de
// viser, hvad der kan komme (én region ad gangen).
const PLACERING: Record<string, Pick<KropPunkt, "navn" | "punkter" | "etiket">> = {
  bihuler: { navn: "Bihuler", punkter: [{ x: 180, y: 30 }], etiket: { side: "venstre", y: 26 } },
  oere: { navn: "Ører", punkter: [{ x: 160, y: 40 }, { x: 200, y: 40 }], etiket: { side: "hoejre", y: 40 } },
  hals: { navn: "Hals/tonsiller", punkter: [{ x: 180, y: 64 }], etiket: { side: "venstre", y: 64 } },
  lunger: { navn: "Lunger", punkter: [{ x: 164, y: 108 }, { x: 196, y: 108 }], etiket: { side: "hoejre", y: 108 } },
  hud: { navn: "Hud", punkter: [{ x: 223, y: 150 }], etiket: { side: "hoejre", y: 150 } },
  urinveje: { navn: "Urinveje", punkter: [{ x: 180, y: 182 }], etiket: { side: "venstre", y: 182 } }
};

/** Punkterne til kroppen. Kun infektioner med indholdsfil kan vælges; resten er nedtonet. */
export function infektionPunkter(harIndhold: (id: string) => boolean): KropPunkt[] {
  return Object.entries(PLACERING).map(([id, p]) => {
    const nr = INFEKTIONER.findIndex((r) => r.id === id);
    return { id, ...p, tast: nr === -1 ? undefined : String(nr + 1), uden: nr === -1 || !harIndhold(id) };
  });
}
