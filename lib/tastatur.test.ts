import { describe, expect, it } from "vitest";

import { INDHOLD } from "../indhold";
import { hals } from "../indhold/hals";
import { knae } from "../indhold/knae";
import { bygNotat } from "./notat";
import { naboFelt, naesteValgfelt, skiftFlere, synligeFelter, udfyldNormale, vaelgMedTal } from "./tastatur";

describe("vaelgMedTal (knæ)", () => {
  it("vælger med tal og rykker frem", () => {
    const resultat = vaelgMedTal(knae, {}, "side", 2);
    expect(resultat).toEqual({ svar: { side: "venstre" }, rykFrem: true });
  });

  it("fravælger ved samme tal igen og bliver stående", () => {
    const resultat = vaelgMedTal(knae, { side: "venstre" }, "side", 2);
    expect(resultat).toEqual({ svar: {}, rykFrem: false });
  });

  it("ignorerer tal uden for valgene og tal i tekstfelter", () => {
    expect(vaelgMedTal(knae, {}, "side", 9)).toEqual({ svar: {}, rykFrem: false });
    expect(vaelgMedTal(knae, {}, "anamnese-tekst", 1)).toEqual({ svar: {}, rykFrem: false });
  });

  it("ignorerer tal i et felt, der ikke vises", () => {
    expect(vaelgMedTal(knae, {}, "traumemekanisme", 1)).toEqual({ svar: {}, rykFrem: false });
  });
});

describe("naboFelt (knæ)", () => {
  it("springer skjulte traumefelter over", () => {
    expect(naboFelt(knae, {}, "traume", 1)).toBe("alder"); // alder vises altid (C3)
    expect(naboFelt(knae, {}, "alder", 1)).toBe("belastning");
    expect(naboFelt(knae, { traume: "ja" }, "traume", 1)).toBe("traumemekanisme");
  });

  it("bliver stående i enderne og starter i første felt", () => {
    expect(naboFelt(knae, {}, "side", -1)).toBe("side");
    expect(naboFelt(knae, {}, "objektivt-tekst", 1)).toBe("objektivt-tekst");
    expect(naboFelt(knae, {}, undefined, 1)).toBe("side");
  });
});

describe("udfyldNormale (knæ)", () => {
  it("udfylder kun ubesvarede felter med normalfund og rører ikke anamnesen", () => {
    const svar = udfyldNormale(knae, { side: "hoejre", haevelse: "moderat" });
    expect(svar.haevelse).toBe("moderat");
    expect(svar.side).toBe("hoejre");
    expect(svar.debut).toBeUndefined();
    expect(svar.ledlinje).toBe("ingen");
    expect(bygNotat(knae, svar)).toBe("S: Højresidige knæsmerter.\nO: Moderat hævelse. Ingen ledlinjeømhed.");
  });

  it("sætter kun ledlinjeømhed i knæ – aldrig funktionsfund, flagfund eller samlet 'normal'-frase", () => {
    const svar = udfyldNormale(knae, {});
    expect(svar).toEqual({ ledlinje: "ingen" });
    expect(bygNotat(knae, svar)).not.toMatch(/i\.a\.|intet abnormt|normale forhold/i);
  });
});

describe("flervalg med et udelukkende valg (hals: hoste/snue, alarm, tonsiller)", () => {
  const hoste = hals.grupper.flatMap((g) => g.felter).find((f) => f.id === "hoste")!;

  it("flere valg kan vælges sammen", () => {
    expect(skiftFlere(hoste, ["hoste"], "snue")).toEqual(["hoste", "snue"]);
  });

  it('"Nej" fravælger de andre, og et andet valg fravælger "Nej"', () => {
    expect(skiftFlere(hoste, ["hoste", "snue"], "nej")).toEqual(["nej"]);
    expect(skiftFlere(hoste, ["nej"], "haeshed")).toEqual(["haeshed"]);
  });

  it("samme valg igen fravælger det", () => {
    expect(skiftFlere(hoste, ["nej"], "nej")).toEqual([]);
    expect(skiftFlere(hoste, ["hoste", "snue"], "hoste")).toEqual(["snue"]);
  });

  it("tastaturet følger samme regel og bliver stående i feltet", () => {
    const efterHoste = vaelgMedTal(hals, {}, "hoste", 2);
    expect(efterHoste).toEqual({ svar: { hoste: ["hoste"] }, rykFrem: false });
    const efterSnue = vaelgMedTal(hals, efterHoste.svar, "hoste", 3);
    expect(efterSnue.svar.hoste).toEqual(["hoste", "snue"]);
    expect(vaelgMedTal(hals, efterSnue.svar, "hoste", 1).svar.hoste).toEqual(["nej"]);
    expect(vaelgMedTal(hals, { roedeflag: ["trismus"] }, "roedeflag", 1).svar.roedeflag).toEqual(["ingen"]);
    expect(vaelgMedTal(hals, { tonsiller: ["upaafaldende"] }, "tonsiller", 4).svar.tonsiller).toEqual(["haevede"]);
  });

  it('"Tonsillektomeret" udelukker tonsilfund og "Upåfaldende", og omvendt', () => {
    const tonsiller = hals.grupper.flatMap((g) => g.felter).find((f) => f.id === "tonsiller")!;
    expect(skiftFlere(tonsiller, ["roede", "belaegninger"], "tonsillektomeret")).toEqual(["tonsillektomeret"]);
    expect(skiftFlere(tonsiller, ["upaafaldende"], "tonsillektomeret")).toEqual(["tonsillektomeret"]);
    expect(skiftFlere(tonsiller, ["tonsillektomeret"], "upaafaldende")).toEqual(["upaafaldende"]);
    expect(skiftFlere(tonsiller, ["tonsillektomeret"], "belaegninger")).toEqual(["belaegninger"]);
    expect(vaelgMedTal(hals, { tonsiller: ["roede"] }, "tonsiller", 5).svar.tonsiller).toEqual(["tonsillektomeret"]);
    expect(bygNotat(hals, { tonsiller: ["tonsillektomeret"] })).toBe("O: Tonsillektomeret.");
  });

  it("notatet skriver de valgte i indholdsfilens rækkefølge", () => {
    expect(bygNotat(hals, { hoste: ["snue", "hoste"] })).toBe("S: Hoste. Snue.");
    expect(bygNotat(hals, { tonsiller: ["haevede", "belaegninger", "roede"] })).toBe(
      "O: Røde tonsiller. Tonsilbelægninger. Hævede tonsiller."
    );
  });
});

describe("Ingen røde/gule flag (lænderyg)", () => {
  it("tast 1 vælger 'Ingen røde flag' og rydder positive valg; et positivt valg rydder 'Ingen'", async () => {
    const { ryg } = await import("../indhold/ryg");
    const ingen = vaelgMedTal(ryg, { roedeflag: ["kraeft", "feber"] }, "roedeflag", 1);
    expect(ingen.svar).toEqual({ roedeflag: ["ingen"] });
    const kraeft = vaelgMedTal(ryg, ingen.svar, "roedeflag", 2);
    expect(kraeft.svar).toEqual({ roedeflag: ["kraeft"] });
    expect(vaelgMedTal(ryg, { roedeflag: ["ingen"] }, "roedeflag", 1).svar).toEqual({});
    expect(vaelgMedTal(ryg, { guleflag: ["psyke"] }, "guleflag", 1).svar).toEqual({ guleflag: ["ingen"] });
  });

  it("'Ingen røde flag' skrives i notatet, fremhæver intet flag og N sætter det aldrig", async () => {
    const { ryg } = await import("../indhold/ryg");
    const { sorterFlag } = await import("./flag");
    expect(bygNotat(ryg, { roedeflag: ["ingen"] })).toMatch(/^S: Benægter tidligere kræft/);
    expect(udfyldNormale(ryg, {}).roedeflag).toBeUndefined();
    const flag = sorterFlag(ryg, { roedeflag: ["ingen"] });
    expect(flag.matcher).toEqual([]);
    expect(flag.oevrige).toHaveLength(ryg.roedeFlag.length); // alle røde flag vises stadig
  });
});

describe("næste valgfelt (tal og Enter) springer fritekst over, så D og A ikke skrives i notatet", () => {
  it.each(Object.values(INDHOLD).filter((region) => region !== undefined))("$navn: aldrig et tekstfelt, og sidste valgfelt bliver stående", (region) => {
    const felter = synligeFelter(region, {}, false);
    const valgfelter = felter.filter((felt) => felt.type !== "tekst");
    for (const felt of felter) {
      const naeste = felter.find((item) => item.id === naesteValgfelt(region, {}, felt.id, false))!;
      expect(naeste.type, felt.id).not.toBe("tekst");
    }
    const sidste = valgfelter[valgfelter.length - 1].id;
    expect(naesteValgfelt(region, {}, sidste, false)).toBe(sidste);
    // Enter i det sidste fritekstfelt går tilbage til sidste valgfelt, så genvejene virker igen.
    expect(naesteValgfelt(region, {}, felter[felter.length - 1].id, false)).toBe(sidste);
  });

  it("fritekst nås stadig med pil ned", () => {
    expect(naboFelt(hals, {}, "strepa", 1)).toBe("objektivt-tekst");
  });
});
