import { describe, expect, it } from "vitest";

import { lunger } from "../indhold/lunger";
import type { Svar } from "../indhold/typer";
import { flagStatus } from "./flag";
import { planForslag } from "./forslag";
import { bygNotat, synligeSvar } from "./notat";
import { scoreNotat, scoreTekst, taelScore } from "./score";
import { vaelgMedTal } from "./tastatur";

// Lunger (nedre luftvejsinfektion): CRB-65, antibiotikaforslag og "Ingen"/"Normal" i flervalg.

const score = lunger.score!;
const crb = (svar: Svar) => scoreTekst(score, taelScore(score, synligeSvar(lunger, svar)));
const voksen: Svar = { patient: "voksen", alder: "40til64", roedeflag: ["ingen"], rf: "under30", bt: "normalt" };

describe("CRB-65 (lunger)", () => {
  const TABEL: { navn: string; svar: Svar; forventet: string; komplet: boolean }[] = [
    { navn: "intet besvaret", svar: {}, forventet: "CRB-65 0", komplet: false },
    { navn: "voksen uden fund", svar: voksen, forventet: "CRB-65 0", komplet: true },
    { navn: "≥ 65 og konfus", svar: { ...voksen, alder: "65plus", roedeflag: ["konfusion"] }, forventet: "CRB-65 2", komplet: true },
    { navn: "RF præcis 30: kilderne giver forskellige tal", svar: { ...voksen, rf: "lig30" }, forventet: "CRB-65 0 (DSAM/Region H RF > 30) / 1 (LH RF ≥ 30)", komplet: true },
    { navn: "RF over 30 og lavt BT", svar: { ...voksen, rf: "over30", bt: "lavt" }, forventet: "CRB-65 2", komplet: true },
    { navn: "alle fire", svar: { ...voksen, alder: "65plus", roedeflag: ["konfusion", "cyanose"], rf: "over30", bt: "lavt" }, forventet: "CRB-65 4", komplet: true }
  ];
  for (const { navn, svar, forventet, komplet } of TABEL) {
    it(navn, () => {
      expect(crb(svar)).toBe(forventet);
      expect(scoreNotat(score, synligeSvar(lunger, svar)) !== "").toBe(komplet);
    });
  }

  it("tælles aldrig færdig for et barn: frekvens, blodtryk og alder er skjult", () => {
    const barn: Svar = { ...voksen, patient: "barn" };
    expect(scoreNotat(score, synligeSvar(lunger, barn))).toBe("");
    expect(bygNotat(lunger, barn)).not.toMatch(/CRB-65/);
  });

  it("står i O:, når scoren er komplet", () => {
    expect(bygNotat(lunger, { ...voksen, alder: "65plus" })).toMatch(/^O: .*CRB-65 1\.$/m);
  });

  it("handlingstrin følger kildernes grænser", () => {
    const trin = (svar: Svar) => taelScore(score, synligeSvar(lunger, svar))[0].trin;
    expect(trin(voksen)).toMatch(/^0–1/);
    expect(trin({ ...voksen, alder: "65plus", bt: "lavt" })).toMatch(/^2:/);
    expect(trin({ ...voksen, alder: "65plus", bt: "lavt", rf: "over30" })).toMatch(/^3–4/);
  });
});

describe("lunger: antibiotikaforslag", () => {
  const antibiotika = lunger.behandling.filter((b) => /penicillin|roxithromycin|clarithromycin|amoxicillin|doxycyclin/i.test(b.tekst)).map((b) => b.id);
  const ab = (svar: Svar, diagnose: string) => planForslag(lunger, synligeSvar(lunger, svar), [diagnose]).forslag.filter((id) => antibiotika.includes(id));

  const TABEL: { navn: string; diagnose: string; svar: Svar; forventet: string[] }[] = [
    { navn: "pneumoni, intet besvaret", diagnose: "diff-pneumoni", svar: {}, forventet: [] },
    { navn: "pneumoni, voksen uden allergi", diagnose: "diff-pneumoni", svar: { patient: "voksen", allergi: "nej" }, forventet: ["beh-penicillin"] },
    { navn: "pneumoni, barn uden allergi", diagnose: "diff-pneumoni", svar: { patient: "barn", allergi: "nej" }, forventet: ["beh-penicillin-barn"] },
    { navn: "pneumoni, voksen med allergi", diagnose: "diff-pneumoni", svar: { patient: "voksen", allergi: "ja" }, forventet: ["beh-allergi"] },
    { navn: "pneumoni, barn med allergi", diagnose: "diff-pneumoni", svar: { patient: "barn", allergi: "ja" }, forventet: ["beh-allergi-barn"] },
    { navn: "pneumoni, under 3 mdr: intet antibiotikum (akut pædiatri)", diagnose: "diff-pneumoni", svar: { patient: "spaed", allergi: "nej" }, forventet: [] },
    { navn: "bronkitis: aldrig antibiotika", diagnose: "diff-bronkitis", svar: { patient: "voksen", allergi: "nej", symptomer: ["hoste", "purulent"] }, forventet: [] },
    { navn: "KOL, alle tre kriterier", diagnose: "diff-kol", svar: { allergi: "nej", symptomer: ["dyspnoe", "ekspektorat", "purulent"] }, forventet: ["beh-kol-amoxicillin"] },
    { navn: "KOL, alle tre og allergi", diagnose: "diff-kol", svar: { allergi: "ja", symptomer: ["dyspnoe", "ekspektorat", "purulent"] }, forventet: ["beh-kol-doxycyclin"] },
    { navn: "KOL, to af tre: intet forslag (kilderne er uenige)", diagnose: "diff-kol", svar: { allergi: "nej", symptomer: ["dyspnoe", "purulent"] }, forventet: [] }
  ];
  for (const { navn, diagnose, svar, forventet } of TABEL) {
    it(navn, () => {
      expect(ab(svar, diagnose)).toEqual(forventet);
    });
  }

  it("kighoste: PCR/makrolid foreslås; spædbarn henvises akut", () => {
    expect(planForslag(lunger, { patient: "voksen" }, ["diff-kighoste"]).forslag).toEqual(["beh-kighoste"]);
    expect(planForslag(lunger, { patient: "spaed" }, ["diff-kighoste"]).forslag).toContain("hen-paediatri");
  });

  it("privatpraktiserende lungelæge foreslås kun for voksne ikke-rygere med hoste > 4 uger", () => {
    const svar: Svar = { patient: "voksen", varighed: "over4", baggrund: ["ingen"] };
    expect(planForslag(lunger, svar, ["diff-bronkitis"]).forslag).toContain("hen-privat-lunge");
    expect(planForslag(lunger, synligeSvar(lunger, { ...svar, patient: "barn" }), ["diff-bronkitis"]).forslag).not.toContain("hen-privat-lunge");
    expect(planForslag(lunger, { ...svar, baggrund: ["ryger"] }, ["diff-bronkitis"]).forslag).not.toContain("hen-privat-lunge");
  });

  it("rygere over 40 år får forslag om kontrol efter 6 uger", () => {
    const svar: Svar = { patient: "voksen", alder: "65plus", baggrund: ["ryger"] };
    expect(planForslag(lunger, svar, ["diff-pneumoni"]).forslag).toContain("beh-kontrol-6-uger");
    expect(planForslag(lunger, { ...svar, alder: "under40" }, ["diff-pneumoni"]).forslag).not.toContain("beh-kontrol-6-uger");
  });
});

describe("lunger: Obs diagnoser", () => {
  const matcher = (svar: Svar) =>
    lunger.roedeFlag.filter((f) => flagStatus(f, synligeSvar(lunger, svar)) === "matcher").map((f) => f.id).sort();

  it('"Ingen" under alarm fremhæver intet flag', () => {
    expect(matcher({ roedeflag: ["ingen"] })).toEqual([]);
  });

  it("hæmoptyse fremhæver lungekræft og lungeemboli", () => {
    expect(matcher({ roedeflag: ["haemoptyse"] })).toEqual(["flag-lungekraeft", "flag-lungeemboli"].sort());
  });

  it("ryger over 40 med hoste > 4 uger fremhæver lungekræft, under 40 gør ikke", () => {
    const svar: Svar = { patient: "voksen", alder: "40til64", baggrund: ["ryger"], varighed: "over4" };
    expect(matcher(svar)).toEqual(["flag-lungekraeft"]);
    expect(matcher({ ...svar, alder: "under40" })).toEqual([]);
  });

  it("pleurasmerter med dyspnø fremhæver lungeemboli; pleurasmerter alene gør ikke", () => {
    expect(matcher({ symptomer: ["pleura", "dyspnoe"] })).toEqual(["flag-lungeemboli"]);
    expect(matcher({ symptomer: ["pleura"] })).toEqual([]);
  });

  it("spædbarn under 3 mdr fremhæver børnenes faretegn", () => {
    expect(matcher({ patient: "spaed" })).toEqual(["flag-boern"]);
  });
});

describe("lunger: flervalg med Ingen/Normal", () => {
  it('"Ingen" fravælger de andre, og et andet valg fravælger "Ingen"', () => {
    const efterKol = vaelgMedTal(lunger, { baggrund: ["ingen"] }, "baggrund", 2);
    expect(efterKol.svar.baggrund).toEqual(["kol"]);
    expect(vaelgMedTal(lunger, { baggrund: ["kol", "ryger"] }, "baggrund", 1).svar.baggrund).toEqual(["ingen"]);
    expect(vaelgMedTal(lunger, { stetoskopi: ["normal"] }, "stetoskopi", 2).svar.stetoskopi).toEqual(["krepitation"]);
  });
});
