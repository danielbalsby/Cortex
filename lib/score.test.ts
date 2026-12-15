import { describe, expect, it } from "vitest";

import { hals } from "../indhold/hals";
import { INDHOLD } from "../indhold";
import type { Region, Svar } from "../indhold/typer";
import { bygNotat } from "./notat";
import { scoreNotat, scoreTekst, taelScore } from "./score";

// Centor i hals: tabeltest. Cortex lægger kun kildernes kriterier sammen; feber-tærsklen er
// forskellig (DSAM ≥ 38 °C; LH/Region H ≥ 38,5 °C), så begge tal vises, når de er forskellige.
const score = hals.score!;
const tekst = (svar: Svar) => scoreTekst(score, taelScore(score, svar));
const alle: Svar = { feber: "hoej", tonsiller: ["belaegninger"], lymfeknuder: "ja", hoste: ["nej"] };

describe("Centor (hals)", () => {
  const TABEL: { navn: string; svar: Svar; forventet: string; komplet: boolean }[] = [
    { navn: "intet besvaret", svar: {}, forventet: "Centor 0", komplet: false },
    { navn: "alle fire, feber ≥ 38,5", svar: alle, forventet: "Centor 4", komplet: true },
    { navn: "feber 38–38,4: tærsklerne giver forskellige tal", svar: { ...alle, feber: "lav" }, forventet: "Centor 4 (DSAM ≥ 38 °C) / 3 (LH/Region H ≥ 38,5 °C)", komplet: true },
    { navn: "hoste trækker et point fra", svar: { ...alle, hoste: ["hoste"] }, forventet: "Centor 3", komplet: true },
    { navn: "snue og hæshed uden hoste: fravær af hoste giver stadig point", svar: { ...alle, hoste: ["snue", "haeshed"] }, forventet: "Centor 4", komplet: true },
    { navn: "hoste sammen med snue: intet point for fravær af hoste", svar: { ...alle, hoste: ["snue", "hoste"] }, forventet: "Centor 3", komplet: true },
    { navn: "røde tonsiller uden belægninger, ingen feber", svar: { ...alle, feber: "nej", tonsiller: ["roede"] }, forventet: "Centor 2", komplet: true },
    { navn: "rødme, belægninger og hævede tonsiller: ét point for tonsillerne", svar: { ...alle, tonsiller: ["roede", "belaegninger", "haevede"] }, forventet: "Centor 4", komplet: true },
    { navn: "hævede tonsiller alene giver ikke point", svar: { ...alle, tonsiller: ["haevede"] }, forventet: "Centor 3", komplet: true },
    { navn: "tonsillektomeret: tonsilkriteriet er vurderet og giver 0 point", svar: { ...alle, tonsiller: ["tonsillektomeret"] }, forventet: "Centor 3", komplet: true },
    { navn: "delvist udfyldt", svar: { tonsiller: ["belaegninger"], hoste: ["nej"] }, forventet: "Centor 2", komplet: false }
  ];
  for (const { navn, svar, forventet, komplet } of TABEL) {
    it(navn, () => {
      expect(tekst(svar)).toBe(forventet);
      expect(taelScore(score, svar).every((r) => r.ikkeVurderet === 0)).toBe(komplet);
    });
  }

  it("handlingstrin vises kun, når alle kriterier er vurderet", () => {
    expect(taelScore(score, { tonsiller: ["belaegninger"] }).every((r) => r.trin === undefined)).toBe(true);
    const r = taelScore(score, { ...alle, hoste: ["hoste"], feber: "nej" });
    expect(r.every((x) => x.point === 2 && x.trin?.startsWith("2–3"))).toBe(true);
  });

  it("notatet får scoren i O: kun når den er komplet – tomt input giver tomt notat", () => {
    expect(bygNotat(hals, {})).toBe("");
    expect(scoreNotat(score, { tonsiller: ["belaegninger"] })).toBe("");
    const notat = bygNotat(hals, { ...alle, feber: "lav" });
    expect(notat).toMatch(/^O: .*Centor 4 \(DSAM ≥ 38 °C\) \/ 3 \(LH\/Region H ≥ 38,5 °C\)\.$/m);
    expect(notat).not.toMatch(/^S: .*Centor/m);
  });

  it("trinene dækker 0–4 uden huller", () => {
    for (let p = 0; p <= 4; p++) expect(score.trin.filter((t) => p >= t.fra && p <= t.til)).toHaveLength(1);
  });
});

describe("score i indholdsfilerne", () => {
  const regioner = Object.values(INDHOLD).filter((r): r is Region => Boolean(r?.score));
  for (const region of regioner) {
    it(`${region.id}: kriterier peger på eksisterende felter og valg, og kilderne findes`, () => {
      const felter = region.grupper.flatMap((g) => g.felter);
      const kildeIds = region.kilder.map((k) => k.id);
      const s = region.score!;
      for (const id of [...s.kilder, ...s.varianter.flatMap((v) => v.kilder)]) expect(kildeIds).toContain(id);
      expect(region.notat.map((a) => a.overskrift)).toContain(s.notatAfsnit);
      for (const k of s.varianter.flatMap((v) => v.kriterier)) {
        expect(felter.map((f) => f.id)).toContain(k.felt);
        for (const b of [...k.hvis.flat(), ...(k.medmindre ?? []).flat()]) {
          const felt = felter.find((f) => f.id === b.felt);
          expect(felt?.valg?.map((v) => v.id), `${b.felt}=${b.er}`).toContain(b.er);
        }
      }
    });
  }
});
