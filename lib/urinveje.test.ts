import { describe, expect, it } from "vitest";

import type { Svar } from "../indhold/typer";
import { urinveje } from "../indhold/urinveje";
import { flagStatus } from "./flag";
import { foreneligeDiagnoser, planForslag } from "./forslag";
import { bygNotat, synligeSvar } from "./notat";

// Urinveje: antibiotikaforslag efter patient, allergi og komplicerende forhold; Obs diagnoser.

const antibiotika = urinveje.behandling
  .filter((b) => b.id !== "beh-recidiv" && /pivmecillinam|trimethoprim|nitrofurantoin|ciprofloxacin|penicillin V/i.test(b.tekst))
  .map((b) => b.id);
const ab = (svar: Svar, diagnose: string) =>
  planForslag(urinveje, synligeSvar(urinveje, svar), [diagnose]).forslag.filter((id) => antibiotika.includes(id));

describe("urinveje: antibiotikaforslag", () => {
  const TABEL: { navn: string; diagnose: string; svar: Svar; forventet: string[] }[] = [
    { navn: "ukompliceret, intet besvaret", diagnose: "diff-cystitis", svar: {}, forventet: [] },
    { navn: "ukompliceret, kvinde uden allergi", diagnose: "diff-cystitis", svar: { patient: "kvinde", allergi: "nej" }, forventet: ["beh-pivm-3"] },
    { navn: "ukompliceret, kvinde med allergi: trimethoprim", diagnose: "diff-cystitis", svar: { patient: "kvinde", allergi: "ja" }, forventet: ["beh-allergi-3"] },
    { navn: "kompliceret, mand uden allergi", diagnose: "diff-cystitis-kompliceret", svar: { patient: "mand", allergi: "nej" }, forventet: ["beh-komp-pivm"] },
    { navn: "kompliceret, gravid uden allergi", diagnose: "diff-cystitis-kompliceret", svar: { patient: "gravid", allergi: "nej" }, forventet: ["beh-komp-pivm"] },
    { navn: "kompliceret, kvinde med recidiv", diagnose: "diff-cystitis-kompliceret", svar: { patient: "kvinde", komplicerende: ["recidiv"], allergi: "nej" }, forventet: ["beh-komp-pivm"] },
    { navn: "kompliceret, kvinde uden komplicerende: intet (er ukompliceret)", diagnose: "diff-cystitis-kompliceret", svar: { patient: "kvinde", komplicerende: ["ingen"], allergi: "nej" }, forventet: [] },
    { navn: "kompliceret, kun kateter: intet antibiotikum", diagnose: "diff-cystitis-kompliceret", svar: { patient: "kvinde", komplicerende: ["kateter"], allergi: "nej" }, forventet: [] },
    { navn: "kompliceret, mand med allergi: intet (dosis uenig)", diagnose: "diff-cystitis-kompliceret", svar: { patient: "mand", allergi: "ja" }, forventet: [] },
    { navn: "kompliceret, gravid med allergi: intet (kilder uenige)", diagnose: "diff-cystitis-kompliceret", svar: { patient: "gravid", allergi: "ja" }, forventet: [] },
    { navn: "barn ≥ 2 år uden allergi", diagnose: "diff-cystitis-kompliceret", svar: { patient: "barn", allergi: "nej" }, forventet: ["beh-barn"] },
    { navn: "barn ≥ 2 år med allergi", diagnose: "diff-cystitis-kompliceret", svar: { patient: "barn", allergi: "ja" }, forventet: ["beh-barn-allergi"] },
    { navn: "barn < 2 år: intet antibiotikum (akut børneafdeling)", diagnose: "diff-cystitis-kompliceret", svar: { patient: "barnU2", allergi: "nej" }, forventet: [] },
    { navn: "pyelonefritis, kvinde uden allergi", diagnose: "diff-pyelonefritis", svar: { patient: "kvinde", allergi: "nej" }, forventet: ["beh-pyelo-pivm"] },
    { navn: "pyelonefritis, mand med allergi: ciprofloxacin", diagnose: "diff-pyelonefritis", svar: { patient: "mand", allergi: "ja" }, forventet: ["beh-pyelo-cipro"] },
    { navn: "pyelonefritis, gravid: intet ambulant antibiotikum", diagnose: "diff-pyelonefritis", svar: { patient: "gravid", allergi: "ja" }, forventet: [] },
    { navn: "asymptomatisk bakteriuri: aldrig antibiotika", diagnose: "diff-asb", svar: { patient: "kvinde", allergi: "nej" }, forventet: [] }
  ];
  for (const { navn, diagnose, svar, forventet } of TABEL) {
    it(navn, () => {
      expect(ab(svar, diagnose)).toEqual(forventet);
    });
  }

  it("ingen antibiotikaforslag uden kilde", () => {
    for (const id of antibiotika) expect(urinveje.behandling.find((b) => b.id === id)?.kilder.length).toBeGreaterThan(0);
  });
});

describe("urinveje: henvisningsforslag", () => {
  const forslag = (svar: Svar, diagnose: string) => planForslag(urinveje, synligeSvar(urinveje, svar), [diagnose]).forslag;

  it("gravid med pyelonefritis og påvirket voksen foreslås indlagt", () => {
    expect(forslag({ patient: "gravid" }, "diff-pyelonefritis")).toContain("hen-indlaeggelse");
    expect(forslag({ patient: "kvinde", almen: "paavirket" }, "diff-pyelonefritis")).toContain("hen-indlaeggelse");
    expect(forslag({ patient: "kvinde", almen: "upaavirket" }, "diff-pyelonefritis")).not.toContain("hen-indlaeggelse");
  });

  it("barn under 2 år og febrilt barn foreslås akut til børneafdeling", () => {
    expect(forslag({ patient: "barnU2" }, "diff-cystitis-kompliceret")).toContain("hen-boern-akut");
    expect(forslag({ patient: "barn", feber: "ja" }, "diff-pyelonefritis")).toContain("hen-boern-akut");
    expect(forslag({ patient: "barn", feber: "nej" }, "diff-cystitis-kompliceret")).not.toContain("hen-boern-akut");
  });

  it("asymptomatisk bakteriuri: \"ingen antibiotika\" foreslås aldrig for gravide", () => {
    expect(forslag({ patient: "kvinde" }, "diff-asb")).toContain("beh-asb");
    expect(forslag({ patient: "gravid" }, "diff-asb")).not.toContain("beh-asb");
  });

  it("urinretention ved prostatitis foreslås indlagt", () => {
    expect(forslag({ patient: "mand", roedeflag: ["retention"] }, "diff-prostatitis")).toContain("hen-prostatitis");
  });

  it("D+R foreslås ved uentydig stix i ukompliceret cystitis, ikke ved begge positive", () => {
    expect(forslag({ patient: "kvinde", stix: "leuk" }, "diff-cystitis")).toContain("beh-stix");
    expect(forslag({ patient: "kvinde", stix: "begge" }, "diff-cystitis")).not.toContain("beh-stix");
  });
});

describe("urinveje: Obs diagnoser", () => {
  const matcher = (svar: Svar) =>
    urinveje.roedeFlag.filter((f) => flagStatus(f, synligeSvar(urinveje, svar)) === "matcher").map((f) => f.id).sort();

  it('"Ingen" under alarm fremhæver intet flag', () => {
    expect(matcher({ roedeflag: ["ingen"] })).toEqual([]);
  });

  it("synligt blod fremhæver pakkeforløb", () => {
    expect(matcher({ roedeflag: ["haematuri"] })).toEqual(["flag-haematuri"]);
  });

  it("barn under 2 år fremhæves altid", () => {
    expect(matcher({ patient: "barnU2" })).toEqual(["flag-barn-under-2"]);
  });

  it("prostatafeltet ses kun hos mænd, og øm prostata fremhæver prostatitis", () => {
    expect(matcher({ patient: "mand", prostata: "oem" })).toEqual(["flag-prostatitis"]);
    expect(matcher({ patient: "kvinde", prostata: "oem" })).toEqual([]);
  });
});

describe("urinveje: notat og forenelige diagnoser", () => {
  it("tomt input giver tomt notat", () => {
    expect(bygNotat(urinveje, {})).toBe("");
  });

  it("typisk ukompliceret cystitis", () => {
    const svar: Svar = { patient: "kvinde", komplicerende: ["ingen"], symptomer: ["svie", "trang"], stix: "begge" };
    expect(foreneligeDiagnoser(urinveje, svar).map((d) => d.id)).toContain("diff-cystitis");
    expect(foreneligeDiagnoser(urinveje, svar).map((d) => d.id)).not.toContain("diff-cystitis-kompliceret");
    const notat = bygNotat(urinveje, svar);
    expect(notat).toMatch(/^S: Ingen kendte komplicerende forhold\./m);
    expect(notat).toMatch(/^O: Urinstix: leukocytter og nitrit positive\.$/m);
  });

  it("feber og flankeømhed er forenelig med pyelonefritis", () => {
    const svar: Svar = { patient: "kvinde", feber: "ja", flanke: "ja" };
    expect(foreneligeDiagnoser(urinveje, svar).map((d) => d.id)).toContain("diff-pyelonefritis");
  });
});
