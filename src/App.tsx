import { useEffect, useRef, useState } from "react";

import { INDHOLD } from "../indhold";
import { eksempel } from "../indhold/eksempel";
import type { Svar } from "../indhold/typer";
import { planForslag } from "../lib/forslag";
import { kopier } from "../lib/kopier";
import { foersteUbesvarede, forudfyld, godkendForudfyldte } from "../lib/standardforloeb";
import { alleFelter, bygNotat, saetSvar, skjulteSvar, synligeSvar } from "../lib/notat";
import { erVist, naboFelt, naesteValgfelt, sammenfoldede, udfyldNormale, vaelgMedTal } from "../lib/tastatur";
import { Beslutningsstoette, FlagStribe } from "./Beslutningsstoette";
import { Felter } from "./Felter";
import { Gennemgang } from "./Gennemgang";
import { Krop } from "./Krop";
import { infektionPunkter } from "./krop-infektion";
import { mskPunkter } from "./krop-msk";
import { Notat, type KopiStatus } from "./Notat";
import { ALLE_REGIONER, BLOKKE, blokFor, regionerI, type BlokId, type RegionId } from "./regioner";
import { tolkTast, type Fokus, type Skaerm } from "./tast";

const NULSTIL_VINDUE_MS = 1000;

type Tilstand = { svar: Svar; valgte: string[]; nSat: string[]; forudfyldte: Svar };

// "eksempel" er ikke en klinisk region. Den viser kun, hvordan panelet ser ud (tast 0).
type Aaben = RegionId | "eksempel" | "gennemgang";

function hentIndhold(id: Aaben | undefined) {
  if (!id) return undefined;
  if (id === "gennemgang") return undefined;
  return id === "eksempel" ? eksempel : INDHOLD[id];
}

export function App() {
  const [region, setRegion] = useState<Aaben>();
  // Bevægeapparat eller infektion (fanerne øverst). Hver blok viser kun sine egne regioner.
  const [blok, setBlok] = useState<BlokId>("msk");
  const [svar, setSvar] = useState<Svar>({});
  const [valgte, setValgte] = useState<string[]>([]); // diagnoser → V, behandling/henvisning → P
  const [aktivFelt, setAktivFelt] = useState<string>();
  const [kopiStatus, setKopiStatus] = useState<KopiStatus>("");
  const sidsteEsc = useRef(0);
  // Tidligere tilstande i den aktuelle region, så Ctrl+Z kan fortryde. Kun i hukommelsen.
  const [historik, setHistorik] = useState<Tilstand[]>([]);
  // Felter, som N har udfyldt, og som lægen ikke har rørt siden. Vises afvigende på knapperne.
  const [nSat, setNSat] = useState<string[]>([]);
  // Fund fra standardforløbet (S), som lægen endnu ikke har godkendt (G). Indgår hverken i notat, flag eller forslag.
  const [forudfyldte, setForudfyldte] = useState<Svar>({});
  // Ekstra fund (fx skulderens bekræftende tests) foldet ud. Kun visning – ikke en del af notatet.
  const [flereFund, setFlereFund] = useState(false);
  // Den konsultation, der blev ryddet ved Esc Esc eller regionsskift – kan hentes tilbage med Ctrl+Z.
  const ryddet = useRef<(Tilstand & { region: Aaben; historik: Tilstand[] }) | null>(null);

  const indhold = hentIndhold(region);
  const aktiv = region === "eksempel" ? eksempel : ALLE_REGIONER.find((item) => item.id === region);
  const notat = indhold ? bygNotat(indhold, svar, valgte) : "";
  const synlige = indhold ? synligeSvar(indhold, svar) : svar;
  const antalForudfyldte = Object.keys(forudfyldte).length;
  const skjulte = indhold ? skjulteSvar(indhold, svar) : [];

  // Skift af region rydder altid svarene: et notat hører til én region.
  function vaelgRegion(id: Aaben | undefined) {
    const nyt = hentIndhold(id);
    if (region && (Object.keys(svar).length > 0 || valgte.length > 0 || antalForudfyldte > 0))
      ryddet.current = { region, svar, valgte, nSat, forudfyldte, historik };
    setRegion(id);
    const nyBlok = id ? blokFor(id) : undefined;
    if (nyBlok) setBlok(nyBlok);
    setSvar({});
    setValgte([]);
    setNSat([]);
    setForudfyldte({});
    setHistorik([]);
    setKopiStatus("");
    setFlereFund(false);
    setAktivFelt(nyt ? naboFelt(nyt, {}, undefined, 1, false) : undefined);
  }

  // F: fold de ekstra fund ud (fokus til det første, der dukker op) eller ind igen.
  function skiftFlereFund() {
    if (!indhold) return;
    const naeste = !flereFund;
    setFlereFund(naeste);
    if (naeste) {
      const foerste = sammenfoldede(alleFelter(indhold), svar)[0];
      if (foerste) setAktivFelt(foerste.id);
    } else if (aktivFelt) {
      const felt = alleFelter(indhold).find((item) => item.id === aktivFelt);
      if (felt && !erVist(felt, svar, false)) setAktivFelt(naboFelt(indhold, svar, aktivFelt, -1, false));
    }
  }

  // Skift til den anden blok: viser blokkens startskærm. En åben konsultation ryddes (Ctrl+Z henter den).
  function skiftBlok(ny: BlokId) {
    if (ny === blok && !region) return;
    if (ny !== blok || region) vaelgRegion(undefined);
    setBlok(ny);
  }

  function husk() {
    setHistorik((h) => [...h.slice(-49), { svar, valgte, nSat, forudfyldte }]);
  }

  function fortryd() {
    const forrige = historik[historik.length - 1];
    if (!forrige) {
      const gammel = ryddet.current;
      if (!gammel) return;
      ryddet.current = null;
      setRegion(gammel.region);
      const gammelBlok = gammel.region ? blokFor(gammel.region) : undefined;
      if (gammelBlok) setBlok(gammelBlok);
      setSvar(gammel.svar);
      setValgte(gammel.valgte);
      setNSat(gammel.nSat);
      setForudfyldte(gammel.forudfyldte);
      setHistorik(gammel.historik);
      setKopiStatus("");
      const genskabt = hentIndhold(gammel.region);
      setAktivFelt(genskabt ? naboFelt(genskabt, gammel.svar, undefined, 1, flereFund) : undefined);
      return;
    }
    setHistorik((h) => h.slice(0, -1));
    setSvar(forrige.svar);
    setValgte(forrige.valgte);
    setNSat(forrige.nSat);
    setForudfyldte(forrige.forudfyldte);
    setKopiStatus("");
  }

  function opdaterSvar(naeste: Svar, fraN = false) {
    if (naeste === svar) return;
    husk();
    // Felter, hvis svar ændres nu: N-satte felter tilføjes; rører lægen et felt, er det ikke længere N-sat.
    const aendret = [...new Set([...Object.keys(svar), ...Object.keys(naeste)])].filter(
      (id) => JSON.stringify(svar[id]) !== JSON.stringify(naeste[id])
    );
    setNSat((nu) => (fraN ? [...new Set([...nu, ...aendret])] : nu.filter((id) => !aendret.includes(id))));
    // Et felt, lægen selv har rørt, er ikke længere forudfyldt – heller ikke, hvis svaret slettes igen.
    setForudfyldte((nu) => Object.fromEntries(Object.entries(nu).filter(([id]) => !aendret.includes(id))));
    setSvar(naeste);
    setKopiStatus(""); // kvitteringen gælder kun det notat, der blev kopieret
  }

  // S: forudfyld det typiske forløb og gå til det første felt, lægen selv skal besvare.
  function startStandardforloeb() {
    if (!indhold?.standardforloeb || antalForudfyldte > 0) return;
    const fund = forudfyld(indhold, svar);
    if (Object.keys(fund).length === 0) return;
    husk();
    setForudfyldte(fund);
    setAktivFelt(foersteUbesvarede(indhold, svar, fund, flereFund) ?? aktivFelt);
  }

  // G: ét tryk godkender alle forudfyldte fund. De bliver lægens svar og kommer i notatet.
  function godkendAlle() {
    if (indhold && antalForudfyldte > 0) opdaterSvar(godkendForudfyldte(indhold, svar, forudfyldte));
  }

  function vaelgPunkt(id: string) {
    husk();
    setValgte((nu) => (nu.includes(id) ? nu.filter((item) => item !== id) : [...nu, id]));
    setKopiStatus("");
  }

  // Ét tryk tager alle planforslag med i P – som ét trin, så Ctrl+Z fortryder dem samlet.
  function tagForslag(ids: string[]) {
    const nye = ids.filter((id) => !valgte.includes(id));
    if (nye.length === 0) return;
    husk();
    setValgte([...valgte, ...nye]);
    setKopiStatus("");
  }

  async function kopierNotat() {
    if (!notat) return;
    setKopiStatus((await kopier(notat)) ? "ok" : "fejl");
  }

  useEffect(() => {
    function vedTast(event: KeyboardEvent) {
      const maal = event.target instanceof Element ? event.target : null;
      const fokus: Fokus =
        maal instanceof HTMLInputElement || maal instanceof HTMLTextAreaElement
          ? "tekst"
          : maal instanceof HTMLButtonElement || maal instanceof HTMLAnchorElement || maal?.tagName === "SUMMARY"
            ? "egen"
            : maal?.closest(".stoette")
              ? "panel"
              : "felt";
      const skaerm: Skaerm = region === "gennemgang" ? "gennemgang" : indhold ? "region" : "start";
      const handling = tolkTast(
        { key: event.key, ctrl: event.ctrlKey, meta: event.metaKey, alt: event.altKey, repeat: event.repeat },
        fokus,
        skaerm,
        blok
      );
      if (handling.type === "ingen") return;
      if (handling.type !== "esc") event.preventDefault();

      switch (handling.type) {
        case "kopier":
          void kopierNotat();
          return;
        case "esc": {
          const nu = Date.now();
          if (nu - sidsteEsc.current < NULSTIL_VINDUE_MS) {
            vaelgRegion(undefined);
            if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
            sidsteEsc.current = 0;
          } else {
            sidsteEsc.current = nu;
          }
          return;
        }
        case "blok":
          skiftBlok(handling.blok);
          return;
        case "aabn":
          vaelgRegion(handling.maal as Aaben);
          return;
        case "flyt":
          if (indhold) setAktivFelt(naboFelt(indhold, svar, aktivFelt, handling.retning, flereFund));
          return;
        case "naeste":
          if (indhold) setAktivFelt(naesteValgfelt(indhold, svar, aktivFelt, flereFund, forudfyldte));
          return;
        case "tal": {
          if (!indhold || !aktivFelt) return;
          const resultat = vaelgMedTal(indhold, svar, aktivFelt, handling.tal);
          opdaterSvar(resultat.svar);
          if (resultat.rykFrem) setAktivFelt(naesteValgfelt(indhold, resultat.svar, aktivFelt, flereFund, forudfyldte));
          return;
        }
        case "tilNotat": {
          // Knappen "+ V"/"+ P" på det punkt, fokus står i.
          const knap = maal?.closest("li.punkt")?.querySelector<HTMLButtonElement>(":scope > .punktRaekke > .tilNotat");
          knap?.click();
          return;
        }
        case "fortryd":
          fortryd();
          return;
        case "tagForslag":
          if (indhold) tagForslag(planForslag(indhold, synlige, valgte).forslag);
          return;
        case "tilDiagnoser":
          document.querySelector<HTMLButtonElement>(".forslag .forenelig .tilNotat")?.focus();
          return;
        case "normal":
          if (indhold) opdaterSvar(udfyldNormale(indhold, svar, flereFund), true);
          return;
        case "standardforloeb":
          startStandardforloeb();
          return;
        case "godkendForudfyldte":
          godkendAlle();
          return;
        case "flereFund":
          skiftFlereFund();
          return;
      }
    }

    window.addEventListener("keydown", vedTast);
    return () => window.removeEventListener("keydown", vedTast);
  });

  return (
    <div className="skal">
      <header className="top">
        <strong className="logo">Cortex</strong>
        <nav className="blokke-valg" aria-label="Blok">
          {BLOKKE.map((item) => (
            <button
              key={item.id}
              className={item.id === blok ? "blok aktiv" : "blok"}
              aria-pressed={item.id === blok}
              // Også den aktive fane fører tilbage til blokkens oversigt, så man kan vælge en anden region.
              onClick={() => skiftBlok(item.id)}
            >
              {!region && <kbd>{item.tast}</kbd>} {item.navn}
            </button>
          ))}
        </nav>
        <nav className="regioner" aria-label="Region">
          {regionerI(blok).map((item, index) => (
            <button
              key={item.id}
              className={item.id === region ? "region aktiv" : "region"}
              aria-pressed={item.id === region}
              onClick={() => {
                // Klik på den allerede åbne region rydder ikke notatet.
                if (item.id !== region) vaelgRegion(item.id);
              }}
            >
              {!region && <kbd>{index + 1}</kbd>} {item.navn}
            </button>
          ))}
        </nav>
        <span className="hint">
          <kbd>Esc</kbd> <kbd>Esc</kbd> = ryd · <kbd>Ctrl</kbd> <kbd>Z</kbd> = fortryd
        </span>
      </header>

      {aktiv && indhold && <FlagStribe region={indhold} svar={synlige} />}
      {aktiv && indhold ? (
        <main className="arbejdsflade">
          <section className="panel" aria-label="Indtastning">
            {skjulte.length > 0 && (
              <p className="skjultBesked" role="status">
                {skjulte.length} svar er skjult, fordi feltet ikke vises
                lige nu: {skjulte.map((s) => `${s.felt.label} (${s.tekst})`).join(", ")}. Det står ikke i notatet og
                kommer tilbage, hvis feltet vises igen.
                {historik.length > 0 && (
                  <button className="fortryd" onClick={fortryd}>
                    Fortryd <kbd>Ctrl</kbd>
                    <kbd>Z</kbd>
                  </button>
                )}
              </p>
            )}
            <Felter
              nSat={nSat}
              forudfyldte={forudfyldte}
              onStandardforloeb={startStandardforloeb}
              region={indhold}
              svar={svar}
              aktivFelt={aktivFelt}
              onAktiv={setAktivFelt}
              flereFund={flereFund}
              onFlereFund={skiftFlereFund}
              onSvar={(feltId, vaerdi) => opdaterSvar(saetSvar(indhold, svar, feltId, vaerdi))}
            />
          </section>
          <section className="panel" aria-label="Notat og beslutningsstøtte">
            <Notat tekst={notat} status={kopiStatus} onKopier={kopierNotat} antalForudfyldte={antalForudfyldte} onGodkend={godkendAlle} />
            <Beslutningsstoette region={indhold} svar={synlige} valgte={valgte} onVaelg={vaelgPunkt} onTagForslag={tagForslag} />
          </section>
        </main>
      ) : region === "gennemgang" ? (
        <Gennemgang />
      ) : aktiv ? (
        <main className="start">
          <h1>{aktiv.navn}</h1>
          <p>Denne region har ikke indhold endnu.</p>
        </main>
      ) : (
        <main className="start">
          <h1>{blok === "msk" ? "Bevægeapparat" : "Infektion"}</h1>
          <p>
            Tryk {regionerI(blok).length > 1 ? `1–${regionerI(blok).length}` : "1"}, eller klik på kroppen. <kbd>{blok === "msk" ? "I" : "B"}</kbd> skifter til{" "}
            {blok === "msk" ? "infektion" : "bevægeapparat"}.
          </p>
          {blok === "msk" ? (
            <Krop rygsoejle punkter={mskPunkter((id) => Boolean(INDHOLD[id]))} onVaelg={(id) => vaelgRegion(id as RegionId)} />
          ) : (
            <Krop
              punkter={infektionPunkter((id) => Boolean(INDHOLD[id]))}
              onVaelg={(id) => {
                if (blokFor(id) === "infektion" && INDHOLD[id]) vaelgRegion(id as RegionId);
              }}
            />
          )}
          <p className="lille">
            <kbd>G</kbd> gennemgang af røde flag og konflikter · <kbd>0</kbd> eksempel på beslutningsstøtten (ikke
            klinisk indhold)
          </p>
        </main>
      )}

      <footer className="bund">
        {/* Indholdsstatistik (punkter, UDKAST, kildetjek) hører til gennemgangen (G), ikke til konsultationen. */}
        {!indhold && <span>Ingen patientdata gemmes eller sendes. Genindlæsning rydder alt.</span>}
        {indhold && (
          <span className="genveje">
            <kbd>1</kbd>–<kbd>9</kbd> vælg · <kbd>↑</kbd>
            <kbd>↓</kbd> felt · <kbd>⏎</kbd> næste (ikke fritekst) · <kbd>N</kbd> normal · {indhold.standardforloeb && (
              <>
                <kbd>S</kbd> standardforløb · <kbd>G</kbd> godkend forudfyldte ·{" "}
              </>
            )}<kbd>V</kbd>/<kbd>P</kbd> på punkt til notat · <kbd>D</kbd> diagnoseforslag · <kbd>A</kbd> tag planforslag · <kbd>Ctrl</kbd>
            <kbd>⏎</kbd> kopiér
          </span>
        )}
      </footer>
    </div>
  );
}
