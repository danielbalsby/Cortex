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
          {/* Én sammenhængende kontur, spejlsymmetrisk, ca. 8 hovedlængder. Prikkernes placering
              (skulder 84, albue 150, knæ 282, ankel 362) passer til konturen og må ikke flyttes. */}
          <ellipse cx="180" cy="37" rx="16" ry="21" />
          <path d="M189 54 C189 62 190 67 193 70 C200 74 210 75 218 79 C228 82 233 92 232 105 C232 120 232 136 231 148 C233 163 236 182 236 200 C239 210 239 222 234 231 C230 236 224 234 223 226 C222 216 223 208 224 201 C222 184 219 165 217 152 C216 138 215 124 211 110 C208 126 202 142 201 160 C201 174 208 186 210 201 C212 226 207 256 203 272 C202 280 203 289 202 297 C207 316 205 340 201 356 C201 364 204 368 209 372 C213 375 212 380 205 380 C199 380 194 380 192 378 C192 372 193 366 193 358 C189 338 187 316 189 297 C190 289 189 280 188 272 C186 250 184 226 180 209 C176 226 174 250 172 272 C171 280 170 289 171 297 C173 316 171 338 167 358 C167 366 168 372 168 378 C166 380 161 380 155 380 C148 380 147 375 151 372 C156 368 159 364 159 356 C155 340 153 316 158 297 C157 289 158 280 157 272 C153 256 148 226 150 201 C152 186 159 174 159 160 C158 142 152 126 149 110 C145 124 144 138 143 152 C141 165 138 184 136 201 C137 208 138 216 137 226 C136 234 130 236 126 231 C121 222 121 210 124 200 C124 182 127 163 129 148 C128 136 128 120 128 105 C127 92 132 82 142 79 C150 75 160 74 167 70 C170 67 171 62 171 54 Z" />
          <g className="kropLinjer">
            {/* Få, diskrete anatomiske linjer: kraveben, brystmuskler, linea alba og lyske. */}
            <path d="M183 85 Q196 80 211 82 M177 85 Q164 80 149 82" />
            <path d="M181 119 Q195 126 207 111 M179 119 Q165 126 153 111" />
            <path d="M180 128 V170" />
            <path d="M206 192 Q196 200 184 210 M154 192 Q164 200 176 210" />
          </g>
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
