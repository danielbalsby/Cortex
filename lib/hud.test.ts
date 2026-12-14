import { describe, expect, it } from "vitest";

import { hud } from "../indhold/hud";
import type { Svar } from "../indhold/typer";
import { flagStatus } from "./flag";
import { planForslag } from "./forslag";
import { bygNotat, synligeSvar } from "./notat";
import { vaelgMedTal } from "./tastatur";

// Hud (bløddelsinfektioner): antibiotikaforslag efter patient, allergi og episode; røde flag; flervalg.

const ANTIBIOTIKA = /penicillin|dicloxacillin|flucloxacillin|roxithromycin|clarithromycin|doxycyclin|azithromycin|moxifloxacin|valaciclovir/i;
const antibiotika = hud.behandling.filter((b) => ANTIBIOTIKA.test(b.notat)).map((b) => b.id);
const ab = (svar: Svar, diagnose: string) =>
  planForslag(hud, synligeSvar(hud, svar), [diagnose]).forslag.filter((id) => antibiotika.includes(id));

describe("hud: antibiotikaforslag", () => {
  const TABEL: { navn: string; diagnose: string; svar: Svar; forventet: string[] }[] = [
    { navn: "erysipelas, intet besvaret", diagnose: "diff-erysipelas", svar: {}, forventet: [] },
    { navn: "erysipelas, voksen", diagnose: "diff-erysipelas", svar: { patient: "voksen", allergi: "nej" }, forventet: ["beh-erys-penicillin"] },
    {
      navn: "erysipelas, voksen med diabetes: + dicloxacillin",
      diagnose: "diff-erysipelas",
      svar: { patient: "voksen", allergi: "nej", baggrund: ["diabetes"] },
      forventet: ["beh-erys-penicillin", "beh-erys-diclox"]
    },
    { navn: "erysipelas, barn < 20 kg", diagnose: "diff-erysipelas", svar: { patient: "barn", allergi: "nej" }, forventet: ["beh-erys-penicillin-barn"] },
    { navn: "erysipelas, voksen med allergi", diagnose: "diff-erysipelas", svar: { patient: "voksen", allergi: "ja" }, forventet: ["beh-erys-allergi"] },
    { navn: "erysipelas, barn med allergi", diagnose: "diff-erysipelas", svar: { patient: "barn20", allergi: "ja" }, forventet: ["beh-erys-allergi-barn"] },
    { navn: "cellulitis, voksen", diagnose: "diff-cellulitis", svar: { patient: "voksen", allergi: "nej" }, forventet: ["beh-cellulitis"] },
    { navn: "cellulitis, barn: intet automatisk forslag (ingen børnedosis i kilderne)", diagnose: "diff-cellulitis", svar: { patient: "barn", allergi: "nej" }, forventet: [] },
    { navn: "impetigo, få læsioner: ingen antibiotika", diagnose: "diff-impetigo", svar: { patient: "barn", allergi: "nej", hudfund: ["skorper"] }, forventet: [] },
    { navn: "impetigo, udbredt, barn ≥ 20 kg", diagnose: "diff-impetigo", svar: { patient: "barn20", allergi: "nej", hudfund: ["udbredt"] }, forventet: ["beh-impetigo-diclox-barn"] },
    { navn: "impetigo, udbredt, barn < 20 kg", diagnose: "diff-impetigo", svar: { patient: "barn", allergi: "nej", hudfund: ["udbredt"] }, forventet: ["beh-impetigo-fluclox-barn"] },
    { navn: "impetigo, udbredt, voksen med allergi", diagnose: "diff-impetigo", svar: { patient: "voksen", allergi: "ja", hudfund: ["udbredt"] }, forventet: ["beh-impetigo-allergi"] },
    { navn: "absces: aldrig antibiotika", diagnose: "diff-absces", svar: { patient: "voksen", allergi: "nej", feber: "ja" }, forventet: [] },
    { navn: "inficeret sår, voksen", diagnose: "diff-saar", svar: { patient: "voksen", allergi: "nej" }, forventet: ["beh-saar"] },
    { navn: "paronychion: sæbebade, intet automatisk antibiotikum", diagnose: "diff-paronychion", svar: { patient: "voksen", allergi: "nej" }, forventet: [] },
    { navn: "erythema migrans, voksen", diagnose: "diff-em", svar: { patient: "voksen", allergi: "nej" }, forventet: ["beh-em"] },
    { navn: "erythema migrans, barn", diagnose: "diff-em", svar: { patient: "barn", allergi: "nej" }, forventet: ["beh-em-barn"] },
    { navn: "erythema migrans, voksen med allergi", diagnose: "diff-em", svar: { patient: "voksen", allergi: "ja" }, forventet: ["beh-em-allergi"] }
  ];
  for (const { navn, diagnose, svar, forventet } of TABEL) {
    it(navn, () => {
      expect(ab(svar, diagnose)).toEqual(forventet);
    });
  }
});

describe("hud: bidsår", () => {
  const voksen: Svar = { patient: "voksen", allergi: "nej", udloeser: ["bid"], bidinfektion: "nej" };
  const TABEL: { navn: string; svar: Svar; forventet: string[] }[] = [
    { navn: "overfladisk hundebid på armen: ingen profylakse", svar: { ...voksen, bid: ["dyr"] }, forventet: [] },
    { navn: "hundebid på hånden: profylakse", svar: { ...voksen, bid: ["dyr", "haand"] }, forventet: ["beh-bid-profylakse"] },
    { navn: "dybt bid hos immunsvækket: profylakse", svar: { ...voksen, bid: ["dyr"], baggrund: ["immun"] }, forventet: ["beh-bid-profylakse"] },
    {
      navn: "diabetes alene: intet forslag (kun Lægehåndbogen nævner diabetes)",
      svar: { ...voksen, bid: ["dyr"], baggrund: ["diabetes"] },
      forventet: []
    },
    { navn: "menneskebid på hånden: + dicloxacillin", svar: { ...voksen, bid: ["menneske", "haand"] }, forventet: ["beh-bid-profylakse", "beh-bid-menneske"] },
    { navn: "inficeret dyrebid: behandling, ikke profylakse", svar: { ...voksen, bid: ["dyr", "haand"], bidinfektion: "ja" }, forventet: ["beh-bid-infektion"] },
    { navn: "inficeret bid med allergi: moxifloxacin", svar: { ...voksen, allergi: "ja", bid: ["dyr"], bidinfektion: "ja" }, forventet: ["beh-bid-allergi"] },
    { navn: "profylakse ved allergi: intet forslag (kilderne er uenige)", svar: { ...voksen, allergi: "ja", bid: ["dyr", "haand"] }, forventet: [] },
    { navn: "barn bidt i hånden: børnedosis", svar: { ...voksen, patient: "barn", bid: ["dyr", "haand"] }, forventet: ["beh-bid-profylakse-barn"] }
  ];
  for (const { navn, svar, forventet } of TABEL) {
    it(navn, () => {
      expect(ab(svar, "diff-bid")).toEqual(forventet);
    });
  }

  it("bid-felterne vises kun, når udløser er bid", () => {
    expect(synligeSvar(hud, { bid: ["dyr"], bidinfektion: "ja" })).toEqual({});
    expect(bygNotat(hud, { udloeser: ["bid"], bid: ["dyr", "haand"] })).toBe("S: Bid. Dyrebid. Bid på hånden.");
  });

  it("bid i led eller ansigt foreslår skadestue", () => {
    expect(planForslag(hud, { ...voksen, bid: ["dyr", "led"] }, ["diff-bid"]).forslag).toContain("hen-bid-hospital");
    expect(planForslag(hud, { ...voksen, bid: ["dyr"], lokalisation: "ansigt" }, ["diff-bid"]).forslag).toContain("hen-bid-hospital");
  });
});

describe("hud: herpes zoster", () => {
  const zoster = (svar: Svar) => ab(svar, "diff-zoster");
  it("foreslås til voksne over 50 år inden for 72 timer", () => {
    expect(zoster({ patient: "voksen", alder: "50plus", varighed: "under72" })).toEqual(["beh-zoster"]);
  });
  it("foreslås ikke efter 72 timer eller til yngre uden anden indikation", () => {
    expect(zoster({ patient: "voksen", alder: "50plus", varighed: "dage" })).toEqual([]);
    expect(zoster({ patient: "voksen", alder: "under50", varighed: "under72" })).toEqual([]);
  });
  it("foreslås til yngre ved immunsvækkelse eller næsespids, og næsespids foreslår øjenlæge", () => {
    expect(zoster({ patient: "voksen", alder: "under50", varighed: "under72", baggrund: ["immun"] })).toEqual(["beh-zoster"]);
    const svar: Svar = { patient: "voksen", alder: "under50", varighed: "under72", roedeflag: ["naesespids"] };
    expect(zoster(svar)).toEqual(["beh-zoster"]);
    expect(planForslag(hud, svar, ["diff-zoster"]).forslag).toContain("hen-oejenlaege");
  });
  it("facialisparese alene foreslår ikke øre-næse-halslæge; sammen med dermatom-vesikler gør den", () => {
    expect(planForslag(hud, { roedeflag: ["neuro"] }, ["diff-zoster"]).forslag).not.toContain("hen-oenh");
    expect(planForslag(hud, { roedeflag: ["neuro"], hudfund: ["dermatom"] }, ["diff-zoster"]).forslag).toContain("hen-oenh");
  });
  it("alder skjules for børn, så et barn aldrig får voksendosis", () => {
    expect(zoster({ patient: "barn", alder: "50plus", varighed: "under72" })).toEqual([]);
  });
});

describe("hud: røde flag og indlæggelse", () => {
  const flag = (id: string, svar: Svar) => flagStatus(hud.roedeFlag.find((f) => f.id === id)!, synligeSvar(hud, svar));

  it("nekrotiserende bløddelsinfektion fremhæves af hvert af tegnene", () => {
    for (const tegn of ["smerter", "hurtig", "nekrose", "krepitation"]) expect(flag("flag-nsti", { roedeflag: [tegn] })).toBe("matcher");
  });

  it("'Ingen' fremhæver intet flag, og alle flag vises stadig", () => {
    const svar: Svar = { roedeflag: ["ingen"] };
    expect(hud.roedeFlag.filter((f) => flag(f.id, svar) === "matcher")).toEqual([]);
    expect(hud.roedeFlag.length).toBeGreaterThan(0);
  });

  it("'Ingen' i alarm udelukker de andre valg", () => {
    expect(vaelgMedTal(hud, { roedeflag: ["smerter"] }, "roedeflag", 1).svar.roedeflag).toEqual(["ingen"]);
  });

  it("ansigt eller påvirket almentilstand foreslår akut indlæggelse ved erysipelas", () => {
    expect(planForslag(hud, { lokalisation: "ansigt" }, ["diff-erysipelas"]).forslag).toContain("hen-indlaeggelse");
    expect(planForslag(hud, { almen: "paavirket" }, ["diff-cellulitis"]).forslag).toContain("hen-indlaeggelse");
    expect(planForslag(hud, { almen: "upaavirket", lokalisation: "ben" }, ["diff-erysipelas"]).forslag).not.toContain("hen-indlaeggelse");
  });

  it("tomt input giver tomt notat", () => {
    expect(bygNotat(hud, {})).toBe("");
  });
});
