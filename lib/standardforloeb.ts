import type { Region, Svar } from "../indhold/typer";
import { saetSvar } from "./notat";
import { synligeFelter } from "./tastatur";

// Standardforløb: ét tryk foreslår det typiske notat. De forudfyldte fund holdes adskilt fra lægens
// svar (`svar`), indtil lægen godkender dem samlet. Notat, røde flag og forslag bygger kun på `svar`,
// så et fund, der ikke er godkendt, kan hverken nå notatet eller afgøre et rødt flag.

/** Forudfyldte fund for de felter, lægen ikke allerede har besvaret. */
export function forudfyld(region: Region, svar: Svar): Svar {
  return Object.fromEntries(Object.entries(region.standardforloeb?.fund ?? {}).filter(([felt]) => !(felt in svar)));
}

/** Samlet godkendelse: de forudfyldte fund bliver til lægens svar. Overskriver aldrig et svar. */
export function godkendForudfyldte(region: Region, svar: Svar, forudfyldte: Svar): Svar {
  return Object.entries(forudfyldte).reduce(
    (naeste, [felt, vaerdi]) => (felt in naeste ? naeste : saetSvar(region, naeste, felt, vaerdi)),
    svar
  );
}

/** Det første valgfelt, som standardforløbet ikke har udfyldt, og som lægen skal tage stilling til. */
export function foersteUbesvarede(region: Region, svar: Svar, forudfyldte: Svar, flereFund = true): string | undefined {
  return synligeFelter(region, svar, flereFund).find(
    (felt) => felt.type !== "tekst" && !(felt.id in svar) && !(felt.id in forudfyldte)
  )?.id;
}
