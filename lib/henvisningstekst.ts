import type { Region, Svar } from "../indhold/typer";
import { bygNotat } from "./notat";

/**
 * Kort henvisningstekst til én valgt henvisning, bygget af det, lægen har valgt:
 * modtager, valgt diagnose (årsag), registrerede fund (samme sætninger som notatets S/O),
 * valgt behandling og et fast spørgsmål til modtager. Ingen patientidentifikation,
 * ingen ny klinisk tekst: tomme dele udelades.
 */
export function bygHenvisningstekst(region: Region, svar: Svar, valgte: readonly string[], henvisningId: string): string {
  const henvisning = region.henvisning.find((h) => h.id === henvisningId);
  if (!henvisning) return "";
  const valgt = (punkt: { id: string }) => valgte.includes(punkt.id);
  const aarsag = region.differentialdiagnoser.filter(valgt).map((d) => d.navn);
  // Kun S/O (V og P udelades med valgte = []); journalforkortelserne skrives ud til modtageren.
  const fund = bygNotat(region, svar, [])
    .replace(/^S: /gm, "Anamnese: ")
    .replace(/^O: /gm, "Objektivt: ");
  const behandling = region.behandling.filter(valgt).map((b) => b.notat);

  return [
    `Henvisning til: ${henvisning.til}${henvisning.hast ? `, ${henvisning.hast}` : ""}`,
    aarsag.length ? `Årsag: ${aarsag.join(", ")}.` : "",
    fund,
    behandling.length ? `Iværksat behandling: ${behandling.join(" ")}` : "",
    "Spørgsmål: Vurdering og stillingtagen til videre udredning og behandling."
  ]
    .filter(Boolean)
    .join("\n");
}
