import { albue } from "./albue";
import { ankel } from "./ankel";
import { bihuler } from "./bihuler";
import { hals } from "./hals";
import { hud } from "./hud";
import { knae } from "./knae";
import { lunger } from "./lunger";
import { oere } from "./oere";
import { ryg } from "./ryg";
import { skulder } from "./skulder";
import type { Region } from "./typer";
import { urinveje } from "./urinveje";

// Regioner med indhold. Tilføj en region her, når dens fil er oprettet.
export const INDHOLD: Record<string, Region | undefined> = {
  skulder,
  albue,
  ryg,
  knae,
  ankel,
  // Infektionsblokken
  hals,
  lunger,
  urinveje,
  oere,
  bihuler,
  hud
};
