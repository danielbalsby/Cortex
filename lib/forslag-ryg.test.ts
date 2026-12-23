import { describe, expect, it } from "vitest";

import { ryg } from "../indhold/ryg";
import type { Svar } from "../indhold/typer";
import { foreneligeDiagnoser, planForslag } from "./forslag";
import { bygNotat, saetSvar, synligeSvar } from "./notat";

// Tabeltest: "disse fund → disse diagnoser fremhæves" og "valgt diagnose + fund → disse planforslag".
// Ændres betingelserne i indhold/ryg.ts, fejler testen med scenariets navn.

type Trin = [string, string | string[]][];
const svar = (trin: Trin): Svar => synligeSvar(ryg, trin.reduce<Svar>((s, [felt, v]) => saetSvar(ryg, s, felt, v), {}));
const plan = (trin: Trin, diagnose: string) => planForslag(ryg, svar(trin), [diagnose]).forslag;

const UDEN_FLAG: Trin = [["cauda", "nej"], ["roedeflag", ["ingen"]]];
const AKUT: Trin = [["udbredning", "laend"], ["varighed", "dage"], ...UDEN_FLAG];
const ROD: Trin = [["udbredning", "underknae"], ["varighed", "uger"], ...UDEN_FLAG, ["lasegue", "hoejre"], ["kraft", "l5"]];

const DIAGNOSER: { navn: string; trin: Trin; diagnoser: string[] }[] = [
  { navn: "tomt input", trin: [], diagnoser: [] },
  { navn: "kun lænd, røde flag ikke vurderet: intet forslag endnu", trin: [["udbredning", "laend"]], diagnoser: [] },
  { navn: "kun lænd, ingen røde flag, ingen caudasymptomer", trin: AKUT, diagnoser: ["diff-uspecifik"] },
  { navn: "udstråling til lår, ingen røde flag", trin: [["udbredning", "laar"], ...UDEN_FLAG], diagnoser: ["diff-uspecifik"] },
  { navn: "udstråling under knæet, positiv Lasègue, ↓ L5", trin: ROD, diagnoser: ["diff-rod"] },
  { navn: "nedsat achillesrefleks alene", trin: [["reflekser", "achilles"]], diagnoser: ["diff-rod"] },
  { navn: "caudasymptomer", trin: [["udbredning", "laend"], ["cauda", "ja"]], diagnoser: ["diff-cauda"] },
  { navn: "gangbesvær, der lindres ved foroverbøjning", trin: [["claudicatio", "ja"]], diagnoser: ["diff-stenose"] },
  { navn: "osteoporose", trin: [["roedeflag", ["osteoporose"]]], diagnoser: ["diff-sammenfald"] },
  { navn: "morgenstivhed over en time", trin: [["roedeflag", ["morgenstivhed"]]], diagnoser: ["diff-spa"] },
  { navn: "tidligere kræft, kun lænd: ikke uspecifik", trin: [["udbredning", "laend"], ["cauda", "nej"], ["roedeflag", ["kraeft"]]], diagnoser: ["diff-malignitet"] },
  { navn: "feber", trin: [["roedeflag", ["feber"]]], diagnoser: ["diff-infektion"] },
  { navn: "normale fund alene", trin: [["almen", "upaavirket"], ["lasegue", "neg"], ["kraft", "normal"], ["reflekser", "normale"]], diagnoser: [] }
];

describe.each(DIAGNOSER)("lænderyg, forenelige diagnoser: $navn", ({ trin, diagnoser }) => {
  it("fremhæver præcis de forventede diagnoser", () => {
    expect(foreneligeDiagnoser(ryg, svar(trin)).map((d) => d.id).sort()).toEqual([...diagnoser].sort());
  });
});

const PLANER: { navn: string; trin: Trin; diagnose: string; forslag: string[] }[] = [
  { navn: "akut uspecifik", trin: AKUT, diagnose: "diff-uspecifik", forslag: ["beh-raad", "beh-medicin", "beh-billed"] },
  { navn: "uspecifik over 12 uger: træning, ikke medicin", trin: [...AKUT, ["varighed", "over12"]], diagnose: "diff-uspecifik", forslag: ["beh-traening"] },
  { navn: "uspecifik over 12 uger med sygemelding", trin: [...AKUT, ["varighed", "over12"], ["guleflag", ["arbejde"]]], diagnose: "diff-uspecifik", forslag: ["beh-traening", "beh-langvarig"] },
  { navn: "rodaffektion under 6 uger", trin: ROD, diagnose: "diff-rod", forslag: ["beh-raad", "beh-medicin", "beh-traening", "beh-billed"] },
  { navn: "rodaffektion 6–12 uger: 'ikke indikation for billeddiagnostik' foreslås ikke", trin: [...ROD, ["varighed", "6til12"]], diagnose: "diff-rod", forslag: ["beh-raad", "beh-medicin", "beh-traening"] },
  { navn: "rodaffektion, røde flag ikke vurderet: intet om billeddiagnostik", trin: [["udbredning", "underknae"], ["varighed", "uger"]], diagnose: "diff-rod", forslag: ["beh-raad", "beh-medicin", "beh-traening"] },
  { navn: "rodaffektion med betydende parese: kun akut indlæggelse", trin: [...ROD, ["kraft", "betydende"]], diagnose: "diff-rod", forslag: ["hen-cauda"] },
  { navn: "cauda equina", trin: [["cauda", "ja"]], diagnose: "diff-cauda", forslag: ["hen-cauda"] },
  { navn: "spinalstenose", trin: [["claudicatio", "ja"]], diagnose: "diff-stenose", forslag: ["beh-traening"] },
  { navn: "sammenfald ved osteoporose", trin: [["roedeflag", ["osteoporose"]]], diagnose: "diff-sammenfald", forslag: ["hen-roentgen"] },
  { navn: "spondylartrit: blodprøver; henvisning kræver alder og vurderes", trin: [["roedeflag", ["morgenstivhed"]], ["varighed", "over12"]], diagnose: "diff-spa", forslag: ["beh-blodprover"] },
  { navn: "malignitet", trin: [["roedeflag", ["kraeft"]]], diagnose: "diff-malignitet", forslag: ["beh-blodprover", "hen-malignitet"] },
  { navn: "malignitet med betydende parese: akut, ikke pakkeforløb", trin: [["roedeflag", ["kraeft"]], ["kraft", "betydende"]], diagnose: "diff-malignitet", forslag: ["hen-cauda"] },
  { navn: "infektion", trin: [["roedeflag", ["feber"]]], diagnose: "diff-infektion", forslag: ["hen-infektion"] }
];

describe.each(PLANER)("lænderyg, forslag til plan: $navn", ({ trin, diagnose, forslag }) => {
  it("foreslår præcis de forventede punkter", () => {
    expect(plan(trin, diagnose)).toEqual(forslag);
  });
});

describe("lænderyg: henvisninger med tids- og alderskriterier foreslås aldrig automatisk", () => {
  it("vises med kriterier ved den valgte diagnose", () => {
    expect(planForslag(ryg, svar([...ROD, ["varighed", "over12"]]), ["diff-rod"]).vurder).toEqual(["hen-fys", "hen-cauda", "hen-mr", "hen-rod-kirurgi"]);
    expect(planForslag(ryg, svar([["roedeflag", ["morgenstivhed"]]]), ["diff-spa"]).vurder).toEqual(["hen-spa"]);
  });
});

describe("lænderyg: notatet får V og P, når lægen tager forslagene med", () => {
  it("akut uspecifik", () => {
    const s = svar(AKUT);
    const notat = bygNotat(ryg, s, ["diff-uspecifik", ...planForslag(ryg, s, ["diff-uspecifik"]).forslag]);
    expect(notat).toContain("V: Foreneligt med uspecifikke lænderygsmerter.");
    expect(notat).toContain("P: Informeret om den gode prognose.");
    expect(bygNotat(ryg, s)).not.toContain("V:");
  });
});
