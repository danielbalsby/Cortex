import { describe, expect, it } from "vitest";

import { ankel } from "../indhold/ankel";
import type { Betingelse, Svar } from "../indhold/typer";
import { flagStatus } from "./flag";
import { bygNotat, passer, saetSvar } from "./notat";

// 2026-12-14: fejlstilling/rødme/varme og knogleømhed malleol/fod er slået sammen til to flervalgsfelter
// ("Inspektion" og "Knogleømhed"). Testen viser, at de tre berørte røde flag fremhæves præcis som med de
// gamle felter: alle kombinationer af de gamle svar oversættes til de nye og sammenlignes med de gamle
// (godkendte) betingelser, som står uændret her.

const GAMLE: Record<string, Betingelse[][]> = {
  "flag-straks": [[{ felt: "fejlstilling", er: "ja" }], [{ felt: "neurovaskulaer", er: "paavirket" }]],
  "flag-fraktur": [
    [{ felt: "malleol", er: "lateral" }],
    [{ felt: "malleol", er: "medial" }],
    [{ felt: "malleol", er: "begge" }],
    [{ felt: "mellemfod", er: "naviculare" }],
    [{ felt: "mellemfod", er: "mt5" }],
    [{ felt: "mellemfod", er: "begge" }],
    [
      { felt: "skridt-straks", er: "nej" },
      { felt: "skridt-nu", er: "nej" }
    ]
  ],
  "flag-artrit": [[{ felt: "roedme", er: "ja" }], [{ felt: "varme", er: "ja" }], [{ felt: "feber", er: "ja" }]]
};

const MALLEOL: Record<string, string[]> = { ingen: [], lateral: ["lat-malleol"], medial: ["med-malleol"], begge: ["lat-malleol", "med-malleol"] };
const FOD: Record<string, string[]> = { ingen: [], naviculare: ["naviculare"], mt5: ["mt5"], begge: ["naviculare", "mt5"] };

/** Gamle svar → nye svar. "Ingen" vælges kun, når alle gamle felter i linjen var besvaret uden fund. */
function oversaet(gammel: Svar): Svar {
  let ny: Svar = {};
  for (const [felt, v] of Object.entries(gammel)) {
    if (!["fejlstilling", "roedme", "varme", "malleol", "mellemfod"].includes(felt)) ny = saetSvar(ankel, ny, felt, v);
  }
  const insp = [gammel.fejlstilling === "ja" && "fejlstilling", gammel.roedme === "ja" && "roedme", gammel.varme === "ja" && "varme"].filter(
    (x): x is string => !!x
  );
  const alleInsp = gammel.fejlstilling && gammel.roedme && gammel.varme;
  if (insp.length) ny = saetSvar(ankel, ny, "inspektion", insp);
  else if (alleInsp) ny = saetSvar(ankel, ny, "inspektion", ["ingen"]);
  const knogle = [...(MALLEOL[String(gammel.malleol)] ?? []), ...(FOD[String(gammel.mellemfod)] ?? [])];
  if (knogle.length) ny = saetSvar(ankel, ny, "knogleoemhed", knogle);
  else if (gammel.malleol && gammel.mellemfod) ny = saetSvar(ankel, ny, "knogleoemhed", ["ingen"]);
  return ny;
}

const muligheder = (xs: string[]) => [undefined, ...xs];

describe("ankel: sammenlagte felter fremhæver de røde flag som før", () => {
  it("alle kombinationer af de gamle felter giver samme fremhævning", () => {
    let antal = 0;
    for (const fejlstilling of muligheder(["nej", "ja"]))
      for (const roedme of muligheder(["ingen", "ja"]))
        for (const varme of muligheder(["ingen", "ja"]))
          for (const malleol of muligheder(Object.keys(MALLEOL)))
            for (const mellemfod of muligheder(Object.keys(FOD)))
              for (const skridt of muligheder(["ja", "nej"]))
                for (const feber of muligheder(["nej", "ja"]))
                  for (const neurovaskulaer of muligheder(["normal", "paavirket"])) {
                    const gammel: Svar = {};
                    const saet = (k: string, v: string | undefined) => v && (gammel[k] = v);
                    saet("fejlstilling", fejlstilling);
                    saet("roedme", roedme);
                    saet("varme", varme);
                    saet("malleol", malleol);
                    saet("mellemfod", mellemfod);
                    saet("skridt-straks", skridt);
                    saet("skridt-nu", skridt);
                    saet("feber", feber);
                    saet("neurovaskulaer", neurovaskulaer);
                    const ny = oversaet(gammel);
                    for (const [id, betingelser] of Object.entries(GAMLE)) {
                      const flag = ankel.roedeFlag.find((f) => f.id === id)!;
                      const foer = betingelser.some((g) => passer(g, gammel));
                      expect(flagStatus(flag, ny) === "matcher", `${id} ${JSON.stringify(gammel)}`).toBe(foer);
                    }
                    antal += 1;
                  }
    expect(antal).toBeGreaterThan(1000);
  });

  it("flagenes tekst og handling er uændrede (kun betingelsen er ændret)", () => {
    const fraktur = ankel.roedeFlag.find((f) => f.id === "flag-fraktur")!;
    expect(fraktur.tekst).toContain("Ottawa-reglerne");
    expect(fraktur.handling).toContain("Samme dag til røntgen");
  });

  it("'Ingen' i begge linjer fremhæver intet flag og skriver én sætning pr. linje", () => {
    let svar: Svar = {};
    svar = saetSvar(ankel, svar, "inspektion", ["ingen"]);
    svar = saetSvar(ankel, svar, "knogleoemhed", ["ingen"]);
    for (const id of Object.keys(GAMLE)) {
      expect(flagStatus(ankel.roedeFlag.find((f) => f.id === id)!, svar)).not.toBe("matcher");
    }
    expect(bygNotat(ankel, svar)).toBe(
      "O: Ingen fejlstilling, rødme eller varmeøgning. Ingen knogleømhed over malleolernes bagkant/spids (nederste 6 cm), os naviculare eller basis af 5. metatars."
    );
  });

  it("flere fund i samme linje kommer i notatet i indholdsfilens rækkefølge", () => {
    const svar = saetSvar(ankel, {}, "knogleoemhed", ["mt5", "lat-malleol"]);
    expect(bygNotat(ankel, svar)).toBe(
      "O: Knogleømhed over laterale malleol (bagkant/spids, nederste 6 cm). Knogleømhed over basis af 5. metatars."
    );
  });
});
