export type KopiStatus = "" | "ok" | "fejl";

type Props = { tekst: string; status: KopiStatus; onKopier: () => void; antalForudfyldte: number; onGodkend: () => void };

export function Notat({ tekst, status, onKopier, antalForudfyldte, onGodkend }: Props) {
  return (
    <div className="notat">
      <div className="notatTop">
        <h2>Notat</h2>
        <span className="notatHandling">
          {status === "ok" && <span role="status">Kopieret</span>}
          {status === "fejl" && (
            <span role="status" className="fejl">
              Kopiering afvist af browseren – markér teksten og kopiér manuelt
            </span>
          )}
          <button className="kopier" onClick={onKopier} disabled={!tekst}>
            Kopiér <kbd>Ctrl</kbd>
            <kbd>⏎</kbd>
          </button>
        </span>
      </div>
      {antalForudfyldte > 0 && (
        <p className="ikkeGodkendt" role="status">
          {antalForudfyldte} forudfyldte fund er ikke med i notatet.
          <button className="fortryd" onMouseDown={(event) => event.preventDefault()} onClick={onGodkend}>
            Godkend alle <kbd>G</kbd>
          </button>
        </p>
      )}
      {tekst ? (
        <pre className="notatTekst" aria-label="Notat">
          {tekst}
        </pre>
      ) : (
        <p className="tom">Tomt. Notatet indeholder kun det, du aktivt vælger.</p>
      )}
    </div>
  );
}
