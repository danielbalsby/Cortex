import { describe, expect, it } from "vitest";

import { INDHOLD } from "./index";
import type { Region } from "./typer";

// Hover-påmindelser (Felt.hjaelp og Valg.hjaelp) er klinisk tekst: de skal være korte og nævne kilde med årstal.
// Teksten slutter med "(Udgiver ÅÅÅÅ: titel)".
const KILDE_SIDST = /\((?:[^()]*\D)?(?:19|20)\d\d\b[^()]*\)$/;
const regioner = Object.values(INDHOLD).filter((region): region is Region => Boolean(region));

describe("hover-påmindelser", () => {
  for (const region of regioner) {
    for (const gruppe of region.grupper) {
      for (const felt of gruppe.felter) {
        if (felt.hjaelp) {
          it(`${region.id}/${felt.id} har kilde med årstal og er kort`, () => {
            expect(felt.hjaelp).toMatch(KILDE_SIDST);
            expect(felt.hjaelp!.length).toBeLessThanOrEqual(260);
          });
        }
        for (const valg of felt.valg ?? []) {
          if (!valg.hjaelp) continue;
          it(`${region.id}/${felt.id}/${valg.id} har kilde med årstal og er kort`, () => {
            expect(valg.hjaelp).toMatch(KILDE_SIDST);
            expect(valg.hjaelp!.length).toBeLessThanOrEqual(200);
          });
        }
      }
    }
  }

  it("ryg: ↓ L4, ↓ L5 og ↓ S1 har påmindelse", () => {
    const kraft = INDHOLD.ryg!.grupper.flatMap((g) => g.felter).find((f) => f.id === "kraft")!;
    for (const id of ["l4", "l5", "s1"]) {
      expect(kraft.valg!.find((v) => v.id === id)!.hjaelp).toBeTruthy();
    }
  });
});
