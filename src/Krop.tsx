import { useState } from "react";

// Generisk, klikbar kropsoversigt set forfra. Bruges af bevægeapparatet og kan genbruges af andre
// blokke med egne punkter. Ingen klinisk tekst her: punkter, navne og placering kommer udefra.
// Etiketterne er almindelige knapper (Tab + Enter); prikkerne på kroppen kan klikkes med musen.

export const KROP_BREDDE = 360;
export const KROP_HOEJDE = 400;
/** x, hvor etikettens streg ender (lige uden for kroppen). */
const ETIKET_X = { venstre: 92, hoejre: 268 } as const;

/** Kroppens omrids som én lukket, spejlsymmetrisk kurve (ca. 8 hovedlængder, let spredte arme og ben). */
const KONTUR =
  "M180 15C182.5 15 185.2 15.4 187.4 16.6C189.6 17.8 191.8 19.7 193.2 22C194.6 24.3 195.4 27.5 195.8 30.5C196.2 33.5 196 36.8 195.6 40C195.2 43.2 194.4 46.9 193.2 50C192 53.1 189.4 56.2 188.6 58.5C187.9 60.5 188.3 62.1 188.4 64C188.5 65.9 188 68.1 189.4 70C190.8 71.9 193.7 74.1 197 75.5C200.4 77 206.2 77.8 210 79C213.8 80.2 217.2 80.8 220 83C222.8 85.2 225.1 88.2 226.5 92C227.9 95.8 228.2 101 228.5 106C228.8 111 228.3 116.7 228.6 122C228.8 127.3 229.3 133 230 138C230.7 143 232.1 147 233 152C233.9 157 234.9 162.7 235.5 168C236.1 173.3 236.2 179.2 236.6 184C237 188.8 237.4 193.3 238.2 197C239 200.5 240.6 202.7 241.4 206C242.2 209.3 242.8 213.2 243 217C243.2 220.8 243.1 225.4 242.6 229C242.1 232.6 241 237 240 238.5C239.3 239.6 237.3 239.1 236.6 238C235.7 236.4 235.1 231.7 234.4 229C233.7 226.3 233.3 223.4 232.6 222C232.1 221 230.6 221.5 230 220.5C229.3 219.3 228.5 217.2 228.2 215C227.9 212.6 227.8 209 228 206C228.2 203 229.5 200.5 229.4 197C229.3 193 228.6 187.2 227.6 182C226.6 176.8 224.6 171.2 223.4 166C222.2 160.8 221.2 156 220.4 151C219.6 146 219.1 141.2 218.4 136C217.7 130.8 216.8 125 216 120C215.2 115 214.2 106.3 213.6 106C213 105.7 212.9 113.4 212.4 118C211.8 123 210.8 130.3 210 136C209.2 141.7 207.8 147 207.4 152C207 157 206.9 161.2 207.4 166C207.9 170.8 209.5 176 210.6 181C211.7 186 213 190.8 213.8 196C214.6 201.2 215 206 215.2 212C215.4 218 215.4 225.3 215.1 232C214.7 238.7 213.9 245.7 213 252C212.1 258.3 210.4 264.7 209.6 270C208.8 275.3 208.1 279.5 208 284C207.9 288.5 208.5 292.5 209 297C209.5 301.5 211 305.8 211.2 311C211.5 316.2 211.2 322.2 210.4 328C209.6 333.8 207.6 340.8 206.6 346C205.7 350.9 204.5 355.5 204.4 359C204.3 362.1 204.8 364.4 206 367C207.1 369.6 210.3 372.4 211.5 374.5C212.5 376.2 213.9 378.3 213.3 379.5C212.7 380.7 210.1 381.5 207.8 381.8C205.5 382.2 201.3 382.2 199.3 381.6C197.5 381 196.3 379.8 195.8 378C195.3 375.7 195.9 371.5 195.8 368C195.7 364.5 195.6 361.2 195.3 357C194.9 352.3 194.4 345.8 193.5 340C192.7 334.2 190.8 327.3 190.1 322C189.5 316.7 189.4 312.7 189.5 308C189.6 303.3 190.7 298.3 190.9 294C191.1 289.7 191.1 286.5 190.7 282C190.4 277.3 189.6 272.1 188.8 266C188 259.7 186.7 251.3 185.6 244C184.6 236.7 183.4 228 182.4 222C181.6 216.7 180.8 208 180 208C179.2 208 178.4 216.7 177.6 222C176.6 228 175.4 236.7 174.4 244C173.3 251.3 172 259.7 171.2 266C170.4 272.1 169.6 277.3 169.3 282C168.9 286.5 168.9 289.7 169.1 294C169.3 298.3 170.4 303.3 170.5 308C170.6 312.7 170.5 316.7 169.9 322C169.2 327.3 167.3 334.2 166.5 340C165.6 345.8 165.1 352.3 164.7 357C164.4 361.2 164.3 364.5 164.2 368C164.1 371.5 164.7 375.7 164.2 378C163.7 379.8 162.5 381 160.7 381.6C158.7 382.2 154.5 382.2 152.2 381.8C149.9 381.5 147.3 380.7 146.7 379.5C146.1 378.3 147.5 376.2 148.5 374.5C149.7 372.4 152.9 369.6 154 367C155.2 364.4 155.7 362.1 155.6 359C155.5 355.5 154.3 350.9 153.4 346C152.4 340.8 150.4 333.8 149.6 328C148.8 322.2 148.5 316.2 148.8 311C149 305.8 150.5 301.5 151 297C151.5 292.5 152.1 288.5 152 284C151.9 279.5 151.2 275.3 150.4 270C149.6 264.7 147.9 258.3 147 252C146.1 245.7 145.3 238.7 144.9 232C144.6 225.3 144.6 218 144.8 212C145 206 145.4 201.2 146.2 196C147 190.8 148.3 186 149.4 181C150.5 176 152.1 170.8 152.6 166C153.1 161.2 153 157 152.6 152C152.2 147 150.8 141.7 150 136C149.2 130.3 148.2 123 147.6 118C147.1 113.4 147 105.7 146.4 106C145.8 106.3 144.8 115 144 120C143.2 125 142.3 130.8 141.6 136C140.9 141.2 140.4 146 139.6 151C138.8 156 137.8 160.8 136.6 166C135.4 171.2 133.4 176.8 132.4 182C131.4 187.2 130.7 193 130.6 197C130.5 200.5 131.8 203 132 206C132.2 209 132.1 212.6 131.8 215C131.5 217.2 130.7 219.3 130 220.5C129.4 221.5 127.9 221 127.4 222C126.7 223.4 126.3 226.3 125.6 229C124.9 231.7 124.3 236.4 123.4 238C122.7 239.1 120.7 239.6 120 238.5C119 237 117.9 232.6 117.4 229C116.9 225.4 116.8 220.8 117 217C117.2 213.2 117.8 209.3 118.6 206C119.4 202.7 121 200.5 121.8 197C122.6 193.3 123 188.8 123.4 184C123.9 179.2 123.9 173.3 124.5 168C125.1 162.7 126.1 157 127 152C127.9 147 129.3 143 130 138C130.7 133 131.2 127.3 131.4 122C131.7 116.7 131.2 111 131.5 106C131.8 101 132.1 95.8 133.5 92C134.9 88.2 137.2 85.2 140 83C142.8 80.8 146.2 80.2 150 79C153.8 77.8 159.6 77 163 75.5C166.3 74.1 169.2 71.9 170.6 70C172 68.1 171.5 65.9 171.6 64C171.7 62.1 172.1 60.5 171.4 58.5C170.6 56.2 168 53.1 166.8 50C165.6 46.9 164.8 43.2 164.4 40C164 36.8 163.8 33.5 164.2 30.5C164.6 27.5 165.4 24.3 166.8 22C168.2 19.7 170.4 17.8 172.6 16.6C174.8 15.4 177.5 15 180 15Z";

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
  /** Tegn lændehvirvlerne (bevægeapparatet), så lænderyg ikke læses som mave. */
  rygsoejle?: boolean;
  /** Valgt punkt, som fremhæves (valgfrit). */
  aktiv?: string;
};

export function Krop({ punkter, onVaelg, aktiv, rygsoejle }: Props) {
  const [over, setOver] = useState<string>();
  const klasser = (p: KropPunkt, ...ekstra: string[]) =>
    [...ekstra, over === p.id || aktiv === p.id ? "over" : "", p.uden ? "uden" : ""].filter(Boolean).join(" ");
  const hover = (id: string) => ({ onMouseEnter: () => setOver(id), onMouseLeave: () => setOver(undefined) });

  return (
    <div className="krop" style={{ aspectRatio: `${KROP_BREDDE} / ${KROP_HOEJDE}` }}>
      <svg viewBox={`0 0 ${KROP_BREDDE} ${KROP_HOEJDE}`} aria-hidden="true">
        <defs>
          {/* Lys fra oven: kroppen toner svagt ud mod fødderne. */}
          <linearGradient id="kropTone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="kropToneTop" />
            <stop offset="1" className="kropToneBund" />
          </linearGradient>
        </defs>
        <path className="kropForm" d={KONTUR} fill="url(#kropTone)" />
        <g className="kropLinjer">
          {/* Få, diskrete linjer: kraveben, brystmuskler og lyske. */}
          <path d="M184 83 Q197 77 213 81 M176 83 Q163 77 147 81" />
          <path d="M183 118 Q199 124 210 108 M177 118 Q161 124 150 108" />
          <path d="M208 190 Q199 202 187 210 M152 190 Q161 202 173 210" />
          {!rygsoejle && <path d="M180 128 V160" />}
        </g>
        {rygsoejle && (
          <g className="kropRyg">
            {/* Lændehvirvlerne: viser, at punktet er ryggen, selv om kroppen ses forfra. */}
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <rect x={169 - i * 0.5} y={148.6 + i * 10} width={22 + i} height="2.4" rx="1.2" />
                <rect x={175 - i * 0.4} y={146.5 + i * 10} width={10 + i * 0.8} height="7" rx="2" />
              </g>
            ))}
          </g>
        )}
        {punkter.map((p) => {
          const xs = p.punkter.map((q) => q.x);
          const fra = p.etiket.side === "venstre" ? Math.min(...xs) : Math.max(...xs);
          return (
            <g key={p.id} className={klasser(p, "kropPunkt")} onClick={() => onVaelg(p.id)} {...hover(p.id)}>
              <line x1={fra} y1={p.etiket.y} x2={ETIKET_X[p.etiket.side]} y2={p.etiket.y} className="streg" />
              {p.punkter.map((q) => (
                <g key={`${q.x}-${q.y}`}>
                  <circle cx={q.x} cy={q.y} r="9.5" className="glorie" />
                  <circle cx={q.x} cy={q.y} r="5.5" className="prik" />
                </g>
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
