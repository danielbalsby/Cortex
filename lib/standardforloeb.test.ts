import { describe, expect, it } from "vitest";

import { ryg } from "../indhold/ryg";
import type { Svar } from "../indhold/typer";
import { flagStatus } from "./flag";
import { bygNotat } from "./notat";
import { foersteUbesvarede, forudfyld, godkendForudfyldte } from "./standardforloeb";
import { naesteValgfelt } from "./tastatur";

describe("standardforløb i lænderyg", () => {
  it("forudfylder kun ubesvarede felter og overskriver aldrig lægens svar", () => {
    const svar: Svar = { lasegue: "hoejre" };
    const fund = forudfyld(ryg, svar);
    expect(fund).not.toHaveProperty("lasegue");
    expect(fund.udbredning).toBe("laend");
    expect(godkendForudfyldte(ryg, { varighed: "uger" }, fund).varighed).toBe("uger");
  });

  it("lægens stop er præcis de to røde flag-felter", () => {
    const fund = forudfyld(ryg, {});
    const stop: string[] = [];
    let svar: Svar = {};
    let felt = foersteUbesvarede(ryg, svar, fund);
    while (felt && !stop.includes(felt)) {
      stop.push(felt);
      svar = { ...svar, [felt]: ryg.grupper.flatMap((g) => g.felter).find((f) => f.id === felt)?.valg?.[0].id ?? "" };
      felt = naesteValgfelt(ryg, svar, felt, true, fund);
    }
    expect(stop).toEqual(["cauda", "roedeflag"]);
  });

  it("godkendte fund kommer i notatet, men de røde flag, der kræver lægens svar, står stadig åbne", () => {
    const svar = godkendForudfyldte(ryg, {}, forudfyld(ryg, {}));
    const notat = bygNotat(ryg, svar);
    expect(notat).toContain("Negativ Lasègue bilateralt.");
    expect(notat).not.toMatch(/kræft|ridebukse/);
    for (const flag of ryg.roedeFlag) expect(flagStatus(flag, svar), flag.id).not.toBe("matcher");
    for (const id of ["flag-cauda", "flag-malignitet", "flag-infektion", "flag-fraktur", "flag-inflammatorisk"]) {
      const flag = ryg.roedeFlag.find((item) => item.id === id);
      expect(flag && flagStatus(flag, svar), id).toBe("ikke-vurderet");
    }
  });

  it("gør intet i en region uden standardforløb", () => {
    expect(forudfyld({ ...ryg, standardforloeb: undefined }, {})).toEqual({});
  });
});
