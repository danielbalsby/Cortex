import { useState } from "react";

// Generisk, klikbar kropsoversigt set forfra. Bruges af bevægeapparatet og kan genbruges af andre
// blokke med egne punkter. Ingen klinisk tekst her: punkter, navne og placering kommer udefra.
// Etiketterne er almindelige knapper (Tab + Enter); prikkerne på kroppen kan klikkes med musen.

export const KROP_BREDDE = 360;
export const KROP_HOEJDE = 400;
/** x, hvor etikettens streg ender (lige uden for kroppen). */
const ETIKET_X = { venstre: 92, hoejre: 268 } as const;

export type KropPunkt = {
  id: string;
  navn: string;
  /** Vises som tastaturgenvej på etiketten. Selve tasten håndteres af den, der bruger komponenten. */
  tast?: string;
  /** Ét punkt, eller to ved bilaterale regioner. Koordinater i viewBox 0 0 360 400. */
  punkter: { x: number; y: number }[];
  etiket: { side: "venstre" | "hoejre"; y: number };
  /** Ingen indhold endnu: vises nedtonet. */
  uden?: boolean;
};

type Props = {
  punkter: KropPunkt[];
  onVaelg: (id: string) => void;
  /** Valgt punkt, som fremhæves (valgfrit). */
  aktiv?: string;
};

export function Krop({ punkter, onVaelg, aktiv }: Props) {
  const [over, setOver] = useState<string>();
  const klasser = (p: KropPunkt, ...ekstra: string[]) =>
    [...ekstra, over === p.id || aktiv === p.id ? "over" : "", p.uden ? "uden" : ""].filter(Boolean).join(" ");
  const hover = (id: string) => ({ onMouseEnter: () => setOver(id), onMouseLeave: () => setOver(undefined) });

  return (
    <div className="krop" style={{ aspectRatio: `${KROP_BREDDE} / ${KROP_HOEJDE}` }}>
      <svg viewBox={`0 0 ${KROP_BREDDE} ${KROP_HOEJDE}`} aria-hidden="true">
        <g className="kropForm">
          <circle cx="180" cy="38" r="19" />
          <path d="M180 56 V72" className="lem" style={{ strokeWidth: 12 }} />
          <path d="M150 74 H210 Q218 74 218 84 L210 188 Q208 198 198 198 H162 Q152 198 150 188 L142 84 Q142 74 150 74 Z" />
          <path d="M148 86 L137 150 L132 212" className="lem" />
          <path d="M212 86 L223 150 L228 212" className="lem" />
          <path d="M168 196 L164 282 L162 362 L152 370" className="lem" style={{ strokeWidth: 16 }} />
          <path d="M192 196 L196 282 L198 362 L208 370" className="lem" style={{ strokeWidth: 16 }} />
        </g>
        {punkter.map((p) => {
          const xs = p.punkter.map((q) => q.x);
          const fra = p.etiket.side === "venstre" ? Math.min(...xs) : Math.max(...xs);
          return (
            <g key={p.id} className={klasser(p, "kropPunkt")} onClick={() => onVaelg(p.id)} {...hover(p.id)}>
              <line x1={fra} y1={p.etiket.y} x2={ETIKET_X[p.etiket.side]} y2={p.etiket.y} className="streg" />
              {p.punkter.map((q) => (
                <circle key={`${q.x}-${q.y}`} cx={q.x} cy={q.y} r="9" />
              ))}
            </g>
          );
        })}
      </svg>
      {punkter.map((p) => (
        <button
          key={p.id}
          className={klasser(p, "kropEtiket", p.etiket.side)}
          style={{
            top: `${(p.etiket.y / KROP_HOEJDE) * 100}%`,
            ...(p.etiket.side === "venstre"
              ? { right: `${((KROP_BREDDE - ETIKET_X.venstre) / KROP_BREDDE) * 100}%` }
              : { left: `${(ETIKET_X.hoejre / KROP_BREDDE) * 100}%` })
          }}
          onClick={() => onVaelg(p.id)}
          onFocus={() => setOver(p.id)}
          onBlur={() => setOver(undefined)}
          title={p.uden ? "Ingen indhold endnu" : undefined}
          {...hover(p.id)}
        >
          {p.tast && <kbd>{p.tast}</kbd>} {p.navn}
        </button>
      ))}
    </div>
  );
}
