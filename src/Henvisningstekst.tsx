import { useState } from "react";

import type { Region, Svar } from "../indhold/typer";
import { bygHenvisningstekst } from "../lib/henvisningstekst";
import { kopier } from "../lib/kopier";

// Én kopiérbar henvisningstekst pr. valgt henvisning. Teksten bygges i lib/henvisningstekst.ts.
export function Henvisningstekster({ region, svar, valgte }: { region: Region; svar: Svar; valgte: readonly string[] }) {
  const valgteHenvisninger = region.henvisning.filter((h) => valgte.includes(h.id));
  if (valgteHenvisninger.length === 0) return null;
  return (
    <section className="henvisningstekster" aria-label="Henvisningstekst">
      {valgteHenvisninger.map((h) => (
        <Tekst key={h.id} titel={h.til} tekst={bygHenvisningstekst(region, svar, valgte, h.id)} />
      ))}
    </section>
  );
}

function Tekst({ titel, tekst }: { titel: string; tekst: string }) {
  const [status, setStatus] = useState<"" | "ok" | "fejl">("");
  return (
    <div className="henvisningstekst">
      <div className="notatTop">
        <h2>Henvisningstekst · {titel}</h2>
        <span className="notatHandling">
          {status === "ok" && <span role="status">Kopieret</span>}
          {status === "fejl" && (
            <span role="status" className="fejl">
              Kopiering afvist – markér teksten og kopiér manuelt
            </span>
          )}
          <button className="kopier" onClick={async () => setStatus((await kopier(tekst)) ? "ok" : "fejl")}>
            Kopiér
          </button>
        </span>
      </div>
      <pre className="notatTekst">{tekst}</pre>
    </div>
  );
}
