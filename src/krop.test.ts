import { describe, expect, it } from "vitest";

import { KROP_BREDDE, KROP_HOEJDE } from "./Krop";
import { mskPunkter } from "./krop-msk";
import { REGIONER, regionFraTast } from "./regioner";

describe("kropsoversigt (bevægeapparatet)", () => {
  const punkter = mskPunkter(() => true);

  it("har ét punkt pr. region, i samme rækkefølge som tasterne", () => {
    expect(punkter.map((p) => p.id)).toEqual(REGIONER.map((r) => r.id));
    for (const p of punkter) expect(regionFraTast(p.tast!)).toBe(p.id);
  });

  it("alle prikker og etiketter ligger inden for tegningen", () => {
    for (const p of punkter) {
      expect(p.punkter.length).toBeGreaterThan(0);
      for (const q of p.punkter) {
        expect(q.x).toBeGreaterThan(0);
        expect(q.x).toBeLessThan(KROP_BREDDE);
        expect(q.y).toBeGreaterThan(0);
        expect(q.y).toBeLessThan(KROP_HOEJDE);
      }
    }
  });

  it("etiketter i samme side står ikke oven i hinanden", () => {
    for (const side of ["venstre", "hoejre"] as const) {
      const ys = punkter.filter((p) => p.etiket.side === side).map((p) => p.etiket.y).sort((a, b) => a - b);
      ys.slice(1).forEach((y, i) => expect(y - ys[i]).toBeGreaterThanOrEqual(30));
    }
  });

  it("regioner uden indhold markeres nedtonet", () => {
    const uden = mskPunkter((id) => id !== "ankel");
    expect(uden.filter((p) => p.uden).map((p) => p.id)).toEqual(["ankel"]);
  });
});
