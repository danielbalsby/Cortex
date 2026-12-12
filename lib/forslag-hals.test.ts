import { describe, expect, it } from "vitest";

import { hals } from "../indhold/hals";
import type { Svar } from "../indhold/typer";
import { planForslag } from "./forslag";

// Tabeltest for antibiotikaforslag ved streptokoktonsillitis: alder, allergi og episode afgør,
// hvilket punkt der foreslås. Ubesvarede felter giver intet antibiotikaforslag (patientsikkerhed:
// fx ingen voksendosis til et barn og ingen penicillin ved ukendt allergistatus).

const GAS = ["diff-gas"];
const antibiotika = ["beh-penicillin", "beh-penicillin-barn", "beh-allergi", "beh-allergi-barn", "beh-recidiv", "beh-gentagne"];
const ab = (svar: Svar) => planForslag(hals, svar, GAS).forslag.filter((id) => antibiotika.includes(id));

const TABEL: { navn: string; svar: Svar; forventet: string[] }[] = [
  { navn: "intet besvaret", svar: {}, forventet: [] },
  { navn: "voksen, ingen allergi, første episode", svar: { alder: "voksen", allergi: "nej", tidligere: "foerste" }, forventet: ["beh-penicillin"] },
  { navn: "barn, ingen allergi, første episode", svar: { alder: "barn", allergi: "nej", tidligere: "foerste" }, forventet: ["beh-penicillin-barn"] },
  { navn: "voksen med allergi", svar: { alder: "voksen", allergi: "ja", tidligere: "foerste" }, forventet: ["beh-allergi"] },
  { navn: "barn med allergi", svar: { alder: "barn", allergi: "ja" }, forventet: ["beh-allergi-barn"] },
  { navn: "allergi ubesvaret: intet antibiotikaforslag", svar: { alder: "voksen", tidligere: "foerste" }, forventet: [] },
  { navn: "alder ubesvaret: ingen dosis foreslås", svar: { allergi: "nej", tidligere: "foerste" }, forventet: [] },
  { navn: "første recidiv uden allergi", svar: { alder: "voksen", allergi: "nej", tidligere: "recidiv" }, forventet: ["beh-recidiv"] },
  { navn: "gentagne recidiver: intet automatisk forslag (kilderne er uenige)", svar: { alder: "voksen", allergi: "nej", tidligere: "gentagne" }, forventet: [] }
];

describe("hals: antibiotikaforslag ved streptokoktonsillitis", () => {
  for (const { navn, svar, forventet } of TABEL) {
    it(navn, () => {
      expect(ab(svar)).toEqual(forventet);
    });
  }

  it("sikkerhedsnet foreslås altid ved valgt diagnose", () => {
    expect(planForslag(hals, {}, GAS).forslag).toContain("beh-sikkerhedsnet");
  });
});
