import { describe, expect, it } from "vitest";

import { oere } from "../indhold/oere";
import type { Svar } from "../indhold/typer";
import { flagStatus } from "./flag";
import { foreneligeDiagnoser, planForslag } from "./forslag";
import { bygNotat, synligeSvar } from "./notat";
import { vaelgMedTal } from "./tastatur";

// Ører: antibiotikaforslag efter alder, side, varighed, almentilstand, allergi og episode;
// Obs diagnoser; forenelige diagnoser; "Ingen" i flervalg.

const antibiotika = oere.behandling
  .filter((b) => /penicillin|clarithromycin|roxithromycin|amoxicillin|ciprofloxacin/i.test(b.tekst))
  .map((b) => b.id);
const ab = (svar: Svar) =>
  planForslag(oere, synligeSvar(oere, svar), ["diff-aom"]).forslag.filter((id) => antibiotika.includes(id) || id === "beh-afvent");

const ukompliceret: Svar = {
  side: "hoejre",
  varighed: "kort",
  oereflaad: "nej",
  roedeflag: ["ingen"],
  risiko: ["ingen"],
  tidligere: "foerste",
  allergi: "nej"
};

describe("ører: antibiotikaforslag ved AOM", () => {
  it("barn ≥ 2 år uden kriterier: afvent, intet antibiotikum", () => {
    expect(ab({ ...ukompliceret, patient: "barn" })).toEqual(["beh-afvent"]);
  });

  it("6 mdr–2 år: ensidig afventes, dobbeltsidig får penicillin", () => {
    expect(ab({ ...ukompliceret, patient: "smaa" })).toEqual(["beh-afvent"]);
    expect(ab({ ...ukompliceret, patient: "smaa", side: "begge" })).toEqual(["beh-aom-barn"]);
  });

  it("under 6 mdr: altid antibiotika, aldrig afvent", () => {
    expect(ab({ ...ukompliceret, patient: "spaed" })).toEqual(["beh-aom-barn"]);
  });

  it("forløb > 3 dage eller påvirket almentilstand giver antibiotika", () => {
    expect(ab({ ...ukompliceret, patient: "barn", varighed: "lang" })).toEqual(["beh-aom-barn"]);
    expect(ab({ ...ukompliceret, patient: "barn", roedeflag: ["paavirket"] })).toEqual(["beh-aom-barn"]);
  });

  it("øreflåd alene hos upåvirket barn: kilderne er uenige, så hverken afvent eller antibiotika foreslås", () => {
    expect(ab({ ...ukompliceret, patient: "barn", oereflaad: "ja" })).toEqual([]);
  });

  it("penicillinallergi giver clarithromycin til børn og roxithromycin til voksne", () => {
    expect(ab({ ...ukompliceret, patient: "smaa", side: "begge", allergi: "ja" })).toEqual(["beh-aom-allergi-barn"]);
    expect(ab({ ...ukompliceret, patient: "voksen", allergi: "ja" })).toEqual(["beh-aom-allergi-voksen"]);
  });

  it("voksen får voksendosis, barn aldrig voksendosis", () => {
    expect(ab({ ...ukompliceret, patient: "voksen" })).toEqual(["beh-aom-voksen"]);
    for (const patient of ["spaed", "smaa", "barn"])
      for (const side of ["hoejre", "begge"])
        for (const varighed of ["kort", "lang"])
          expect(ab({ ...ukompliceret, patient, side, varighed })).not.toContain("beh-aom-voksen");
  });

  it("svigt eller recidiv giver amoxicillin/clavulansyre i alderssvarende dosis", () => {
    expect(ab({ ...ukompliceret, patient: "barn", tidligere: "svigt" })).toEqual(["beh-svigt-barn"]);
    expect(ab({ ...ukompliceret, patient: "voksen", tidligere: "gentagne" })).toEqual(["beh-svigt-voksen"]);
  });

  it("ubesvaret alder eller allergi: intet antibiotikaforslag", () => {
    expect(ab({ ...ukompliceret, allergi: undefined as unknown as string, patient: "spaed" })).toEqual([]);
    expect(ab({ ...ukompliceret })).toEqual([]);
  });

  it("dræn med øreflåd > 3 dage hos upåvirket barn: øredråber", () => {
    const svar: Svar = { ...ukompliceret, patient: "barn", risiko: ["draen"], oereflaad: "ja", varighed: "lang" };
    expect(ab(svar)).toContain("beh-draen");
  });
});

describe("ører: henvisning og kontrol", () => {
  it("gentagne AOM foreslår privatpraktiserende ØNH; kontrol efter 8 uger kun for børn", () => {
    const barn = planForslag(oere, { ...ukompliceret, patient: "barn", tidligere: "gentagne" }, ["diff-aom"]).forslag;
    expect(barn).toContain("hen-oenh-aom");
    expect(barn).toContain("beh-kontrol-8-uger");
    expect(planForslag(oere, { ...ukompliceret, patient: "voksen" }, ["diff-aom"]).forslag).not.toContain("beh-kontrol-8-uger");
  });

  it("voksen med ensidig SOM foreslår ØNH", () => {
    expect(planForslag(oere, { patient: "voksen", side: "venstre" }, ["diff-som"]).forslag).toContain("hen-oenh-som");
    expect(planForslag(oere, { patient: "voksen", side: "begge" }, ["diff-som"]).forslag).not.toContain("hen-oenh-som");
  });

  it("hævelse bag øret foreslår akut henvisning", () => {
    expect(planForslag(oere, { palpation: ["mastoid"] }, ["diff-aom"]).forslag).toContain("hen-mastoiditis");
  });
});

describe("ører: Obs diagnoser", () => {
  const matcher = (svar: Svar) =>
    oere.roedeFlag.filter((f) => flagStatus(f, synligeSvar(oere, svar)) === "matcher").map((f) => f.id).sort();

  it('"Ingen" under alarm fremhæver intet flag', () => {
    expect(matcher({ roedeflag: ["ingen"] })).toEqual([]);
  });

  it("hævelse bag øret fremhæver mastoiditis; natlige smerter fremhæver NOE", () => {
    expect(matcher({ palpation: ["mastoid"] })).toEqual(["flag-mastoiditis"]);
    expect(matcher({ roedeflag: ["natsmerter"] })).toEqual(["flag-noe"]);
  });

  it("voksen med ensidig mat trommehinde fremhæver tumor; barn gør ikke", () => {
    expect(matcher({ patient: "voksen", side: "hoejre", trommehinde: ["mat"] })).toEqual(["flag-tumor"]);
    expect(matcher({ patient: "barn", side: "hoejre", trommehinde: ["mat"] })).toEqual([]);
  });
});

describe("ører: forenelige diagnoser og notat", () => {
  const ider = (svar: Svar) => foreneligeDiagnoser(oere, svar).map((d) => d.id);

  it("fremhvælvet trommehinde er forenelig med AOM; rød alene med normal tympanometri med myringitis", () => {
    expect(ider({ trommehinde: ["fremhvaelvet"] })).toEqual(["diff-aom"]);
    expect(ider({ trommehinde: ["roed"], tympanometri: "a" })).toEqual(["diff-myringitis"]);
    expect(ider({ trommehinde: ["roed"] })).toEqual([]);
  });

  it("tragusømhed er forenelig med ekstern otit; normal otoskopi med refererede smerter", () => {
    expect(ider({ palpation: ["tragus"] })).toEqual(["diff-ekstern"]);
    expect(ider({ trommehinde: ["upaafaldende"], oeregang: ["upaafaldende"] })).toEqual(["diff-refereret"]);
  });

  it("ørevoks er forenelig med ørevoksprop og foreslår opblødning og skylning", () => {
    expect(ider({ oeregang: ["voks"] })).toEqual(["diff-oerevoks"]);
    expect(planForslag(oere, {}, ["diff-oerevoks"]).forslag).toEqual(["beh-oerevoks"]);
  });

  it("tomt input giver tomt notat; alder skrives ikke i notatet", () => {
    expect(bygNotat(oere, {})).toBe("");
    expect(bygNotat(oere, { patient: "barn" })).toBe("");
  });

  it('"Upåfaldende" fravælger de andre fund i trommehinde-feltet', () => {
    expect(vaelgMedTal(oere, { trommehinde: ["roed", "fremhvaelvet"] }, "trommehinde", 1).svar.trommehinde).toEqual(["upaafaldende"]);
  });
});
