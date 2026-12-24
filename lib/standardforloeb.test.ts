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

  it("lægens stop er præcis de felter, der indgår i et rødt flag", () => {
    const fund = forudfyld(ryg, {});
    const stop: string[] = [];
    let svar: Svar = {};
    let felt = foersteUbesvarede(ryg, svar, fund);
    while (felt && !stop.includes(felt)) {
      stop.push(felt);
      svar = { ...svar, [felt]: ryg.grupper.flatMap((g) => g.felter).find((f) => f.id === felt)?.valg?.[0].id ?? "" };
      felt = naesteValgfelt(ryg, svar, felt, true, fund);
    }
    expect(stop).toEqual(["tidligere", "cauda", "roedeflag", "almen", "holdning", "kraft", "sensibilitet"]);
  });

  it("godkendte fund kommer i notatet, men afgør ingen røde flag", () => {
    const svar = godkendForudfyldte(ryg, {}, forudfyld(ryg, {}));
    const notat = bygNotat(ryg, svar);
    expect(notat).toContain("Negativ Lasègue bilateralt.");
    expect(notat).not.toMatch(/kræft|ridebukse|Normal kraft|sensibilitet|almentilstand/);
    for (const flag of ryg.roedeFlag) expect(flagStatus(flag, svar), flag.id).toBe(flagStatus(flag, {}));
  });

  it("gør intet i en region uden standardforløb", () => {
    expect(forudfyld({ ...ryg, standardforloeb: undefined }, {})).toEqual({});
  });
});
