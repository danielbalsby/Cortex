import { describe, expect, it } from "vitest";

import { INFEKTIONER, REGIONER, regionFraTast } from "./regioner";

describe("regioner", () => {
  it("har fem regioner i bevægeapparatet og unikke id'er på tværs af blokke", () => {
    expect(REGIONER).toHaveLength(5);
    const ider = [...REGIONER, ...INFEKTIONER].map((region) => region.id);
    expect(new Set(ider).size).toBe(ider.length);
  });

  it("vælger region med tasterne 1–5, hals med H, og ignorerer alt andet", () => {
    expect(regionFraTast("1")).toBe("skulder");
    expect(regionFraTast("4")).toBe("knae");
    expect(regionFraTast("5")).toBe("ankel");
    expect(regionFraTast("h")).toBe("hals");
    expect(regionFraTast("H")).toBe("hals");
    expect(regionFraTast("6")).toBeUndefined();
    expect(regionFraTast("0")).toBeUndefined();
    expect(regionFraTast("a")).toBeUndefined();
  });

  it("infektionernes taster kolliderer ikke med startskærmens øvrige taster (0, G)", () => {
    for (const item of INFEKTIONER) expect(["0", "G"]).not.toContain(item.tast);
  });
});
