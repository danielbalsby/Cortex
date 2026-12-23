import { describe, expect, it } from "vitest";

import { skulder } from "../indhold/skulder";
import { alleFelter, bygNotat, saetSvar } from "./notat";
import { rangering } from "./rangering";
import { erVist, naboFelt, sammenfoldede, synligeFelter, udfyldNormale } from "./tastatur";

// Skulderens objektive fund: en kort kerne vises, de ekstra fund er foldet ind (tast F).
// Foldningen er ren visning: notat, flag og rangering bruger svarene uændret.

const objektivt = skulder.grupper.find((gruppe) => gruppe.id === "objektivt")!.felter;
const vist = (svar: Record<string, string>) =>
  objektivt.filter((felt) => erVist(felt, svar, false)).map((felt) => felt.id);

describe("ekstra fund i skulderen", () => {
  it("viser som standard kun kernen", () => {
    expect(vist({})).toEqual(["fejlstilling", "aktiv", "passiv", "smertebue", "hawkins", "kraft", "acled", "objektivt-tekst"]);
  });

  it("udfoldet viser alle synlige felter som før", () => {
    expect(objektivt.filter((felt) => erVist(felt, {}, true)).length).toBe(objektivt.filter((felt) => !felt.visHvis).length);
  });

  it("nedsat kraft i abduktion/udadrotation bringer cuff-testene frem lige efter kraft", () => {
    expect(vist({ kraft: "abd" })).toEqual([
      "fejlstilling", "aktiv", "passiv", "smertebue", "hawkins", "kraft", "jobe", "erlag", "droparm", "acled", "objektivt-tekst"
    ]);
    expect(vist({ kraft: "indad" })).toContain("bellypress");
    expect(vist({ kraft: "normal" })).not.toContain("erlag");
  });

  it("feber bringer rødme og varme frem; tidligere luksation bringer apprehension frem", () => {
    expect(vist({ feber: "ja" })).toEqual(expect.arrayContaining(["roedme", "varme"]));
    expect(vist({ luksationer: "flere" })).toContain("apprehension");
    expect(vist({ debut: "traume", traumetype: "luksation" })).toContain("apprehension");
  });

  it("et besvaret ekstra fund foldes aldrig væk", () => {
    expect(vist({ neer: "pos" })).toContain("neer");
    expect(sammenfoldede(objektivt, { neer: "pos" }).map((felt) => felt.id)).not.toContain("neer");
  });

  it("piletasterne springer foldede felter over, men ikke når de er foldet ud", () => {
    expect(naboFelt(skulder, {}, "hawkins", 1, false)).toBe("kraft");
    expect(naboFelt(skulder, {}, "hawkins", 1, true)).toBe("neer");
    // Står fokus i et felt, der lige er foldet væk, går det til nærmeste viste felt.
    expect(naboFelt(skulder, {}, "neer", -1, false)).toBe("hawkins");
    expect(naboFelt(skulder, {}, "neer", 1, false)).toBe("kraft");
  });

  it("N udfylder ikke felter, der er foldet væk", () => {
    expect(udfyldNormale(skulder, {}, false)).toEqual(udfyldNormale(skulder, {}, true)); // skulderen har ingen normalfund
    expect(synligeFelter(skulder, {}, false).length).toBeLessThan(synligeFelter(skulder, {}, true).length);
  });

  it("notat og rangering bruger et foldet svar uændret", () => {
    const svar = saetSvar(skulder, {}, "erlag", "pos");
    expect(bygNotat(skulder, svar, [])).toContain("ER lag sign positiv");
    expect(rangering(skulder, svar).map((r) => r.id)).toContain("diff-degenerativ-cuff");
  });

  it("ingen felter er fjernet fra skulderen", () => {
    expect(alleFelter(skulder).map((felt) => felt.id)).toEqual(
      expect.arrayContaining(["roedme", "varme", "neer", "jobe", "erlag", "droparm", "bellypress", "apprehension", "relocation"])
    );
  });
});
