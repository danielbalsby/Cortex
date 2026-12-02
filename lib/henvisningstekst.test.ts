import { describe, expect, it } from "vitest";
import { INDHOLD } from "../indhold";
import { bygHenvisningstekst } from "./henvisningstekst";

const ryg = INDHOLD.ryg!;
const fys = ryg.henvisning[0];

describe("henvisningstekst", () => {
  it("er tom for en ukendt henvisning", () => {
    expect(bygHenvisningstekst(ryg, {}, [], "findes-ikke")).toBe("");
  });

  it("har kun modtager og spørgsmål, når intet er valgt", () => {
    const tekst = bygHenvisningstekst(ryg, {}, [fys.id], fys.id);
    expect(tekst.split("\n")).toHaveLength(2);
    expect(tekst).toContain(fys.til);
  });

  it("tager valgt diagnose, fund og behandling med – og intet andet", () => {
    const diag = ryg.differentialdiagnoser[0];
    const beh = ryg.behandling[0];
    const felt = ryg.grupper[0].felter.find((f) => f.valg)!;
    const valg = felt.valg![0];
    const tekst = bygHenvisningstekst(ryg, { [felt.id]: valg.id }, [diag.id, beh.id, fys.id], fys.id);
    expect(tekst).toContain(`Årsag: ${diag.navn}`);
    expect(tekst).toContain(valg.notat);
    expect(tekst).toContain(beh.notat);
    expect(tekst).not.toContain(fys.notat); // henvisningens P-sætning hører til notatet, ikke brevet
    expect(tekst).not.toContain("V:");
  });
});
