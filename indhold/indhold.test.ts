import { describe, expect, it } from "vitest";

import { eksempel } from "./eksempel";
import { INDHOLD } from "./index";
import type { Betingelse, Kildebelagt, Region } from "./typer";

// Kontrollerer, at indholdsfilerne hænger sammen. Fejler denne test efter en
// rettelse i en indholdsfil, fortæller fejlteksten hvilket id der er galt.

const regioner = [...Object.values(INDHOLD), eksempel].filter((region): region is Region => Boolean(region));
// Låser hvilke fund N-genvejen må sætte pr. region. Kun fund, der normalt afgøres ved
// inspektion/palpation, og som ikke indgår i en flagbetingelse eller beslutningsregel.
// Ændring kræver bevidst rettelse her OG klinisk vurdering (se docs/ux-review/rapport.md).
const N_FUND: Record<string, string[]> = {
  knae: ["ledlinje"],
  skulder: [],
  albue: ["epikondyl"],
  ryg: [],
  ankel: ["haevelse", "ledbaand"],
  hals: [],
  lunger: [],
  urinveje: [],
  oere: [],
  bihuler: [],
  hud: [],
};
// Røde flag-felter, som et standardforløb (tast S) aldrig må forudfylde. En region med standardforløb skal stå her.
const ALDRIG_FORUDFYLDT: Record<string, string[]> = {
  ryg: ["cauda", "roedeflag", "rektal"]
};
const DATO = /^\d{4}-\d{2}-\d{2}$/;

function unikke(ider: string[], hvad: string) {
  const dubletter = ider.filter((id, index) => ider.indexOf(id) !== index);
  expect(dubletter, `dubletter i ${hvad}`).toEqual([]);
}

describe.each(regioner)("indhold: $navn", (region) => {
  const felter = region.grupper.flatMap((gruppe) => gruppe.felter);
  const feltIder = felter.map((felt) => felt.id);

  function tjekBetingelser(betingelser: Betingelse[] | undefined, hvor: string) {
    for (const betingelse of betingelser ?? []) {
      const felt = felter.find((item) => item.id === betingelse.felt);
      expect(felt, `${hvor}: ukendt felt "${betingelse.felt}"`).toBeDefined();
      expect(
        felt?.valg?.some((valg) => valg.id === betingelse.er),
        `${hvor}: feltet "${betingelse.felt}" har ikke valget "${betingelse.er}"`
      ).toBe(true);
    }
  }

  it("har unikke felt-id'er og unikke valg i hvert felt", () => {
    unikke(feltIder, "felt-id'er");
    for (const felt of felter) unikke((felt.valg ?? []).map((valg) => valg.id), `valg i "${felt.id}"`);
  });

  it("har valg med notattekst i alle valgfelter og højst ét normalfund", () => {
    for (const felt of felter) {
      if (felt.type === "tekst") continue;
      expect(felt.valg?.length, `"${felt.id}" mangler valg`).toBeGreaterThan(0);
      for (const valg of felt.valg ?? []) {
        expect(valg.notat.trim(), `"${felt.id}/${valg.id}" mangler notattekst`).not.toBe("");
      }
      const normale = (felt.valg ?? []).filter((valg) => valg.normal);
      expect(normale.length, `"${felt.id}" har flere normalfund`).toBeLessThanOrEqual(1);
    }
  });

  it("N-genvejen sætter kun de fund, der er låst for regionen", () => {
    const nFund = felter.filter((felt) => (felt.valg ?? []).some((valg) => valg.normal)).map((felt) => felt.id);
    if (region.id in N_FUND) expect(nFund.sort()).toEqual([...N_FUND[region.id]].sort());
    else expect(nFund, "ny region uden låst N-liste").toEqual([]);
  });

  it("har et standardforløb uden røde flag-felter og uden fund, der fremhæver et rødt flag", () => {
    if (!region.standardforloeb) return;
    const aldrig = ALDRIG_FORUDFYLDT[region.id];
    expect(aldrig, "region med standardforløb uden låst liste over røde flag-felter").toBeDefined();
    for (const id of aldrig) expect(feltIder, `ukendt felt "${id}"`).toContain(id);
    const fremhaever = new Set(region.roedeFlag.flatMap((flag) => (flag.fremhaevHvis ?? []).flat().map((b) => `${b.felt}=${b.er}`)));
    for (const [id, vaerdi] of Object.entries(region.standardforloeb.fund)) {
      const felt = felter.find((item) => item.id === id);
      expect(felt, `standardforløb: ukendt felt "${id}"`).toBeDefined();
      expect(aldrig, `"${id}" er et rødt flag-felt og må ikke forudfyldes`).not.toContain(id);
      expect(felt?.kunTilFlag || felt?.visHvis || felt?.ekstra, `"${id}" vises ikke altid i notatet`).toBeFalsy();
      expect(felt?.type, `"${id}" har forkert type`).toBe(Array.isArray(vaerdi) ? "flere" : "enkelt");
      for (const valg of [vaerdi].flat()) {
        expect(felt?.valg?.map((v) => v.id), `"${id}"`).toContain(valg);
        expect(fremhaever.has(`${id}=${valg}`), `"${id}=${valg}" fremhæver et rødt flag`).toBe(false);
      }
    }
  });

  it("har visHvis-betingelser, der peger på eksisterende felter og valg", () => {
    for (const felt of felter) tjekBetingelser(felt.visHvis, `visHvis i "${felt.id}"`);
  });

  it("har fremHvis kun på ekstra fund, og betingelserne peger på eksisterende felter og valg", () => {
    for (const felt of felter.filter((item) => item.fremHvis)) {
      expect(felt.ekstra, `"${felt.id}" har fremHvis uden at være ekstra`).toBe(true);
      for (const gruppe of felt.fremHvis ?? []) tjekBetingelser(gruppe, `fremHvis i "${felt.id}"`);
    }
    // Tekstfelter (Supplerende) foldes aldrig væk.
    for (const felt of felter.filter((item) => item.ekstra)) expect(felt.type, `"${felt.id}"`).not.toBe("tekst");
  });

  it("har en notatskabelon, hvor hvert felt indgår præcis én gang (undtagen felter kun til flag)", () => {
    const iNotat = region.notat.flatMap((afsnit) => afsnit.felter);
    unikke(iNotat, "notatskabelonen");
    const skalINotat = felter.filter((felt) => !felt.kunTilFlag).map((felt) => felt.id);
    expect([...iNotat].sort()).toEqual([...skalINotat].sort());
    for (const felt of felter.filter((item) => item.kunTilFlag)) {
      const flag = region.roedeFlag.some((item) => (item.fremhaevHvis ?? []).flat().some((b) => b.felt === felt.id));
      const forslag = [...region.behandling, ...region.henvisning].some((item) =>
        (item.foreslaaHvis ?? []).flat().some((b) => b.felt === felt.id)
      );
      expect(flag || forslag, `"${felt.id}" er kun til flag/forslag, men bruges hverken af et flag eller et forslag`).toBe(true);
    }
  });

  it("har kilder med årstal, adresse og tjekdato", () => {
    unikke(region.kilder.map((kilde) => kilde.id), "kilde-id'er");
    for (const kilde of region.kilder) {
      expect(kilde.url, `kilde "${kilde.id}"`).toMatch(/^https:\/\//);
      expect(kilde.sidstTjekket, `kilde "${kilde.id}"`).toMatch(DATO);
      expect(kilde.aar, `kilde "${kilde.id}"`).toBeGreaterThan(1990);
    }
  });

  it("har kliniske punkter med gyldige kilder og korrekt status", () => {
    const kildeIder = region.kilder.map((kilde) => kilde.id);
    const punkter: (Kildebelagt & { id: string })[] = [
      ...region.roedeFlag,
      ...region.differentialdiagnoser,
      ...region.behandling,
      ...region.henvisning
    ];
    unikke(punkter.map((punkt) => punkt.id), "kliniske punkter");

    for (const punkt of punkter) {
      for (const id of [...punkt.kilder, ...(punkt.konflikt?.kilder ?? [])]) {
        expect(kildeIder, `"${punkt.id}" henviser til ukendt kilde "${id}"`).toContain(id);
      }
      if (punkt.status === "GODKENDT") {
        expect(punkt.kilder.length, `"${punkt.id}" er GODKENDT uden kilde`).toBeGreaterThan(0);
        expect(punkt.godkendtDato ?? "", `"${punkt.id}" er GODKENDT uden dato`).toMatch(DATO);
      } else {
        expect(punkt.godkendtDato, `"${punkt.id}" er UDKAST, men har godkendtDato`).toBeUndefined();
      }
    }

    for (const punkt of [...region.differentialdiagnoser, ...region.behandling, ...region.henvisning]) {
      expect(punkt.notat.trim(), `"${punkt.id}" mangler notattekst`).not.toBe("");
    }
    for (const flag of region.roedeFlag) {
      for (const gruppe of flag.fremhaevHvis ?? []) tjekBetingelser(gruppe, `fremhaevHvis i "${flag.id}"`);
    }
    // Et valg i et felt med røde flag skal kunne fremhæve mindst ét rødt flag.
    const fremhaevende = new Set(
      region.roedeFlag.flatMap((flag) => (flag.fremhaevHvis ?? []).flat().map((b) => `${b.felt}=${b.er}`))
    );
    // Undtagelse: et "Ingen"-valg (alene) registrerer kun lægens svar og må aldrig indgå i et flags betingelse.
    for (const felt of felter.filter((item) => item.id === "roedeflag")) {
      for (const valg of felt.valg ?? []) {
        const tekst = `${felt.id}=${valg.id}`;
        if (valg.alene) expect(fremhaevende.has(tekst), `"${valg.label}" må ikke indgå i et rødt flag`).toBe(false);
        else expect(fremhaevende.has(tekst), `"${valg.label}" fremhæver intet rødt flag`).toBe(true);
      }
    }
    // "alene" giver kun mening i flervalgsfelter.
    for (const felt of felter) {
      if ((felt.valg ?? []).some((valg) => valg.alene)) expect(felt.type, `"${felt.label}": alene kræver flervalg`).toBe("flere");
    }
    // Fast rækkefølge: "Nej" (eller "Ingen") står altid før "Ja" – samme tast betyder det samme i alle felter.
    for (const felt of felter) {
      const labels = (felt.valg ?? []).map((valg) => valg.label);
      const ja = labels.indexOf("Ja");
      const nej = labels.findIndex((label) => label === "Nej" || label === "Ingen");
      if (ja !== -1 && nej !== -1) expect(nej, `"${felt.label}": Nej skal stå før Ja`).toBeLessThan(ja);
    }
    const diffIder = region.differentialdiagnoser.map((diff) => diff.id);
    for (const behandling of region.behandling) {
      for (const id of behandling.gaelderFor ?? []) {
        expect(diffIder, `"${behandling.id}" gælder for ukendt diagnose "${id}"`).toContain(id);
      }
    }
    // Forslag: betingelser skal pege på eksisterende felter og valg; forslag skal pege på eksisterende diagnoser.
    for (const diff of region.differentialdiagnoser) {
      for (const gruppe of diff.foreneligHvis ?? []) tjekBetingelser(gruppe, `foreneligHvis i "${diff.id}"`);
      // Rangering: en LR er kildens tal. Ingen LR uden kilde, og fundet skal kunne registreres.
      for (const [i, fund] of (diff.fund ?? []).entries()) {
        const hvor = `fund ${i + 1} i "${diff.id}"`;
        expect(fund.hvis.length, `${hvor} har ingen betingelse`).toBeGreaterThan(0);
        tjekBetingelser(fund.hvis, hvor);
        expect(fund.lr > 0 && fund.lr !== 1, `${hvor}: LR skal være > 0 og ≠ 1`).toBe(true);
        expect(fund.kilder.length, `${hvor} har LR uden kilde`).toBeGreaterThan(0);
        for (const id of fund.kilder) expect(kildeIder, `${hvor} henviser til ukendt kilde "${id}"`).toContain(id);
      }
    }
    for (const behandling of region.behandling) {
      for (const id of behandling.forslagVed ?? []) {
        expect(behandling.gaelderFor ?? [], `"${behandling.id}" foreslås ved "${id}", men gælder ikke for den`).toContain(id);
      }
      for (const gruppe of behandling.foreslaaHvis ?? []) tjekBetingelser(gruppe, `foreslaaHvis i "${behandling.id}"`);
      for (const gruppe of behandling.medmindre ?? []) tjekBetingelser(gruppe, `medmindre i "${behandling.id}"`);
    }
    for (const henvisning of region.henvisning) {
      for (const id of [...(henvisning.gaelderFor ?? []), ...(henvisning.forslagVed ?? [])]) {
        expect(diffIder, `"${henvisning.id}" henviser til ukendt diagnose "${id}"`).toContain(id);
      }
      for (const gruppe of henvisning.foreslaaHvis ?? []) tjekBetingelser(gruppe, `foreslaaHvis i "${henvisning.id}"`);
      for (const gruppe of henvisning.medmindre ?? []) tjekBetingelser(gruppe, `medmindre i "${henvisning.id}"`);
      if (henvisning.forslagVed?.length)
        expect(henvisning.foreslaaHvis?.length ?? 0, `"${henvisning.id}" har forslagVed uden foreslaaHvis`).toBeGreaterThan(0);
    }
  });
});

describe("kilder på tværs af regioner", () => {
  it("har samme oplysninger, når samme kilde-id bruges i flere regioner", () => {
    const set = new Map<string, string>();
    for (const region of regioner) {
      for (const kilde of region.kilder) {
        const tekst = JSON.stringify(kilde);
        const tidligere = set.get(kilde.id);
        if (tidligere) expect(tekst, `kilden "${kilde.id}" er forskellig i ${region.navn} – flyt den til faelles.ts`).toBe(tidligere);
        else set.set(kilde.id, tekst);
      }
    }
  });
});

// Fysioterapi er den hyppigste MSK-henvisning og står derfor først i alle regioner (lægens ønske 2026-11-24).
const MSK = ["skulder", "albue", "ryg", "knae", "ankel"];
describe.each(MSK.map((id) => INDHOLD[id]).filter((region): region is Region => Boolean(region)))("fysioterapi: $navn", (region) => {
  it("har fysioterapi som første henvisning med kilde", () => {
    const foerste = region.henvisning[0];
    expect(foerste?.id).toBe("hen-fys");
    expect(foerste?.til.startsWith("Fysioterapi")).toBe(true);
    expect(foerste?.kilder.length).toBeGreaterThan(0);
  });
});
