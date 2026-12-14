import { describe, expect, it } from "vitest";

import { ALLE_REGIONER, BLOKKE, REGIONER, blokFor, blokFraTast, regionFraTast } from "./regioner";

describe("regioner og blokke", () => {
  it("har fem regioner i bevægeapparatet og unikke id'er på tværs af blokke", () => {
    expect(REGIONER).toHaveLength(5);
    const ider = ALLE_REGIONER.map((region) => region.id);
    expect(new Set(ider).size).toBe(ider.length);
  });

  it("vælger region med tal inden for den valgte blok og ignorerer alt andet", () => {
    expect(regionFraTast("1")).toBe("skulder");
    expect(regionFraTast("4", "msk")).toBe("knae");
    expect(regionFraTast("5", "msk")).toBe("ankel");
    expect(regionFraTast("6", "msk")).toBeUndefined();
    expect(regionFraTast("1", "infektion")).toBe("hals");
    expect(regionFraTast("2", "infektion")).toBe("lunger");
    expect(regionFraTast("3", "infektion")).toBe("urinveje");
    expect(regionFraTast("4", "infektion")).toBe("oere");
    expect(regionFraTast("5", "infektion")).toBe("bihuler");
    expect(regionFraTast("6", "infektion")).toBe("hud");
    expect(regionFraTast("9", "infektion")).toBeUndefined();
    expect(regionFraTast("0")).toBeUndefined();
    expect(regionFraTast("a")).toBeUndefined();
  });

  it("vælger blok med B og I, og hver region hører til præcis én blok", () => {
    expect(blokFraTast("b")).toBe("msk");
    expect(blokFraTast("I")).toBe("infektion");
    expect(blokFraTast("h")).toBeUndefined();
    expect(blokFor("knae")).toBe("msk");
    expect(blokFor("hals")).toBe("infektion");
    expect(blokFor("lunger")).toBe("infektion");
    expect(blokFor("urinveje")).toBe("infektion");
    expect(blokFor("oere")).toBe("infektion");
    expect(blokFor("bihuler")).toBe("infektion");
    expect(blokFor("hud")).toBe("infektion");
    expect(BLOKKE.reduce((n, b) => n + b.regioner.length, 0)).toBe(ALLE_REGIONER.length);
  });

  it("blokkenes taster kolliderer ikke med startskærmens øvrige taster (0, G)", () => {
    for (const blok of BLOKKE) expect(["0", "G"]).not.toContain(blok.tast);
  });
});
