import type { Region } from "./typer";

// LUNGER / NEDRE LUFTVEJSINFEKTION  (infektionsblokken)
//
// Sådan retter du: se vejledningen øverst i knae.ts – opbygningen er den samme.
//
// Andet udsnit af infektionsblokken (2026-12-14), bygget som hals.ts. Bevidst kort: det hyppige
// forløb (akut bronkitis → ingen antibiotika; pneumoni → CRB-65, CRP, penicillin V; KOL-
// eksacerbation → prednisolon/amoxicillin) og de få ting, der ikke må overses.
//
// Alt nedenfor er UDKAST skrevet 2026-12-14 ud fra de anførte kilder, som alle er åbnet og læst
// den dag. Kun du sætter status: "GODKENDT".
//
// CRB-65 tælles af Cortex (som Centor, Daniels valg 2026-12-11). Kilderne er uenige om
// respirationsfrekvensen (DSAM og Region H > 30/min; Lægehåndbogen ≥ 30/min), så scoren tælles
// efter begge. CRB-65 er til voksne: frekvens, blodtryk og alder vises kun for voksne, så scoren
// aldrig bliver komplet for et barn.
//
// Planforslag (A) gives kun, hvor kilderne er enige. Fx foreslås antibiotika ved KOL-eksacerbation
// kun, når alle tre kriterier er til stede (Region H); Lægehåndbogen nøjes med to af tre. Begge
// står i konflikten.

export const lunger: Region = {
  id: "lunger",
  navn: "Lunger",

  grupper: [
    {
      id: "anamnese",
      titel: "Anamnese",
      felter: [
        {
          // Styrer dosisforslag, børnenes faretegn og om CRB-65-felterne vises. Ikke i notatet.
          id: "patient",
          label: "Patient",
          type: "enkelt",
          kunTilFlag: true,
          hjaelp:
            "Voksen = over 40 kg eller over 12 år (Region H 2025). Børn under 3 mdr. med tegn på pneumoni: akut pædiatrisk vurdering (DSAM 2024)",
          valg: [
            { id: "voksen", label: "Voksen", notat: "Voksen." },
            { id: "barn", label: "Barn ≥ 3 mdr", notat: "Barn." },
            { id: "spaed", label: "Barn < 3 mdr", notat: "Barn under 3 måneder." }
          ]
        },
        {
          id: "alder",
          label: "Alder",
          type: "enkelt",
          kunTilFlag: true,
          visHvis: [{ felt: "patient", er: "voksen" }],
          hjaelp: "≥ 65 år er et CRB-65-kriterium. Rygere over 40 år: kontrol efter ca. 6 uger (DSAM 2024, Lægehåndbogen 2026)",
          valg: [
            { id: "under40", label: "< 40", notat: "Under 40 år." },
            { id: "40til64", label: "40–64", notat: "40–64 år." },
            { id: "65plus", label: "≥ 65", notat: "65 år eller derover." }
          ]
        },
        {
          id: "baggrund",
          label: "Baggrund",
          type: "flere",
          valg: [
            { id: "ingen", label: "Ingen", alene: true, notat: "Ikke kendt KOL, ikke ryger." },
            { id: "kol", label: "Kendt KOL", notat: "Kendt KOL." },
            { id: "ryger", label: "Ryger/tidl. ryger", notat: "Ryger eller tidligere ryger." }
          ]
        },
        {
          id: "varighed",
          label: "Varighed",
          type: "enkelt",
          hjaelp: "Akut bronkitis: hosten varer ca. 3 uger hos de fleste, mindst 1 måned hos hver fjerde (Lægehåndbogen 2026)",
          valg: [
            { id: "under1", label: "< 1 uge", notat: "Symptomer i under 1 uge." },
            { id: "uger", label: "1–4 uger", notat: "Symptomer i 1–4 uger." },
            { id: "over4", label: "> 4 uger", notat: "Symptomer i over 4 uger." }
          ]
        },
        {
          id: "symptomer",
          label: "Symptomer",
          type: "flere",
          hjaelp:
            "KOL-eksacerbation: øget dyspnø, øget ekspektorat og purulent ekspektorat er kriterierne for antibiotika (Region H 2025, Lægehåndbogen 2026). Purulent ekspektorat alene er ikke tegn på bakteriel infektion (DSAM 2024)",
          valg: [
            { id: "hoste", label: "Hoste", notat: "Hoste." },
            { id: "dyspnoe", label: "Øget dyspnø", notat: "Øget dyspnø." },
            { id: "ekspektorat", label: "Øget ekspektorat", notat: "Øget ekspektorat." },
            { id: "purulent", label: "Purulent ekspektorat", notat: "Purulent ekspektorat." },
            { id: "pleura", label: "Smerter ved inspiration", notat: "Smerter ved inspiration." },
            { id: "hvaesen", label: "Hvæsen/piben", notat: "Hvæsen/piben." }
          ]
        },
        {
          id: "feber",
          label: "Feber",
          type: "enkelt",
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen feber." },
            { id: "ja", label: "> 38,0", notat: "Feber > 38,0 °C." }
          ]
        },
        {
          id: "allergi",
          label: "Penicillinallergi",
          type: "enkelt",
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen kendt penicillinallergi." },
            { id: "ja", label: "Ja", notat: "Penicillinallergi." }
          ]
        },
        {
          id: "roedeflag",
          label: "Alarm",
          type: "flere",
          valg: [
            // Lægens registrering af de spurgte symptomer. Fremhæver eller skjuler ingen flag: de vises altid.
            { id: "ingen", label: "Ingen", alene: true, notat: "Ingen konfusion, hviledyspnø, cyanose, hæmoptyse eller indtrækninger." },
            { id: "konfusion", label: "Konfusion", notat: "Konfus." },
            { id: "hviledyspnoe", label: "Hviledyspnø", notat: "Hviledyspnø." },
            { id: "cyanose", label: "Cyanose", notat: "Cyanose." },
            { id: "haemoptyse", label: "Hæmoptyse", notat: "Hæmoptyse." },
            { id: "indtraekninger", label: "Indtrækninger/apnø", notat: "Indtrækninger eller apnø." }
          ]
        },
        {
          id: "anamnese-tekst",
          label: "Supplerende",
          type: "tekst",
          pladsholder: "Kort supplerende anamnese (ingen navn/CPR)"
        }
      ]
    },
    {
      id: "objektivt",
      titel: "Objektivt",
      felter: [
        {
          id: "almen",
          label: "Almentilstand",
          type: "enkelt",
          valg: [
            { id: "upaavirket", label: "Upåvirket", notat: "Upåvirket almentilstand." },
            { id: "paavirket", label: "Påvirket", notat: "Påvirket almentilstand." }
          ]
        },
        {
          id: "rf",
          label: "Resp.frekvens",
          type: "enkelt",
          visHvis: [{ felt: "patient", er: "voksen" }],
          hjaelp: "CRB-65-kriterium. DSAM og Region H: > 30/min; Lægehåndbogen: ≥ 30/min (DSAM 2024, Region H 2025, Lægehåndbogen 2026)",
          valg: [
            { id: "under30", label: "< 30", notat: "Respirationsfrekvens under 30/min." },
            { id: "lig30", label: "30", notat: "Respirationsfrekvens 30/min." },
            { id: "over30", label: "> 30", notat: "Respirationsfrekvens over 30/min." }
          ]
        },
        {
          id: "bt",
          label: "Blodtryk",
          type: "enkelt",
          visHvis: [{ felt: "patient", er: "voksen" }],
          hjaelp: "CRB-65: systolisk < 90 mmHg eller diastolisk ≤ 60 mmHg (DSAM 2024, Lægehåndbogen 2026)",
          valg: [
            { id: "normalt", label: "Normalt", notat: "Blodtryk normalt." },
            { id: "lavt", label: "Sys < 90 / dia ≤ 60", notat: "Systolisk BT < 90 eller diastolisk ≤ 60 mmHg." }
          ]
        },
        {
          id: "sat",
          label: "Saturation",
          type: "enkelt",
          hjaelp: "DSAM 2024: overvej indlæggelse ved < 93 % hos i øvrigt raske voksne. Lægehåndbogen 2026: bør indlægges ved < 92 % eller hviledyspnø. Børn: < 90 % er svær pneumoni (LH 2026)",
          valg: [
            { id: "93plus", label: "≥ 93 %", notat: "Saturation ≥ 93 %." },
            { id: "92", label: "92 %", notat: "Saturation 92 %." },
            { id: "under92", label: "< 92 %", notat: "Saturation < 92 %." }
          ]
        },
        {
          id: "stetoskopi",
          label: "Stetoskopi",
          type: "flere",
          valg: [
            { id: "normal", label: "Normal", alene: true, notat: "Normale respirationslyde." },
            { id: "krepitation", label: "Krepitation", notat: "Krepitation." },
            { id: "ronchi", label: "Ronchi/hvæsen", notat: "Ronchi." },
            { id: "daempning", label: "Dæmpning", notat: "Dæmpning ved perkussion." }
          ]
        },
        {
          id: "crp",
          label: "CRP",
          type: "enkelt",
          hjaelp: "< 20 taler stærkt imod bakteriel infektion; < 50 taler imod bakteriel pneumoni. Vent-og-se-grænserne er forskellige: se behandlingspunktet om CRP (DSAM 2024, Lægehåndbogen 2026, Region H 2025)",
          valg: [
            { id: "under20", label: "< 20", notat: "CRP < 20 mg/L." },
            { id: "20til49", label: "20–49", notat: "CRP 20–49 mg/L." },
            { id: "50til100", label: "50–100", notat: "CRP 50–100 mg/L." },
            { id: "over100", label: "> 100", notat: "CRP > 100 mg/L." }
          ]
        },
        {
          id: "objektivt-tekst",
          label: "Supplerende",
          type: "tekst",
          pladsholder: "Fx temperatur, puls (ingen navn/CPR)"
        }
      ]
    }
  ],

  notat: [
    { overskrift: "S", felter: ["baggrund", "varighed", "symptomer", "feber", "allergi", "roedeflag", "anamnese-tekst"] },
    { overskrift: "O", felter: ["almen", "rf", "bt", "sat", "stetoskopi", "crp", "objektivt-tekst"] }
  ],

  kilder: [
    {
      id: "dsam-luftveje-nedre",
      udgiver: "DSAM",
      dansk: true,
      titel: "Akutte luftvejsinfektioner – diagnostik og behandling (2. udgave), afsnit Akutte nedre luftvejsinfektioner s. 28–35 og CRP s. 37–38",
      aar: 2024,
      url: "https://content.dsam.dk/guides/vejlednings-pdf/k9-6733754-akutte-luftvejsinfektioner---indhold-final.pdf",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "rh-antibiotika-nedre",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Antibiotikavejledning for primærsektoren (opdateret 25.11.2025), Akut opblussen af KOL og Pneumoni s. 7",
      aar: 2025,
      url: "https://www.sundhed.dk/content/cms/21/103521_20251125-antibiotikavejledning-for-primrsektoren.pdf",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-pneumoni",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Lungebetændelse",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/lunger/tilstande-og-sygdomme/infektioner/lungebetaendelse/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-pneumoni-boern",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Lungebetændelse hos børn",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/paediatri/tilstande-og-sygdomme/lunger-og-luftveje/lungebetaendelse-hos-boern/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-bronkitis",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Bronkitis, akut",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/lunger/tilstande-og-sygdomme/infektioner/bronkitis-akut/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-kol",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "KOL, afsnit Behandling af eksacerbationer og Henvisning",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/lunger/tilstande-og-sygdomme/obstruktive-lungesygdomme/kol/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-lungeemboli",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Lungeemboli",
      aar: 2022,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/lunger/tilstande-og-sygdomme/hjertekar/lungeemboli/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "rh-kol",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Forløbsbeskrivelse: KOL (eksacerbation, henvisning, telefonisk rådgivning)",
      aar: 2022,
      url: "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/hovedstaden/almen-praksis/patientbehandling/patientforloeb/forloebsbeskrivelser-icpc/r-luftveje/kol",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "rh-lungekraeft",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Forløbsbeskrivelse: Lungekræft (alarmsymptomer og pakkeforløb)",
      aar: 2022,
      url: "https://sundhed.dk/sundhedsfaglig/information-til-praksis/hovedstaden/almen-praksis/patientbehandling/patientforloeb/forloebsbeskrivelser-icpc/r-luftveje/lungekraeft",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "sst-lungesygdomme",
      udgiver: "SST",
      dansk: true,
      titel: "Specialevejledning for intern medicin: lungesygdomme (afsnit Praksisområdet)",
      aar: 2026,
      url: "https://www.sst.dk/media/hejhgjfw/specialevejledning-for-intern-medicin-lungesygdomme-august-2026.pdf",
      sidstTjekket: "2026-12-14"
    }
  ],

  // CRB-65 tælles af Cortex: ren sammenlægning af kildernes egne kriterier (1 point hver).
  // Respirationsfrekvensen er defineret forskelligt, så scoren tælles efter begge og vises begge,
  // når de giver forskellige tal. Skrives i O:, når alle fire kriterier er vurderet.
  score: {
    navn: "CRB-65",
    notatAfsnit: "O",
    varianter: [
      {
        id: "dsam-rh",
        navn: "DSAM/Region H RF > 30",
        kilder: ["dsam-luftveje-nedre", "rh-antibiotika-nedre"],
        kriterier: [
          { label: "Konfusion", felt: "roedeflag", hvis: [[{ felt: "roedeflag", er: "konfusion" }]] },
          { label: "Respirationsfrekvens", felt: "rf", hvis: [[{ felt: "rf", er: "over30" }]] },
          { label: "Blodtryk", felt: "bt", hvis: [[{ felt: "bt", er: "lavt" }]] },
          { label: "Alder ≥ 65", felt: "alder", hvis: [[{ felt: "alder", er: "65plus" }]] }
        ]
      },
      {
        id: "lh",
        navn: "LH RF ≥ 30",
        kilder: ["lh-pneumoni"],
        kriterier: [
          { label: "Konfusion", felt: "roedeflag", hvis: [[{ felt: "roedeflag", er: "konfusion" }]] },
          { label: "Respirationsfrekvens", felt: "rf", hvis: [[{ felt: "rf", er: "lig30" }], [{ felt: "rf", er: "over30" }]] },
          { label: "Blodtryk", felt: "bt", hvis: [[{ felt: "bt", er: "lavt" }]] },
          { label: "Alder ≥ 65", felt: "alder", hvis: [[{ felt: "alder", er: "65plus" }]] }
        ]
      }
    ],
    trin: [
      { fra: 0, til: 1, tekst: "0–1: mild, behandles i almen praksis." },
      { fra: 2, til: 2, tekst: "2: overvej indlæggelse." },
      { fra: 3, til: 4, tekst: "3–4: svær, indlæggelse." }
    ],
    kilder: ["dsam-luftveje-nedre", "rh-antibiotika-nedre", "lh-pneumoni"],
    status: "UDKAST",
    konflikt: {
      beskrivelse:
        "Respirationsfrekvens: DSAM 2024 og Region Hovedstaden 2025 > 30/min; Lægehåndbogen 2026 ≥ 30/min. DSAM angiver dødelighed 1 % (0–1), 8 % (2) og 31 % (3–4). Lægehåndbogen bruger også CURB-65 med urinstof > 7 mM (ikke talt med her).",
      kilder: ["dsam-luftveje-nedre", "rh-antibiotika-nedre", "lh-pneumoni"]
    }
  },

  roedeFlag: [
    {
      id: "flag-svaer-pneumoni",
      tekst:
        "Mulig svær pneumoni eller sepsis: konfusion, takypnø, systolisk BT < 90 eller diastolisk ≤ 60 mmHg, perifer cyanose, tegn på septisk shock. Konfusion er ofte fremtrædende hos ældre.",
      handling: "CRB-65 3–4: indlæggelse. CRB-65 2: overvej indlæggelse.",
      kilder: ["dsam-luftveje-nedre", "lh-pneumoni", "rh-antibiotika-nedre"],
      status: "UDKAST",
      fremhaevHvis: [
        [{ felt: "roedeflag", er: "konfusion" }],
        [{ felt: "roedeflag", er: "cyanose" }],
        [{ felt: "rf", er: "lig30" }],
        [{ felt: "rf", er: "over30" }],
        [{ felt: "bt", er: "lavt" }]
      ]
    },
    {
      id: "flag-hypoxi",
      tekst: "Hypoxi eller hviledyspnø: saturation < 93 % hos i øvrigt raske voksne (DSAM); < 92 % eller hviledyspnø (Lægehåndbogen).",
      handling: "DSAM: overvej indlæggelse ved < 93 %. Lægehåndbogen: bør indlægges ved < 92 % eller hviledyspnø.",
      kilder: ["dsam-luftveje-nedre", "lh-pneumoni"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "sat", er: "92" }], [{ felt: "sat", er: "under92" }], [{ felt: "roedeflag", er: "hviledyspnoe" }]]
    },
    {
      id: "flag-boern",
      tekst:
        "Barn med faretegn: moderate til svære indtrækninger, apnø, cyanose, kapillærrespons > 3 sek., sløv/slap, saturation < 90 %. Takypnø: > 50/min ved 3–12 mdr., > 40/min hos ældre børn (DSAM). Under 3 måneder med tegn på pneumoni.",
      handling: "Under 3 måneder: akut vurdering på pædiatrisk afdeling. Hypoxæmi og svær pneumoni: indlæggelse.",
      kilder: ["dsam-luftveje-nedre", "lh-pneumoni-boern"],
      status: "UDKAST",
      fremhaevHvis: [
        [{ felt: "patient", er: "spaed" }],
        [{ felt: "roedeflag", er: "indtraekninger" }],
        [
          { felt: "patient", er: "barn" },
          { felt: "roedeflag", er: "cyanose" }
        ]
      ]
    },
    {
      id: "flag-lungeemboli",
      tekst:
        "Mulig lungeemboli: akut dyspnø, stikkende smerter ved vejrtrækning, hæmoptyse, takykardi og takypnø. Symptomer på DVT mangler hos mindst halvdelen. Kan være svær at skelne fra pneumoni.",
      handling: "Ved klinisk mistanke: akut indlæggelse.",
      kilder: ["lh-lungeemboli", "lh-pneumoni"],
      status: "UDKAST",
      fremhaevHvis: [
        [{ felt: "roedeflag", er: "haemoptyse" }],
        [
          { felt: "symptomer", er: "pleura" },
          { felt: "feber", er: "nej" }
        ]
      ]
    },
    {
      id: "flag-kol-indlaeggelse",
      tekst:
        "KOL-eksacerbation med indlæggelsesbehov: dyspnø i hvile, der påvirker evnen til at spise, drikke, gå rundt og sove; nyopstået cyanose eller perifere ødemer; manglende respons på behandling; nye arytmier; mistanke om pneumoni eller pneumothorax.",
      handling: "Indlæggelse.",
      kilder: ["lh-kol"],
      status: "UDKAST",
      fremhaevHvis: [
        [
          { felt: "baggrund", er: "kol" },
          { felt: "roedeflag", er: "hviledyspnoe" }
        ],
        [
          { felt: "baggrund", er: "kol" },
          { felt: "roedeflag", er: "cyanose" }
        ]
      ]
    },
    {
      id: "flag-lungekraeft",
      tekst:
        "Mulig lungekræft: hæmoptyse (uanset alder og rygning). Over 40 år med tobaksanamnese: hoste i over 4–6 uger, ændret hostemønster ved kronisk bronkitis, nytilkommen åndenød med unormal spirometri uden anden forklaring, stridor af ukendt årsag, træthed, vægttab. Pneumoni kan være et symptom.",
      handling: "Pakkeforløb: CT af thorax og øvre abdomen med kontrast inden for 7 kalenderdage. Specialistrådgivning hverdage 8–15: 3869 7753.",
      kilder: ["rh-lungekraeft"],
      status: "UDKAST",
      fremhaevHvis: [
        [{ felt: "roedeflag", er: "haemoptyse" }],
        [
          { felt: "varighed", er: "over4" },
          { felt: "baggrund", er: "ryger" },
          { felt: "alder", er: "40til64" }
        ],
        [
          { felt: "varighed", er: "over4" },
          { felt: "baggrund", er: "ryger" },
          { felt: "alder", er: "65plus" }
        ]
      ]
    }
  ],

  differentialdiagnoser: [
    {
      id: "diff-bronkitis",
      navn: "Akut bronkitis",
      kendetegn: [
        "Overvejende viral. Hoste, ofte efter forkølelse; upåvirket almentilstand, normal stetoskopi eller ronchi.",
        "Hosten varer ca. 3 uger hos de fleste og mindst 1 måned hos hver fjerde.",
        "Purulent ekspektorat er ikke tegn på bakteriel infektion.",
        "CRP < 20 taler imod pneumoni; CRP 20–50 i første uge, der normaliseres i anden uge, er typisk for virus."
      ],
      notat: "Akut bronkitis.",
      foreneligHvis: [[{ felt: "stetoskopi", er: "normal" }], [{ felt: "stetoskopi", er: "ronchi" }], [{ felt: "crp", er: "under20" }]],
      kilder: ["dsam-luftveje-nedre", "lh-bronkitis"],
      status: "UDKAST"
    },
    {
      id: "diff-pneumoni",
      navn: "Pneumoni",
      kendetegn: [
        "Klinisk diagnose hos voksne kræver alle tre: hoste og mindst ét andet symptom, påvirket almentilstand og mindst ét andet objektivt fund (DSAM).",
        "Fund: feber > 38,0, takypnø, krepitation, dæmpning, nedsat saturation, takykardi > 100, CRP ≥ 50.",
        "CRP < 50 taler imod behandlingskrævende bakteriel pneumoni; brug CRP < 24 timer fra debut med forsigtighed.",
        "Røntgen ved diagnostisk usikkerhed, behandlingssvigt eller langvarigt forløb."
      ],
      notat: "Pneumoni.",
      foreneligHvis: [
        [
          { felt: "almen", er: "paavirket" },
          { felt: "stetoskopi", er: "krepitation" }
        ],
        [
          { felt: "almen", er: "paavirket" },
          { felt: "stetoskopi", er: "daempning" }
        ],
        [{ felt: "crp", er: "50til100" }],
        [{ felt: "crp", er: "over100" }]
      ],
      kilder: ["dsam-luftveje-nedre", "lh-pneumoni", "rh-antibiotika-nedre"],
      status: "UDKAST"
    },
    {
      id: "diff-mycoplasma",
      navn: "Atypisk pneumoni (mycoplasma)",
      kendetegn: [
        "CRP 20–40 efter over en uges sygdom kan ses ved atypisk pneumoni.",
        "Børn: sjælden under 5 år; overvej ved symptomer i over ca. 6 dage, manglende effekt af penicillin, lav CRP, hoste i familien.",
        "PCR for mycoplasma er sjældent indiceret i almen praksis (DSAM) og skelner ikke bærertilstand fra infektion (LH)."
      ],
      notat: "Mulig atypisk pneumoni.",
      foreneligHvis: [
        [
          { felt: "varighed", er: "uger" },
          { felt: "crp", er: "20til49" }
        ]
      ],
      kilder: ["lh-pneumoni", "lh-pneumoni-boern", "dsam-luftveje-nedre"],
      status: "UDKAST"
    },
    {
      id: "diff-kol",
      navn: "KOL-eksacerbation",
      kendetegn: [
        "Pludselig forværring af dyspnø, hoste og/eller ekspektorat ud over den daglige variation.",
        "Antibiotikakriterier: øget dyspnø, øget ekspektorat og purulent ekspektorat (se konflikten under amoxicillin). Feber og forhøjet CRP styrker indikationen (LH).",
        "Overvej, om det er en egentlig pneumoni."
      ],
      notat: "KOL-eksacerbation.",
      foreneligHvis: [[{ felt: "baggrund", er: "kol" }]],
      kilder: ["lh-kol", "rh-kol", "rh-antibiotika-nedre"],
      status: "UDKAST"
    },
    {
      id: "diff-lungekraeft",
      navn: "Lungekræft",
      kendetegn: [
        "Oftest afebril, men kan være svær at skelne fra pneumoni i den akutte fase.",
        "Alarmsymptomer: se Obs diagnoser."
      ],
      notat: "Obs lungekræft.",
      foreneligHvis: [
        [{ felt: "roedeflag", er: "haemoptyse" }],
        [
          { felt: "varighed", er: "over4" },
          { felt: "baggrund", er: "ryger" }
        ]
      ],
      kilder: ["lh-pneumoni", "rh-lungekraeft"],
      status: "UDKAST"
    },
    {
      id: "diff-lungeemboli",
      navn: "Lungeemboli",
      kendetegn: [
        "Akut dyspnø og stikkende smerter ved vejrtrækning; hoste hos 30–50 %, hæmoptyse hos 15–30 %.",
        "Kan se upåvirket ud. DVT-symptomer mangler hos mindst halvdelen."
      ],
      notat: "Obs lungeemboli.",
      kilder: ["lh-lungeemboli", "lh-pneumoni"],
      status: "UDKAST"
    },
    {
      id: "diff-hjertesvigt",
      navn: "Hjertesvigt",
      kendetegn: ["Dyspnø i fokus, afebril, CRP normal eller let forhøjet."],
      notat: "Obs hjertesvigt.",
      foreneligHvis: [
        [
          { felt: "symptomer", er: "dyspnoe" },
          { felt: "feber", er: "nej" },
          { felt: "crp", er: "under20" }
        ]
      ],
      kilder: ["lh-pneumoni"],
      status: "UDKAST"
    }
  ],

  behandling: [
    {
      id: "beh-bronkitis",
      tekst:
        "Akut bronkitis: ingen antibiotika (forkorter ikke forløbet). Symptomatisk, evt. paracetamol; hostestillende midler anbefales ikke. Fortæl, at hosten kan vare længe.",
      notat: "Ingen antibiotika. Informeret om, at hosten kan vare flere uger.",
      gaelderFor: ["diff-bronkitis"],
      forslagVed: ["diff-bronkitis"],
      kilder: ["dsam-luftveje-nedre", "lh-bronkitis"],
      status: "UDKAST"
    },
    {
      id: "beh-beta2",
      tekst: "β2-agonist kun ved hvæsen/piben eller ronchi; ingen effekt på hoste uden obstruktion.",
      notat: "β2-agonist ved behov.",
      gaelderFor: ["diff-bronkitis"],
      forslagVed: ["diff-bronkitis"],
      foreslaaHvis: [[{ felt: "symptomer", er: "hvaesen" }], [{ felt: "stetoskopi", er: "ronchi" }]],
      kilder: ["dsam-luftveje-nedre", "lh-bronkitis"],
      status: "UDKAST"
    },
    {
      id: "beh-hoste-4-uger",
      tekst: "Hoste i over 4 uger: se patienten igen og udred for anden årsag (astma, KOL, lungekræft, bronkiektasier). Rygestop anbefales.",
      notat: "Hoste > 4 uger: udredning for anden årsag.",
      gaelderFor: ["diff-bronkitis"],
      forslagVed: ["diff-bronkitis"],
      foreslaaHvis: [[{ felt: "varighed", er: "over4" }]],
      kilder: ["lh-bronkitis"],
      status: "UDKAST"
    },
    {
      id: "beh-crp",
      tekst:
        "CRP: < 20 taler stærkt imod bakteriel infektion. < 50 taler imod behandlingskrævende bakteriel pneumoni; > 50 kan antibiotika overvejes (DSAM). Se konflikten for vent-og-se.",
      notat: "CRP vurderet.",
      gaelderFor: ["diff-pneumoni", "diff-bronkitis"],
      kilder: ["dsam-luftveje-nedre", "lh-pneumoni", "rh-antibiotika-nedre"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "DSAM 2024: vent-og-se-recept kan overvejes ved CRP 50–75 hos en ikke akut medtaget patient. Lægehåndbogen 2026 (ambulant): < 20 ingen antibiotika, 20–100 overvej vent-og-se, > 100 tilbyd antibiotika. Region Hovedstaden 2025: ved CRP < 50 hos ellers raske i god almentilstand kan man afvente antibiotika.",
        kilder: ["dsam-luftveje-nedre", "lh-pneumoni", "rh-antibiotika-nedre"]
      }
    },
    // Antibiotikaforslag afhænger af patient og allergi: kun det punkt, der passer, foreslås.
    // Er et af felterne ubesvaret, foreslås intet antibiotikum.
    {
      id: "beh-penicillin",
      tekst: "Voksne: penicillin V 1 mio. IE (660 mg) × 4 i 5 dage; 800 mg × 4 er ligeværdigt. Lægehåndbogen nævner også 2 mio. IE × 3 i 5 dage.",
      notat: "Penicillin V 1 mio. IE × 4 i 5 dage.",
      gaelderFor: ["diff-pneumoni"],
      forslagVed: ["diff-pneumoni"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["dsam-luftveje-nedre", "rh-antibiotika-nedre", "lh-pneumoni"],
      status: "UDKAST"
    },
    {
      id: "beh-penicillin-barn",
      tekst: "Børn: penicillin V 50 mg/kg/døgn i 5 dage (antal døgndoser: se konflikten). Amoxicillin 50 mg/kg/døgn fordelt på 3 doser er alternativ (LH).",
      notat: "Penicillin V 50 mg/kg/døgn fordelt på 3 doser i 5 dage.",
      gaelderFor: ["diff-pneumoni"],
      forslagVed: ["diff-pneumoni"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["dsam-luftveje-nedre", "rh-antibiotika-nedre", "lh-pneumoni-boern"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Børn: fordelt på 3 doser (DSAM 2024), 4 doser (Region Hovedstaden 2025), 3–4 doser, maks. 1200 mg × 4 (Lægehåndbogen 2026). Lægehåndbogen: hos relativt upåvirkede børn kan antibiotika udelades efter grundig information (ikke ved sprogbarriere, lav compliance eller manglende vaccination).",
        kilder: ["dsam-luftveje-nedre", "rh-antibiotika-nedre", "lh-pneumoni-boern"]
      }
    },
    {
      id: "beh-allergi",
      tekst:
        "Voksne med penicillinallergi: roxithromycin 150 mg × 2 (eller 300 mg × 1) i 5 dage. Lægehåndbogen nævner også clarithromycin 500 mg × 2 i 5 dage.",
      notat: "Penicillinallergi: roxithromycin 150 mg × 2 i 5 dage.",
      gaelderFor: ["diff-pneumoni"],
      forslagVed: ["diff-pneumoni"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["dsam-luftveje-nedre", "rh-antibiotika-nedre", "lh-pneumoni"],
      status: "UDKAST"
    },
    {
      id: "beh-allergi-barn",
      tekst:
        "Børn med penicillinallergi: clarithromycin 15 mg/kg/døgn fordelt på 2 doser i 5 dage. Fra 40 kg kan roxithromycin 150 mg × 2 i 5 dage bruges (Region Hovedstaden).",
      notat: "Penicillinallergi: clarithromycin 15 mg/kg/døgn fordelt på 2 doser i 5 dage.",
      gaelderFor: ["diff-pneumoni"],
      forslagVed: ["diff-pneumoni"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["dsam-luftveje-nedre", "rh-antibiotika-nedre"],
      status: "UDKAST"
    },
    {
      id: "beh-mycoplasma",
      tekst: "Mycoplasma: makrolid i doser som ved penicillinallergi. Varighed: se konflikten.",
      notat: "Mycoplasma: makrolid.",
      gaelderFor: ["diff-mycoplasma"],
      kilder: ["rh-antibiotika-nedre", "lh-pneumoni", "lh-pneumoni-boern"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Region Hovedstaden 2025: verificeret mycoplasma eller chlamydia – 10 dage. Lægehåndbogen 2026 (voksne): ved mistanke om mykoplasma clarithromycin 500 mg × 2 eller roxithromycin i 5 dage. Lægehåndbogen 2026 (børn): clarithromycin 15 mg/kg/døgn fordelt på 2 doser (maks. 500 mg × 2) i 7 dage.",
        kilder: ["rh-antibiotika-nedre", "lh-pneumoni", "lh-pneumoni-boern"]
      }
    },
    {
      id: "beh-sikkerhedsnet",
      tekst: "Kontakt ved forværring eller manglende bedring efter 2–3 dage på antibiotika. Overvej kontrol efter en uge, gerne med CRP.",
      notat: "Kontakt ved forværring eller manglende bedring efter 2–3 dage. Kontrol om 1 uge.",
      gaelderFor: ["diff-pneumoni", "diff-mycoplasma"],
      forslagVed: ["diff-pneumoni"],
      kilder: ["lh-pneumoni", "dsam-luftveje-nedre"],
      status: "UDKAST"
    },
    {
      id: "beh-svigt",
      tekst:
        "Behandlingssvigt efter 2–3 dage: overvej compliance, resistens og mikroorganismer, der ikke er følsomme for penicillin V. Skift til makrolid eller amoxicillin (DSAM). Overvej røntgen eller lungeultralyd og ekspektorat til dyrkning. Lægehåndbogen: overvej også legionella og tuberkulose.",
      notat: "Behandlingssvigt: skift antibiotikum, overvej røntgen og ekspektorat til dyrkning.",
      gaelderFor: ["diff-pneumoni"],
      kilder: ["dsam-luftveje-nedre", "lh-pneumoni"],
      status: "UDKAST"
    },
    {
      id: "beh-kontrol-6-uger",
      tekst:
        "Rygere over 40 år og gentagne pneumonier: kontrol efter ca. 6 uger, evt. med billeddiagnostik eller lungefunktion (DSAM). Lægehåndbogen: røntgen efter 6 uger hos rygere over 40 år og andre med øget risiko for lungekræft.",
      notat: "Kontrol om ca. 6 uger mhp. røntgen af thorax.",
      gaelderFor: ["diff-pneumoni"],
      forslagVed: ["diff-pneumoni"],
      foreslaaHvis: [
        [
          { felt: "baggrund", er: "ryger" },
          { felt: "alder", er: "40til64" }
        ],
        [
          { felt: "baggrund", er: "ryger" },
          { felt: "alder", er: "65plus" }
        ]
      ],
      kilder: ["dsam-luftveje-nedre", "lh-pneumoni"],
      status: "UDKAST"
    },
    {
      id: "beh-kol-bronkodilatator",
      tekst: "KOL-eksacerbation: øg dosis af β2-agonist, evt. kombineret med antikolinergikum (SABA/SAMA).",
      notat: "Øget dosis af inhaleret bronkodilatator.",
      gaelderFor: ["diff-kol"],
      forslagVed: ["diff-kol"],
      kilder: ["lh-kol", "rh-kol"],
      status: "UDKAST"
    },
    {
      id: "beh-kol-prednisolon",
      tekst: "KOL-eksacerbation med udtalt dyspnø eller bronkospasme: prednisolon 37,5 mg × 1 i 5 dage.",
      notat: "Prednisolon 37,5 mg × 1 i 5 dage.",
      gaelderFor: ["diff-kol"],
      forslagVed: ["diff-kol"],
      foreslaaHvis: [[{ felt: "symptomer", er: "dyspnoe" }]],
      kilder: ["lh-kol", "rh-kol"],
      status: "UDKAST"
    },
    {
      // Foreslås kun, når alle tre kriterier er til stede: der er kilderne enige (Region H: alle tre; LH: to af tre).
      id: "beh-kol-amoxicillin",
      tekst:
        "KOL-eksacerbation med øget dyspnø, øget og purulent ekspektorat: amoxicillin 500 mg × 4 i 5 dage (750 mg × 3 i 5 dage er alternativ). Ikke ved let opblussen uden påvirket almentilstand. Makrolider anbefales ikke. Evt. ekspektorat til dyrkning ved start (Region H).",
      notat: "Amoxicillin 500 mg × 4 i 5 dage.",
      gaelderFor: ["diff-kol"],
      forslagVed: ["diff-kol"],
      foreslaaHvis: [
        [
          { felt: "symptomer", er: "dyspnoe" },
          { felt: "symptomer", er: "ekspektorat" },
          { felt: "symptomer", er: "purulent" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["rh-antibiotika-nedre", "lh-kol", "rh-kol"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Indikation: Region Hovedstadens antibiotikavejledning 2025 – alle tre kriterier (øget dyspnø, tiltagende ekspektoration, tiltagende purulens). Lægehåndbogen 2026 – to eller tre af kriterierne. Region Hovedstadens KOL-forløbsbeskrivelse 2022 – øget eller mere gul ekspektoration. Dosis: Lægehåndbogen 500 mg × 4; Region H-forløbsbeskrivelsen 750 mg × 3; antibiotikavejledningen begge.",
        kilder: ["rh-antibiotika-nedre", "lh-kol", "rh-kol"]
      }
    },
    {
      id: "beh-kol-doxycyclin",
      tekst: "KOL-eksacerbation og penicillinallergi: doxycyclin 100 mg × 2 første døgn, derefter 100 mg × 1 i 4 dage.",
      notat: "Penicillinallergi: doxycyclin 100 mg × 2 første døgn, derefter 100 mg × 1 i 4 dage.",
      gaelderFor: ["diff-kol"],
      forslagVed: ["diff-kol"],
      foreslaaHvis: [
        [
          { felt: "symptomer", er: "dyspnoe" },
          { felt: "symptomer", er: "ekspektorat" },
          { felt: "symptomer", er: "purulent" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-nedre", "lh-kol"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Region Hovedstadens antibiotikavejledning 2025 og Lægehåndbogen 2026: 100 mg × 2 første døgn, derefter 100 mg × 1 i 4 dage. Region Hovedstadens KOL-forløbsbeskrivelse 2022: 200 mg × 1 i 7 dage.",
        kilder: ["rh-antibiotika-nedre", "lh-kol", "rh-kol"]
      }
    }
  ],

  henvisning: [
    {
      id: "hen-indlaeggelse",
      til: "Akut indlæggelse",
      kriterier:
        "Pneumoni med CRB-65 3–4 (overvej ved 2); saturation < 92 % eller hviledyspnø (LH), < 93 % hos i øvrigt raske voksne (DSAM: overvej). Overvej også ved bopæl alene, høj alder eller svær komorbiditet.",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-pneumoni"],
      forslagVed: ["diff-pneumoni"],
      foreslaaHvis: [[{ felt: "sat", er: "under92" }], [{ felt: "roedeflag", er: "hviledyspnoe" }]],
      notat: "Indlagt akut mhp. pneumoni.",
      kilder: ["dsam-luftveje-nedre", "lh-pneumoni", "rh-antibiotika-nedre"],
      status: "UDKAST"
    },
    {
      id: "hen-paediatri",
      til: "Pædiatrisk afdeling (akut)",
      kriterier: "Barn under 3 måneder med tegn på pneumoni, eller barn med faretegn (indtrækninger, apnø, cyanose, hypoxæmi, dehydrering, sløv/slap).",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-pneumoni"],
      forslagVed: ["diff-pneumoni"],
      foreslaaHvis: [[{ felt: "patient", er: "spaed" }], [{ felt: "roedeflag", er: "indtraekninger" }]],
      notat: "Henvist akut til pædiatrisk vurdering.",
      kilder: ["dsam-luftveje-nedre", "lh-pneumoni-boern"],
      status: "UDKAST"
    },
    {
      id: "hen-kol-indlaeggelse",
      til: "Akut indlæggelse (KOL)",
      kriterier:
        "KOL-eksacerbation med hviledyspnø, der påvirker evnen til at spise, drikke, gå og sove; nyopstået cyanose eller ødemer; manglende respons på behandling; mistanke om pneumoni eller pneumothorax; dårlige hjemmeforhold.",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-kol"],
      forslagVed: ["diff-kol"],
      foreslaaHvis: [[{ felt: "roedeflag", er: "hviledyspnoe" }], [{ felt: "roedeflag", er: "cyanose" }]],
      notat: "Indlagt akut mhp. KOL-eksacerbation.",
      kilder: ["lh-kol"],
      status: "UDKAST"
    },
    {
      id: "hen-pakkeforloeb",
      til: "Pakkeforløb lungekræft (CT thorax)",
      kriterier:
        "Hæmoptyse; eller over 40 år med tobaksanamnese og hoste > 4–6 uger, nytilkommen åndenød med unormal spirometri, stridor eller almensymptomer. CT af thorax og øvre abdomen med kontrast inden for 7 dage; malignitetssuspekte fund → infiltratenhed. Specialistrådgivning 3869 7753.",
      hast: "subakut",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-lungekraeft"],
      forslagVed: ["diff-lungekraeft"],
      foreslaaHvis: [
        [{ felt: "roedeflag", er: "haemoptyse" }],
        [
          { felt: "varighed", er: "over4" },
          { felt: "baggrund", er: "ryger" },
          { felt: "alder", er: "40til64" }
        ],
        [
          { felt: "varighed", er: "over4" },
          { felt: "baggrund", er: "ryger" },
          { felt: "alder", er: "65plus" }
        ]
      ],
      notat: "Henvist til CT af thorax og øvre abdomen i pakkeforløb for lungekræft.",
      kilder: ["rh-lungekraeft"],
      status: "UDKAST"
    },
    {
      id: "hen-privat-lunge",
      til: "Privatpraktiserende speciallæge i lungesygdomme",
      kriterier:
        "Udredning af åndenød eller hoste og vurdering og behandling af astma og KOL – fx hoste > 4 uger uden mistanke om lungekræft eller gentagne langvarige forløb. Lungekræft udredes ikke i speciallægepraksis.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-bronkitis", "diff-kol"],
      forslagVed: ["diff-bronkitis"],
      foreslaaHvis: [
        [
          { felt: "varighed", er: "over4" },
          { felt: "baggrund", er: "ingen" }
        ]
      ],
      notat: "Henvist til speciallæge i lungesygdomme mhp. udredning af langvarig hoste.",
      kilder: ["sst-lungesygdomme", "lh-bronkitis"],
      status: "UDKAST"
    },
    {
      id: "hen-lungemedicinsk",
      til: "Lungemedicinsk afdeling (KOL)",
      kriterier:
        "Tvivl om diagnosen, dårligt respons, gentagne eksacerbationer trods behandling, saturation < 92 % (a-punktur, evt. ilt), mistanke om α1-antitrypsinmangel eller fibrose. Telefonisk rådgivning før henvisning: Bispebjerg/Frederiksberg 2945 8639.",
      hast: "elektiv",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-kol"],
      notat: "Henvist til lungemedicinsk ambulatorium.",
      kilder: ["lh-kol", "rh-kol"],
      status: "UDKAST"
    }
  ]
};
