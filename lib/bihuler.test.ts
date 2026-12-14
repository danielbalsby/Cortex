import { describe, expect, it } from "vitest";

import { bihuler } from "../indhold/bihuler";
import type { Svar } from "../indhold/typer";
import { flagStatus } from "./flag";
import { foreneligeDiagnoser, planForslag } from "./forslag";
import { bygNotat, synligeSvar } from "./notat";
import { scoreNotat, scoreTekst, taelScore } from "./score";

// Bihuler (akut rhinosinuitis): de fem kriterier for bakteriel infektion, antibiotikaforslag og flag.

const score = bihuler.score!;
const tekst = (svar: Svar) => scoreTekst(score, taelScore(score, synligeSvar(bihuler, svar)));
const intet: Svar = { symptomer: ["stoppet"], feber: "nej", crp: "under50" };

describe("bakterielle kriterier (bihuler)", () => {
  const TABEL: { navn: string; svar: Svar; forventet: string; komplet: boolean }[] = [
    { navn: "intet besvaret", svar: {}, forventet: "Bakterielle kriterier 0", komplet: false },
    { navn: "alle besvaret, ingen kriterier", svar: intet, forventet: "Bakterielle kriterier 0", komplet: true },
    {
      navn: "flåd, smerte og tofaset",
      svar: { ...intet, symptomer: ["misfarvet", "smerte", "tofaset"] },
      forventet: "Bakterielle kriterier 3",
      komplet: true
    },
    {
      navn: "feber præcis 38,0: kilderne giver forskellige tal",
      svar: { ...intet, feber: "38" },
      forventet: "Bakterielle kriterier 1 (DSAM ≥ 38,0 °C) / 0 (Region H/LH > 38,0 °C)",
      komplet: true
    },
    {
      navn: "alle fem",
      svar: { symptomer: ["misfarvet", "smerte", "tofaset"], feber: "over38", crp: "over50" },
      forventet: "Bakterielle kriterier 5",
      komplet: true
    },
    { navn: "CRP ikke målt giver intet point, men er vurderet", svar: { ...intet, crp: "ikke" }, forventet: "Bakterielle kriterier 0", komplet: true },
    { navn: "CRP mangler: ikke komplet", svar: { symptomer: ["stoppet"], feber: "nej" }, forventet: "Bakterielle kriterier 0", komplet: false }
  ];
  for (const { navn, svar, forventet, komplet } of TABEL) {
    it(navn, () => {
      expect(tekst(svar)).toBe(forventet);
      expect(scoreNotat(score, synligeSvar(bihuler, svar)) !== "").toBe(komplet);
    });
  }

  it("handlingstrin skifter ved 3 af 5", () => {
    const trin = (svar: Svar) => taelScore(score, svar)[0].trin;
    expect(trin(intet)).toMatch(/^0–2/);
    expect(trin({ ...intet, symptomer: ["misfarvet", "smerte"], crp: "over50" })).toMatch(/^3–5/);
  });

  it("står i O:, når alle fem er vurderet", () => {
    expect(bygNotat(bihuler, { ...intet, symptomer: ["tofaset"] })).toMatch(/^O: .*Bakterielle kriterier 1\.$/m);
  });
});

describe("bihuler: antibiotikaforslag", () => {
  const antibiotika = bihuler.behandling
    .filter((b) => /penicillin V|roxithromycin|clarithromycin|amoxicillin/i.test(b.notat))
    .map((b) => b.id);
  const ab = (svar: Svar) => planForslag(bihuler, svar, ["diff-bakteriel"]).forslag.filter((id) => antibiotika.includes(id));

  const TABEL: { navn: string; svar: Svar; forventet: string[] }[] = [
    { navn: "intet besvaret", svar: {}, forventet: [] },
    { navn: "voksen, første episode", svar: { patient: "voksen", allergi: "nej", episode: "foerste" }, forventet: ["beh-penicillin"] },
    { navn: "barn, første episode", svar: { patient: "barn", allergi: "nej", episode: "foerste" }, forventet: ["beh-penicillin-barn"] },
    { navn: "voksen med allergi", svar: { patient: "voksen", allergi: "ja", episode: "foerste" }, forventet: ["beh-allergi"] },
    { navn: "barn med allergi", svar: { patient: "barn", allergi: "ja", episode: "foerste" }, forventet: ["beh-allergi-barn"] },
    { navn: "voksen, behandlingssvigt", svar: { patient: "voksen", allergi: "nej", episode: "svigt" }, forventet: ["beh-svigt"] },
    { navn: "barn, behandlingssvigt", svar: { patient: "barn", allergi: "nej", episode: "svigt" }, forventet: ["beh-svigt-barn"] }
  ];
  for (const { navn, svar, forventet } of TABEL) {
    it(navn, () => {
      expect(ab(svar)).toEqual(forventet);
    });
  }

  it("færre felter: tofaset forløb er et symptomvalg, og der er intet separat fundfelt", () => {
    const felter = bihuler.grupper.flatMap((g) => g.felter).map((f) => f.id);
    expect(felter).toEqual(["patient", "varighed", "symptomer", "feber", "episode", "allergi", "roedeflag", "anamnese-tekst", "crp", "objektivt-tekst"]);
  });

  it("viral rhinosinuitis: aldrig antibiotika, men symptomatisk og sikkerhedsnet", () => {
    const { forslag } = planForslag(bihuler, { patient: "voksen", allergi: "nej", episode: "foerste" }, ["diff-viral"]);
    expect(forslag.filter((id) => antibiotika.includes(id))).toEqual([]);
    expect(forslag).toEqual(["beh-symptomatisk", "beh-sikkerhedsnet"]);
  });

  it("privatpraktiserende ØNH foreslås kun ved ≥ 4 episoder om året", () => {
    expect(planForslag(bihuler, { episode: "gentagne" }, ["diff-bakteriel"]).forslag).toContain("hen-privat-oenh");
    expect(planForslag(bihuler, { episode: "foerste", varighed: "over12" }, ["diff-kronisk"]).forslag).not.toContain("hen-privat-oenh");
  });
});

describe("bihuler: flag og forenelige diagnoser", () => {
  it("alarmsymptomer fremhæver det rigtige flag; flagene vises altid", () => {
    const status = (svar: Svar) =>
      Object.fromEntries(bihuler.roedeFlag.map((f) => [f.id, flagStatus(f, svar)]));
    expect(bihuler.roedeFlag).toHaveLength(3);
    expect(status({ roedeflag: ["syn"] })["flag-orbital"]).toBe("matcher");
    expect(status({ roedeflag: ["neuro"] })["flag-intrakraniel"]).toBe("matcher");
    expect(status({ roedeflag: ["ensidig"] })["flag-cancer"]).toBe("matcher");
    expect(Object.values(status({ roedeflag: ["ingen"] }))).not.toContain("matcher");
  });

  it("varighed peger på viral, postviral eller kronisk", () => {
    const ider = (svar: Svar) => foreneligeDiagnoser(bihuler, svar).map((d) => d.id);
    expect(ider({ varighed: "under10" })).toEqual(["diff-viral"]);
    expect(ider({ varighed: "mellem" })).toEqual(["diff-postviral"]);
    expect(ider({ varighed: "over12" })).toEqual(["diff-kronisk"]);
  });
});

describe("bihuler: akut bakteriel fremhæves ved mindst 3 af 5", () => {
  const bakteriel = (svar: Svar) => foreneligeDiagnoser(bihuler, svar).some((d) => d.id === "diff-bakteriel");
  it("to kriterier: ikke fremhævet; tre: fremhævet", () => {
    expect(bakteriel({ symptomer: ["misfarvet", "smerte"] })).toBe(false);
    expect(bakteriel({ symptomer: ["misfarvet", "smerte", "tofaset"] })).toBe(true);
    expect(bakteriel({ symptomer: ["misfarvet"], feber: "38", crp: "over50" })).toBe(true);
    expect(bakteriel({ feber: "over38", crp: "over50", symptomer: ["tofaset"] })).toBe(true);
  });
});
