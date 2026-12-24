import { describe, expect, it } from "vitest";

import { tolkTast } from "./tast";

describe("tolkTast – startskærm", () => {
  it("åbner regioner med 1–5, eksempel med 0 og gennemgang med G", () => {
    expect(tolkTast({ key: "4" }, "felt", "start")).toEqual({ type: "aabn", maal: "knae" });
    expect(tolkTast({ key: "0" }, "felt", "start")).toEqual({ type: "aabn", maal: "eksempel" });
    expect(tolkTast({ key: "g" }, "felt", "start")).toEqual({ type: "aabn", maal: "gennemgang" });
    expect(tolkTast({ key: "9" }, "felt", "start")).toEqual({ type: "ingen" });
  });

  it("B/I skifter blok; tallene vælger i den valgte blok – men ikke fra et tekstfelt eller i en åben region", () => {
    expect(tolkTast({ key: "i" }, "felt", "start")).toEqual({ type: "blok", blok: "infektion" });
    expect(tolkTast({ key: "B" }, "felt", "start")).toEqual({ type: "blok", blok: "msk" });
    expect(tolkTast({ key: "1" }, "felt", "start", "infektion")).toEqual({ type: "aabn", maal: "hals" });
    expect(tolkTast({ key: "4" }, "felt", "start", "infektion")).toEqual({ type: "aabn", maal: "oere" });
    expect(tolkTast({ key: "5" }, "felt", "start", "infektion")).toEqual({ type: "aabn", maal: "bihuler" });
    expect(tolkTast({ key: "6" }, "felt", "start", "infektion")).toEqual({ type: "aabn", maal: "hud" });
    expect(tolkTast({ key: "9" }, "felt", "start", "infektion")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "i" }, "tekst", "start")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "i" }, "felt", "region")).toEqual({ type: "ingen" });
  });
});

describe("tolkTast – region åben", () => {
  it("tal vælger, N udfylder normalfund, pile og Enter flytter felt", () => {
    expect(tolkTast({ key: "2" }, "felt", "region")).toEqual({ type: "tal", tal: 2 });
    expect(tolkTast({ key: "n" }, "felt", "region")).toEqual({ type: "normal" });
    expect(tolkTast({ key: "ArrowDown" }, "felt", "region")).toEqual({ type: "flyt", retning: 1 });
    expect(tolkTast({ key: "ArrowUp" }, "felt", "region")).toEqual({ type: "flyt", retning: -1 });
    expect(tolkTast({ key: "Enter" }, "felt", "region")).toEqual({ type: "naeste" });
  });

  it("S forudfylder standardforløbet, G godkender – ikke i tekstfelter, og S ikke fra beslutningsstøtten", () => {
    expect(tolkTast({ key: "s" }, "felt", "region")).toEqual({ type: "standardforloeb" });
    expect(tolkTast({ key: "G" }, "felt", "region")).toEqual({ type: "godkendForudfyldte" });
    expect(tolkTast({ key: "g" }, "egen", "region")).toEqual({ type: "godkendForudfyldte" });
    expect(tolkTast({ key: "s" }, "panel", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "s" }, "tekst", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "g" }, "tekst", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "g", repeat: true }, "felt", "region")).toEqual({ type: "ingen" });
  });

  it("holdt Esc, tal og Ctrl+Z gentager ikke; piletaster må gentage", () => {
    expect(tolkTast({ key: "Escape", repeat: true }, "felt", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "3", repeat: true }, "felt", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "4", repeat: true }, "felt", "start")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "z", ctrl: true, repeat: true }, "felt", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "ArrowDown", repeat: true }, "felt", "region")).toEqual({ type: "flyt", retning: 1 });
  });

  it("F folder ekstra fund ud/ind i felterne, men ikke i tekstfelter, panel eller på startskærmen", () => {
    expect(tolkTast({ key: "f" }, "felt", "region")).toEqual({ type: "flereFund" });
    expect(tolkTast({ key: "F" }, "felt", "region")).toEqual({ type: "flereFund" });
    expect(tolkTast({ key: "f" }, "tekst", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "f" }, "panel", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "f" }, "felt", "start")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "f", repeat: true }, "felt", "region")).toEqual({ type: "ingen" });
  });

  it("holdt N-tast (repeat) gentager ikke", () => {
    expect(tolkTast({ key: "n", repeat: true }, "felt", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "N", repeat: true }, "felt", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "n", repeat: false }, "felt", "region")).toEqual({ type: "normal" });
  });

  it("Ctrl/⌘+Z fortryder – også på startskærmen efter nulstilling, men ikke i tekstfelter eller gennemgang", () => {
    expect(tolkTast({ key: "z", ctrl: true }, "felt", "region")).toEqual({ type: "fortryd" });
    expect(tolkTast({ key: "z", meta: true }, "panel", "region")).toEqual({ type: "fortryd" });
    expect(tolkTast({ key: "z", ctrl: true }, "tekst", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "z", ctrl: true }, "felt", "start")).toEqual({ type: "fortryd" });
    expect(tolkTast({ key: "z", ctrl: true }, "felt", "gennemgang")).toEqual({ type: "ingen" });
  });

  it("V/P på et fokuseret punkt i beslutningsstøtten skriver det i notatet", () => {
    expect(tolkTast({ key: "v" }, "egen", "region")).toEqual({ type: "tilNotat" });
    expect(tolkTast({ key: "P" }, "panel", "region")).toEqual({ type: "tilNotat" });
    expect(tolkTast({ key: "v" }, "felt", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "p" }, "tekst", "region")).toEqual({ type: "ingen" });
  });

  it("tal skifter ikke region, når en region er åben", () => {
    expect(tolkTast({ key: "4" }, "felt", "region")).toEqual({ type: "tal", tal: 4 });
  });

  it("i tekstfelter skrives tal og bogstaver som tekst, men Enter går videre", () => {
    expect(tolkTast({ key: "3" }, "tekst", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "n" }, "tekst", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "Enter" }, "tekst", "region")).toEqual({ type: "naeste" });
  });

  // Fejlen fra revisionen 2026-11-14: Enter på "Kilderne er uenige" og kildelinks flyttede feltet.
  it("knapper, links og fold-ud-felter beholder deres egen Enter og piletaster", () => {
    for (const key of ["Enter", "ArrowDown", "ArrowUp", "2", "n"]) {
      expect(tolkTast({ key }, "egen", "region")).toEqual({ type: "ingen" });
    }
  });

  it("i beslutningsstøtten ændrer taster aldrig felterne", () => {
    for (const key of ["Enter", "ArrowDown", "3", "N"]) {
      expect(tolkTast({ key }, "panel", "region")).toEqual({ type: "ingen" });
    }
  });
});

describe("tolkTast – overalt", () => {
  it("Ctrl/Cmd+Enter kopierer, også fra tekstfelter og knapper", () => {
    expect(tolkTast({ key: "Enter", ctrl: true }, "tekst", "region")).toEqual({ type: "kopier" });
    expect(tolkTast({ key: "Enter", meta: true }, "egen", "region")).toEqual({ type: "kopier" });
  });

  it("Esc melder sig altid, så App kan nulstille ved to tryk", () => {
    expect(tolkTast({ key: "Escape" }, "panel", "region")).toEqual({ type: "esc" });
    expect(tolkTast({ key: "Escape" }, "felt", "gennemgang")).toEqual({ type: "esc" });
  });

  it("andre genvejstaster (fx Ctrl+C) og taster på gennemgangssiden gør intet", () => {
    expect(tolkTast({ key: "c", ctrl: true }, "felt", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "4" }, "felt", "gennemgang")).toEqual({ type: "ingen" });
  });
});

describe("tolkTast – forslag", () => {
  it("A tager planforslag med, D går til forenelige diagnoser – fra felter, panel og knapper", () => {
    for (const fokus of ["felt", "panel", "egen"] as const) {
      expect(tolkTast({ key: "a" }, fokus, "region")).toEqual({ type: "tagForslag" });
      expect(tolkTast({ key: "A" }, fokus, "region")).toEqual({ type: "tagForslag" });
      expect(tolkTast({ key: "d" }, fokus, "region")).toEqual({ type: "tilDiagnoser" });
    }
  });

  it("ikke i tekstfelter, ikke på startskærm eller i gennemgang, og ikke som holdt tast", () => {
    expect(tolkTast({ key: "a" }, "tekst", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "d" }, "tekst", "region")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "a" }, "felt", "start")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "a" }, "felt", "gennemgang")).toEqual({ type: "ingen" });
    expect(tolkTast({ key: "a", repeat: true }, "felt", "region")).toEqual({ type: "ingen" });
  });
});
