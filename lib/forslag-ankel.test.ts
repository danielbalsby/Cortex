import { describe, expect, it } from "vitest";

import { ankel } from "../indhold/ankel";
import type { Svar } from "../indhold/typer";
import { foreneligeDiagnoser, planForslag } from "./forslag";
import { bygNotat, saetSvar, synligeSvar } from "./notat";

// Tabeltest: "disse fund → disse diagnoser fremhæves" og "valgt diagnose + fund → disse planforslag".
// Ændres betingelserne i indhold/ankel.ts, fejler testen med scenariets navn.

type Trin = [string, string | string[]][];
const svar = (trin: Trin): Svar => synligeSvar(ankel, trin.reduce<Svar>((s, [felt, v]) => saetSvar(ankel, s, felt, v), {}));
const plan = (trin: Trin, diagnose: string) => planForslag(ankel, svar(trin), [diagnose]);

const VRID: Trin = [["mekanisme", "inversion"], ["varighed", "dage"], ["skridt-straks", "ja"], ["skridt-nu", "ja"], ["knogleoemhed", ["ingen"]], ["ledbaand", "oem"]];
const OTTAWA: Trin = [...VRID, ["knogleoemhed", ["lat-malleol"]]];

const DIAGNOSER: { navn: string; trin: Trin; diagnoser: string[] }[] = [
  { navn: "tomt input", trin: [], diagnoser: [] },
  { navn: "indadvrid, Ottawa ikke vurderet: intet forslag endnu", trin: [["mekanisme", "inversion"], ["ledbaand", "oem"]], diagnoser: [] },
  { navn: "indadvrid, ømme ledbånd, Ottawa negativ", trin: VRID, diagnoser: ["diff-distorsion"] },
  { navn: "kunne ikke gå straks, men går nu, ingen knogleømhed", trin: [...VRID, ["skridt-straks", "nej"]], diagnoser: ["diff-distorsion"] },
  { navn: "indadvrid med knogleømhed: fraktur, ikke distorsion", trin: OTTAWA, diagnoser: ["diff-fraktur"] },
  { navn: "kan hverken gå straks eller nu", trin: [...VRID, ["skridt-straks", "nej"], ["skridt-nu", "nej"]], diagnoser: ["diff-fraktur"] },
  { navn: "fald på hælen", trin: [["mekanisme", "hael"]], diagnoser: ["diff-fraktur"] },
  { navn: "fejlstilling", trin: [["inspektion", ["fejlstilling"]]], diagnoser: ["diff-fraktur"] },
  { navn: "udadrotation", trin: [["mekanisme", "udadrotation"]], diagnoser: ["diff-syndesmose"] },
  { navn: "udadrotation med medial hævelse", trin: [["mekanisme", "udadrotation"], ["haevelse", "medial"]], diagnoser: ["diff-syndesmose", "diff-medial"] },
  { navn: "indadvrid med positiv squeeze: begge", trin: [...VRID, ["syndesmose", "oem"]], diagnoser: ["diff-distorsion", "diff-syndesmose"] },
  { navn: "smæld i læggen", trin: [["mekanisme", "smaeld"]], diagnoser: ["diff-akilles"] },
  { navn: "overbelastning", trin: [["mekanisme", "overbelastning"]], diagnoser: ["diff-stressfraktur"] },
  { navn: "øm eller fortykket akillessene", trin: [["akilles", "oem"]], diagnoser: ["diff-akillestendinopati"] },
  { navn: "overbelastning og øm akillessene: begge", trin: [["mekanisme", "overbelastning"], ["akilles", "oem"]], diagnoser: ["diff-akillestendinopati", "diff-stressfraktur"] },
  { navn: "smæld og øm akillessene: ruptur foreslås stadig", trin: [["mekanisme", "smaeld"], ["akilles", "oem"]], diagnoser: ["diff-akilles", "diff-akillestendinopati"] },
  { navn: "gener i måneder efter indadvrid", trin: [["mekanisme", "inversion"], ["varighed", "maaneder"]], diagnoser: ["diff-brusk"] },
  { navn: "gentagne giv-way-episoder", trin: [["tidligere", "giveway"]], diagnoser: ["diff-instabilitet"] },
  { navn: "rødme", trin: [["inspektion", ["roedme"]]], diagnoser: ["diff-artrit", "diff-ikke-artikulaer"] },
  { navn: "feber alene", trin: [["feber", "ja"]], diagnoser: ["diff-artrit"] },
  {
    navn: "normale fund alene",
    trin: [["skridt-nu", "ja"], ["inspektion", ["ingen"]], ["haevelse", "ingen"], ["knogleoemhed", ["ingen"]], ["ledbaand", "uoem"], ["syndesmose", "uoem"], ["akilles", "normal"]],
    diagnoser: []
  }
];

describe.each(DIAGNOSER)("ankel, forenelige diagnoser: $navn", ({ trin, diagnoser }) => {
  it("fremhæver præcis de forventede diagnoser", () => {
    expect(foreneligeDiagnoser(ankel, svar(trin)).map((d) => d.id).sort()).toEqual([...diagnoser].sort());
  });
});

describe("ankel: alvorlige diagnoser foreslås altid, når det tilhørende røde flag fremhæves", () => {
  it.each([
    ["flag-fraktur", "diff-fraktur"],
    ["flag-akilles", "diff-akilles"],
    ["flag-syndesmose", "diff-syndesmose"],
    ["flag-artrit", "diff-artrit"],
    ["flag-stressfraktur", "diff-stressfraktur"]
  ])("%s → %s", (flagId, diffId) => {
    const flag = ankel.roedeFlag.find((f) => f.id === flagId)!;
    const diff = ankel.differentialdiagnoser.find((d) => d.id === diffId)!;
    for (const gruppe of flag.fremhaevHvis!) expect(diff.foreneligHvis).toContainEqual(gruppe);
  });

  it("flag-straks → akut vurdering straks", () => {
    const flag = ankel.roedeFlag.find((f) => f.id === "flag-straks")!;
    expect(ankel.henvisning.find((h) => h.id === "hen-straks")!.foreslaaHvis).toEqual(flag.fremhaevHvis);
  });
});

const PLANER: { navn: string; trin: Trin; diagnose: string; forslag: string[] }[] = [
  { navn: "akut distorsion", trin: VRID, diagnose: "diff-distorsion", forslag: ["beh-initial", "beh-distorsion"] },
  { navn: "akut distorsion med nedsat følesans: ikke kulde", trin: [...VRID, ["disposition", ["foelesans"]]], diagnose: "diff-distorsion", forslag: ["beh-distorsion"] },
  { navn: "distorsion efter uger: øvelser", trin: [...VRID, ["varighed", "uger"]], diagnose: "diff-distorsion", forslag: ["beh-proprioceptiv"] },
  { navn: "distorsion valgt trods positiv Ottawa: kun samme dag", trin: OTTAWA, diagnose: "diff-distorsion", forslag: ["hen-samme-dag"] },
  { navn: "distorsion med påvirket kredsløb: kun straks", trin: [...OTTAWA, ["neurovaskulaer", "paavirket"]], diagnose: "diff-distorsion", forslag: ["hen-straks"] },
  { navn: "fraktur", trin: OTTAWA, diagnose: "diff-fraktur", forslag: ["beh-fraktur-mistanke", "hen-samme-dag"] },
  { navn: "fraktur med fejlstilling", trin: [...OTTAWA, ["inspektion", ["fejlstilling"]]], diagnose: "diff-fraktur", forslag: ["beh-fraktur-mistanke", "hen-straks"] },
  { navn: "syndesmose, går: ingen akut henvisning", trin: [...VRID, ["syndesmose", "oem"]], diagnose: "diff-syndesmose", forslag: ["beh-initial"] },
  { navn: "syndesmose, kan ikke gå nu", trin: [...VRID, ["syndesmose", "oem"], ["skridt-nu", "nej"]], diagnose: "diff-syndesmose", forslag: ["beh-fraktur-mistanke", "hen-samme-dag"] },
  { navn: "Maisonneuve (øm proksimal fibula)", trin: [["mekanisme", "udadrotation"], ["fibula", "oem"]], diagnose: "diff-syndesmose", forslag: ["beh-fraktur-mistanke", "hen-samme-dag"] },
  { navn: "medial skade efter eversion", trin: [["mekanisme", "udadrotation"], ["haevelse", "medial"]], diagnose: "diff-medial", forslag: ["hen-samme-dag"] },
  { navn: "akillesseneruptur", trin: [["mekanisme", "smaeld"], ["akilles", "positiv"]], diagnose: "diff-akilles", forslag: ["beh-akilles-skinne", "hen-samme-dag"] },
  { navn: "akillestendinopati", trin: [["mekanisme", "overbelastning"], ["akilles", "oem"]], diagnose: "diff-akillestendinopati", forslag: ["beh-akillestendinopati"] },
  { navn: "akillestendinopati valgt trods smæld: kun samme dag, ikke træning", trin: [["mekanisme", "smaeld"], ["akilles", "oem"]], diagnose: "diff-akillestendinopati", forslag: ["hen-samme-dag"] },
  { navn: "stressfraktur", trin: [["mekanisme", "overbelastning"]], diagnose: "diff-stressfraktur", forslag: ["beh-overbelastning", "hen-roentgen"] },
  { navn: "bruskskade", trin: [["mekanisme", "inversion"], ["varighed", "maaneder"]], diagnose: "diff-brusk", forslag: ["beh-brusk", "hen-roentgen"] },
  { navn: "kronisk instabilitet", trin: [["tidligere", "giveway"]], diagnose: "diff-instabilitet", forslag: ["hen-fys"] },
  { navn: "artrit med feber", trin: [["feber", "ja"]], diagnose: "diff-artrit", forslag: ["hen-septisk"] },
  { navn: "varm, rød og udtalt hævet", trin: [["inspektion", ["roedme", "varme"]], ["haevelse", "udtalt"]], diagnose: "diff-artrit", forslag: ["hen-septisk"] },
  { navn: "kun rødme: indlæggelse vises med kriterier", trin: [["inspektion", ["roedme"]]], diagnose: "diff-artrit", forslag: [] }
];

describe.each(PLANER)("ankel, forslag til plan: $navn", ({ trin, diagnose, forslag }) => {
  it("foreslår præcis de forventede punkter", () => {
    expect(plan(trin, diagnose).forslag).toEqual(forslag);
  });
});

describe("ankel: kriterier, som felterne ikke kan afgøre, foreslås aldrig automatisk", () => {
  it("vises med kriterier ved den valgte diagnose", () => {
    expect(plan([["inspektion", ["roedme"]]], "diff-artrit").vurder).toEqual(["hen-septisk", "hen-reumatolog"]);
    expect(plan([["tidligere", "giveway"]], "diff-instabilitet").vurder).toEqual(["hen-instabilitet"]);
    expect(plan([["akilles", "oem"]], "diff-akillestendinopati").vurder).toEqual(["hen-fys", "hen-samme-dag", "hen-tendinopati"]);
    expect(plan([["mekanisme", "overbelastning"]], "diff-stressfraktur").vurder).toEqual(["hen-hurtig"]);
  });
});

describe("ankel: notatet får V og P, når lægen tager forslagene med", () => {
  it("akut distorsion", () => {
    const s = svar(VRID);
    const notat = bygNotat(ankel, s, ["diff-distorsion", ...planForslag(ankel, s, ["diff-distorsion"]).forslag]);
    expect(notat).toContain("V: Foreneligt med lateral ankeldistorsion.");
    expect(notat).toContain(
      "P: Rådgivet om ro, aflastning, elevation og kulde. Paracetamol efter behov. Gradvis beskyttet belastning og bevægelse. Stabiliserende ankelortose."
    );
    expect(bygNotat(ankel, s)).not.toContain("V:");
  });
});
