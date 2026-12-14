import { describe, expect, it } from "vitest";

import { KROP_BREDDE, KROP_HOEJDE } from "./Krop";
import { infektionPunkter } from "./krop-infektion";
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

describe("kropsoversigt (infektion)", () => {
  const punkter = infektionPunkter(() => true);

  it("kun regioner med tast kan vælges, og tasten åbner samme region", () => {
    for (const p of punkter.filter((item) => !item.uden)) expect(regionFraTast(p.tast!, "infektion")).toBe(p.id);
    expect(punkter.find((p) => p.id === "hals")?.uden).toBe(false);
    expect(punkter.find((p) => p.id === "lunger")?.uden).toBe(false);
    expect(punkter.find((p) => p.id === "lunger")?.tast).toBe("2");
    expect(punkter.find((p) => p.id === "urinveje")?.uden).toBe(false);
    expect(punkter.find((p) => p.id === "urinveje")?.tast).toBe("3");
    expect(punkter.find((p) => p.id === "oere")?.uden).toBe(false);
    expect(punkter.find((p) => p.id === "oere")?.tast).toBe("4");
    expect(punkter.find((p) => p.id === "bihuler")?.uden).toBe(false);
    expect(punkter.find((p) => p.id === "bihuler")?.tast).toBe("5");
    expect(punkter.find((p) => p.id === "hud")?.uden).toBe(false);
    expect(punkter.find((p) => p.id === "hud")?.tast).toBe("6");
  });

  it("alle prikker ligger inden for tegningen, og etiketter står ikke oven i hinanden", () => {
    for (const q of punkter.flatMap((p) => p.punkter)) {
      expect(q.x).toBeGreaterThan(0);
      expect(q.x).toBeLessThan(KROP_BREDDE);
      expect(q.y).toBeGreaterThan(0);
      expect(q.y).toBeLessThan(KROP_HOEJDE);
    }
    for (const side of ["venstre", "hoejre"] as const) {
      const ys = punkter.filter((p) => p.etiket.side === side).map((p) => p.etiket.y).sort((a, b) => a - b);
      ys.slice(1).forEach((y, i) => expect(y - ys[i]).toBeGreaterThanOrEqual(30));
    }
  });
});
