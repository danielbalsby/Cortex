import type { Region } from "./typer";

// ØRER  (infektionsblokken)
//
// Sådan retter du: se vejledningen øverst i knae.ts – opbygningen er den samme.
//
// Tredje udsnit af infektionsblokken (2026-12-14), bygget som hals.ts og lunger.ts. Bevidst kort:
// de hyppige forløb (akut otitis media → afvent eller penicillin; sekretorisk otitis → observation;
// ekstern otit → rensning og dråber; myringitis → smertelindring) og de få ting, der ikke må
// overses (mastoiditis, komplikationer, nekrotiserende ekstern otit, tumor).
//
// Alt nedenfor er UDKAST skrevet 2026-12-14 ud fra de anførte kilder, som alle er åbnet og læst
// den dag. Kun du sætter status: "GODKENDT".
//
// Antibiotikaforslag (A) afhænger af alder, allergi, episode, side, varighed og almentilstand, og
// gives kun, hvor kilderne er enige (som i lunger.ts). Kilderne er uenige om:
// - førstevalg og antal doser til børn (DSAM: penicillin V × 3; Region H: penicillin V × 4;
//   Lægehåndbogen: amoxicillin × 3),
// - dosis og varighed til voksne (Region H: 5 dage × 4; Lægehåndbogen: 7 dage × 3),
// - om alle børn med øreflåd skal have antibiotika (Lægehåndbogen ja; DSAM og Region H kun ved
//   påvirket almentilstand),
// - definitionen af recidiverende AOM (DSAM > 3 på 6 mdr; Lægehåndbogen ≥ 3 på 6 mdr).
// Konflikterne er navngivet i de berørte punkter.
//
// Revision 2026-12-14 (Daniels "revider og optimer"): tragusømhed og fund bag øret samlet i ét
// felt (Palpation), ørevoks tilføjet (hyppigt, LH Ørevoks 2024), tekster forkortet.
//
// DSAM's afsnit om AOM omhandler kun børn ("viden om voksne er sparsom"). Region H's
// antibiotikavejledning har intet afsnit om ekstern otit; den bygger her alene på Lægehåndbogen.

export const oere: Region = {
  id: "oere",
  navn: "Ører",

  grupper: [
    {
      id: "anamnese",
      titel: "Anamnese",
      felter: [
        {
          // Styrer antibiotikaforslag og dosis (børn/voksne). Skrives ikke i notatet: alderen står i journalen.
          id: "patient",
          label: "Patient",
          type: "enkelt",
          kunTilFlag: true,
          hjaelp:
            "Styrer antibiotikaforslag og dosis. Under 6 mdr: antibiotika straks. Under 2 år med dobbeltsidig AOM: tilbyd antibiotika (DSAM 2024, Region H 2025)",
          valg: [
            { id: "spaed", label: "< 6 mdr", notat: "Barn under 6 måneder." },
            { id: "smaa", label: "6 mdr–2 år", notat: "Barn 6 måneder til 2 år." },
            { id: "barn", label: "Barn ≥ 2 år", notat: "Barn over 2 år." },
            { id: "voksen", label: "Voksen", notat: "Voksen." }
          ]
        },
        {
          id: "side",
          label: "Side",
          type: "enkelt",
          valg: [
            { id: "hoejre", label: "Højre", notat: "Højre øre." },
            { id: "venstre", label: "Venstre", notat: "Venstre øre." },
            { id: "begge", label: "Begge", notat: "Begge ører." }
          ]
        },
        {
          id: "symptomer",
          label: "Symptomer",
          type: "flere",
          valg: [
            { id: "smerter", label: "Øresmerter", notat: "Øresmerter." },
            { id: "hoerelse", label: "Nedsat hørelse", notat: "Nedsat hørelse." },
            { id: "kloe", label: "Kløe", notat: "Kløe i øregangen." },
            { id: "forkoelelse", label: "Forkølelse", notat: "Forkølet." },
            { id: "feber", label: "Feber ≥ 38", notat: "Feber ≥ 38,0 °C." }
          ]
        },
        {
          id: "oereflaad",
          label: "Øreflåd",
          type: "enkelt",
          hjaelp:
            "DSAM/Region H: antibiotika ved øreflåd og påvirket almentilstand. LH: alle børn med øreflåd (DSAM 2024, Region H 2025, LH 2026)",
          valg: [
            { id: "nej", label: "Nej", notat: "Intet øreflåd." },
            { id: "ja", label: "Ja", notat: "Øreflåd." }
          ]
        },
        {
          id: "varighed",
          label: "Varighed",
          type: "enkelt",
          hjaelp:
            "AOM: forløb > 3 dage er antibiotikakriterie (DSAM 2024, Region H 2025; LH 2026: > 2–3 dage uden bedring). SOM: henvis efter 3 mdr (LH 2026)",
          valg: [
            { id: "kort", label: "≤ 3 dage", notat: "Symptomer i op til 3 dage." },
            { id: "lang", label: "> 3 dage", notat: "Symptomer i over 3 dage." },
            { id: "mdr", label: "> 3 mdr", notat: "Symptomer i over 3 måneder." }
          ]
        },
        {
          id: "tidligere",
          label: "Tidligere",
          type: "enkelt",
          hjaelp:
            "Recidiverende AOM: DSAM > 3 episoder på 6 mdr eller ≥ 4 på 1 år; LH ≥ 3 på 6 mdr eller ≥ 4 på 12 mdr (DSAM 2024, LH 2026)",
          valg: [
            { id: "foerste", label: "Første episode", notat: "Første episode." },
            { id: "svigt", label: "Svigt på antibiotika", notat: "Manglende effekt af igangværende antibiotika." },
            { id: "gentagne", label: "Gentagne", notat: "Gentagne mellemørebetændelser." }
          ]
        },
        {
          // Risikobørn (LH 2026): immunkompromitterede, kraniofaciale anomalier (fx ganespalte), Downs syndrom, cochlear implant.
          id: "risiko",
          label: "Risiko",
          type: "flere",
          valg: [
            { id: "ingen", label: "Ingen", alene: true, notat: "Ingen dræn, diabetes, immunsvækkelse eller tidligere øreoperation." },
            { id: "draen", label: "Dræn", notat: "Trommehindedræn." },
            { id: "diabetes", label: "Diabetes", notat: "Diabetes." },
            { id: "immun", label: "Immunsvækket", notat: "Immunsvækket." },
            { id: "kranio", label: "Ganespalte/Down/CI", notat: "Kraniofacial anomali, Downs syndrom eller cochlear implant." },
            { id: "opereret", label: "Øreopereret", notat: "Tidligere øreoperation eller komplikation til mellemørebetændelse." }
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
            {
              id: "ingen",
              label: "Ingen",
              alene: true,
              notat: "Upåvirket. Ingen svimmelhed, facialisparese, hovedpine/nakkestivhed, natlige dybe smerter, dysfagi eller vægttab."
            },
            { id: "paavirket", label: "Påvirket almentilstand", notat: "Påvirket almentilstand." },
            { id: "svimmel", label: "Svimmelhed/nystagmus", notat: "Svimmelhed eller nystagmus." },
            { id: "facialis", label: "Facialisparese", notat: "Facialisparese." },
            { id: "meningisme", label: "Hovedpine/nakkestiv/sløv", notat: "Hovedpine, nakkestivhed eller sløvhed." },
            { id: "natsmerter", label: "Dybe natlige smerter", notat: "Dybe, natlige øresmerter." },
            { id: "tumor", label: "Dysfagi/vægttab/hæshed", notat: "Dysfagi, synkesmerter, vægttab eller hæshed." }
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
          id: "trommehinde",
          label: "Trommehinde",
          type: "flere",
          hjaelp:
            "AOM: fremhvælvet trommehinde; rødme uden fremhvælvning er ikke AOM (DSAM 2024). SOM: retraheret, mat, gullig/lysegrå (LH 2026)",
          valg: [
            { id: "upaafaldende", label: "Upåfaldende", alene: true, notat: "Trommehinde upåfaldende." },
            { id: "roed", label: "Rød", notat: "Rød trommehinde." },
            { id: "fremhvaelvet", label: "Fremhvælvet", notat: "Fremhvælvet trommehinde." },
            { id: "mat", label: "Mat/retraheret", notat: "Mat, retraheret trommehinde." },
            { id: "blaerer", label: "Blærer", notat: "Blærer på trommehinden." },
            { id: "perforation", label: "Perforation/sekret", notat: "Perforation med sekret fra mellemøret." },
            { id: "ikkeset", label: "Kan ikke ses", notat: "Trommehinden kan ikke ses." }
          ]
        },
        {
          id: "tympanometri",
          label: "Tympanometri",
          type: "enkelt",
          hjaelp: "Normal bevægelighed gør AOM usandsynlig (DSAM 2024). Myringitis: normal; AOM og SOM: oftest B-kurve (LH 2025–2026)",
          valg: [
            { id: "a", label: "A (normal)", notat: "Tympanometri: A-kurve." },
            { id: "b", label: "B (flad)", notat: "Tympanometri: B-kurve." },
            { id: "c", label: "C (undertryk)", notat: "Tympanometri: C-kurve." }
          ]
        },
        {
          id: "oeregang",
          label: "Øregang",
          type: "flere",
          valg: [
            { id: "upaafaldende", label: "Upåfaldende", alene: true, notat: "Øregang upåfaldende." },
            { id: "voks", label: "Ørevoks", notat: "Ørevoksprop." },
            { id: "roedhaevet", label: "Rød/hævet", notat: "Rød, hævet øregang." },
            { id: "sekret", label: "Sekret", notat: "Sekret i øregangen." },
            { id: "lukket", label: "Lukket af hævelse", notat: "Øregangen lukket af hævelse." },
            { id: "granulation", label: "Granulationsvæv", notat: "Granulationsvæv i øregangen." },
            { id: "svamp", label: "Svampebelægning", notat: "Svampebelægning i øregangen." }
          ]
        },
        {
          id: "palpation",
          label: "Palpation",
          type: "flere",
          hjaelp: "Ekstern otit: ømhed ved tragus og auricula (LH 2024). Mastoiditis: ømhed, rødme og hævelse bag øret (LH 2024)",
          valg: [
            { id: "upaafaldende", label: "Upåfaldende", alene: true, notat: "Ingen ømhed ved tragus eller bag øret." },
            { id: "tragus", label: "Tragusømhed", notat: "Ømhed ved tragus/auricula." },
            { id: "mastoid", label: "Ømt/rødt/hævet bag øret", notat: "Ømhed, rødme og hævelse over processus mastoideus." }
          ]
        },
        {
          id: "objektivt-tekst",
          label: "Supplerende",
          type: "tekst",
          pladsholder: "Fx temperatur, højre/venstre fund (ingen navn/CPR)"
        }
      ]
    }
  ],

  notat: [
    {
      overskrift: "S",
      felter: ["side", "symptomer", "oereflaad", "varighed", "tidligere", "risiko", "allergi", "roedeflag", "anamnese-tekst"]
    },
    { overskrift: "O", felter: ["trommehinde", "tympanometri", "oeregang", "palpation", "objektivt-tekst"] }
  ],

  kilder: [
    {
      id: "dsam-luftveje-aom",
      udgiver: "DSAM",
      dansk: true,
      titel: "Akutte luftvejsinfektioner – diagnostik og behandling (2. udgave), afsnit Akut otitis media hos børn s. 13–17",
      aar: 2024,
      url: "https://content.dsam.dk/guides/vejlednings-pdf/k9-6733754-akutte-luftvejsinfektioner---indhold-final.pdf",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "rh-antibiotika-aom",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Antibiotikavejledning for primærsektoren (opdateret 25.11.2025), Akut otitis media s. 4",
      aar: 2025,
      url: "https://www.sundhed.dk/content/cms/21/103521_20251125-antibiotikavejledning-for-primrsektoren.pdf",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-aom",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Mellemørebetændelse, akut",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/mellemoere/mellemoerebetaendelse-akut/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-som",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Mellemørebetændelse, sekretorisk",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/mellemoere/mellemoerebetaendelse-sekretorisk/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-mastoiditis",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Mastoiditis acuta",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/mellemoere/mastoiditis-acuta/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-myringitis",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Myringitis og otitis simpleks",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/mellemoere/myringitis-og-otitis-simpleks/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-ekstern-otit",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Otit, ekstern",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/ydre-oere-og-oeregang/otit-ekstern/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-noe",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Nekrotiserende ekstern otit",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/ydre-oere-og-oeregang/nekrotiserende-ekstern-otit/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-oerevoks",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Ørevoks",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/ydre-oere-og-oeregang/oerevoks/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-oeresmerter",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Øresmerter",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/symptomer-og-tegn/oeresmerter/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "sundhed-sikringsgrupper",
      udgiver: "sundhed.dk",
      dansk: true,
      titel: "Sundhedskort og sikringsgrupper (gruppe 1: ingen henvisning til øre-næse-halslæge)",
      aar: 2026,
      url: "https://cms.sundhed.dk/Home/Borger/patientrettigheder/sygesikring-og-laegevalg/sundhedskort-og-sikringsgrupper",
      sidstTjekket: "2026-12-11"
    }
  ],

  roedeFlag: [
    {
      id: "flag-mastoiditis",
      tekst:
        "Mulig mastoiditis: ømhed, rødme og hævelse bag øret, evt. fluktuation og stritøre; feber, evt. øreflåd. Halvdelen er under 15 mdr. Antibiotika kan maskere forløbet.",
      handling: "Akut henvisning til sygehus mhp. vurdering ved øre-næse-halslæge.",
      kilder: ["lh-mastoiditis", "lh-aom"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "palpation", er: "mastoid" }]]
    },
    {
      id: "flag-komplikation",
      tekst:
        "Mulig komplikation til otitis media: labyrintitis (intens svimmelhed, nystagmus, opkastning), facialisparese, intrakraniel (hovedpine, meningeale tegn, ændret bevidsthed). Klart påvirket almentilstand: tænk alvorligere sygdom.",
      handling: "Labyrintitis: indlæggelse på ØNH-afdeling. Øvrige: henvis ved mistanke – kilden angiver ikke hastegrad.",
      kilder: ["lh-aom", "lh-oeresmerter"],
      status: "UDKAST",
      fremhaevHvis: [
        [{ felt: "roedeflag", er: "paavirket" }],
        [{ felt: "roedeflag", er: "svimmel" }],
        [{ felt: "roedeflag", er: "facialis" }],
        [{ felt: "roedeflag", er: "meningisme" }]
      ]
    },
    {
      id: "flag-noe",
      tekst:
        "Mulig nekrotiserende ekstern otit: dybe, ofte natlige smerter (evt. til kæbeled og tinding), granulationsvæv i øregangen, ingen effekt af behandling. Især ældre med diabetes eller immunsvækkelse.",
      handling: "Akut henvisning til øre-næse-halslæge.",
      kilder: ["lh-ekstern-otit", "lh-noe", "lh-oeresmerter"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "roedeflag", er: "natsmerter" }], [{ felt: "oeregang", er: "granulation" }]]
    },
    {
      id: "flag-tumor",
      tekst:
        "Mulig tumor i hoved-hals: øresmerter med dysfagi, synkesmerter, vægttab eller hæshed (høj alder, tobak, alkohol). Voksen med ensidig SOM: tumor i rhinopharynx skal udelukkes.",
      handling: "Henvis til øre-næse-halslæge (MR via ØNH-læge; nasal endoskopi ved ensidig SOM).",
      kilder: ["lh-oeresmerter", "lh-som"],
      status: "UDKAST",
      fremhaevHvis: [
        [{ felt: "roedeflag", er: "tumor" }],
        [
          { felt: "patient", er: "voksen" },
          { felt: "side", er: "hoejre" },
          { felt: "trommehinde", er: "mat" }
        ],
        [
          { felt: "patient", er: "voksen" },
          { felt: "side", er: "venstre" },
          { felt: "trommehinde", er: "mat" }
        ]
      ]
    }
  ],

  differentialdiagnoser: [
    {
      id: "diff-aom",
      navn: "Akut otitis media",
      kendetegn: [
        "Pludselige øresmerter, ofte med forkølelse; feber ≥ 38,0 °C.",
        "Fremhvælvet trommehinde; øreflåd = perforation. Rød uden fremhvælvning (gråd, feber, virus) er ikke AOM.",
        "Normal tympanometri gør AOM usandsynlig. CRP anbefales ikke.",
        "60 % er bedre efter 1 døgn; antibiotika: NNT 20 for smerter dag 2–3."
      ],
      notat: "Akut otitis media.",
      foreneligHvis: [[{ felt: "trommehinde", er: "fremhvaelvet" }], [{ felt: "trommehinde", er: "perforation" }]],
      kilder: ["dsam-luftveje-aom", "lh-aom", "rh-antibiotika-aom"],
      status: "UDKAST"
    },
    {
      id: "diff-som",
      navn: "Sekretorisk otitis media",
      kendetegn: [
        "Væske i mellemøret uden akut infektion; følger ca. 20 % af AOM.",
        "Mat, retraheret, gullig/lysegrå trommehinde; oftest B-kurve.",
        "Svinder spontant hos ca. 80 %, de fleste inden for 3 mdr."
      ],
      notat: "Sekretorisk otitis media.",
      foreneligHvis: [[{ felt: "trommehinde", er: "mat" }]],
      kilder: ["lh-som"],
      status: "UDKAST"
    },
    {
      id: "diff-myringitis",
      navn: "Myringitis",
      kendetegn: [
        "Injiceret, men normalstillet og bevægelig trommehinde; evt. blærer, evt. blodigt sekret.",
        "Normal tympanometri adskiller den fra AOM.",
        "Mildt forløb; oftest spontan bedring."
      ],
      notat: "Myringitis.",
      foreneligHvis: [
        [{ felt: "trommehinde", er: "blaerer" }],
        [
          { felt: "trommehinde", er: "roed" },
          { felt: "tympanometri", er: "a" }
        ]
      ],
      kilder: ["lh-myringitis"],
      status: "UDKAST"
    },
    {
      id: "diff-ekstern",
      navn: "Ekstern otit",
      kendetegn: [
        "Intense øresmerter, kløe, fugtighed, evt. otoré; ømhed ved tragus.",
        "Rød, hævet øregang, evt. serøst sekret.",
        "Disponeres af eksem, vatpinde, fugt og ørepropper."
      ],
      notat: "Ekstern otit.",
      foreneligHvis: [[{ felt: "oeregang", er: "roedhaevet" }], [{ felt: "palpation", er: "tragus" }]],
      kilder: ["lh-ekstern-otit"],
      status: "UDKAST"
    },
    {
      id: "diff-otomykose",
      navn: "Otomykose",
      kendetegn: [
        "Svampeinfektion i øregangen; risikoen øges ved øredråber ud over 7–10 døgn."
      ],
      notat: "Otomykose.",
      kilder: ["lh-ekstern-otit"],
      status: "UDKAST"
    },
    {
      id: "diff-oerevoks",
      navn: "Ørevoksprop",
      kendetegn: [
        "Pludselig hørenedsættelse (fx efter bad/svømning), propfornemmelse, evt. øresusen.",
        "Vatpinde skubber vokset ind og danner prop."
      ],
      notat: "Ørevoksprop.",
      foreneligHvis: [[{ felt: "oeregang", er: "voks" }]],
      kilder: ["lh-oerevoks"],
      status: "UDKAST"
    },
    {
      id: "diff-refereret",
      navn: "Refererede øresmerter",
      kendetegn: [
        "Normal øreundersøgelse: undersøg kæbeled, tænder, bihuler, svælg og strube.",
        "Faryngitis kan give øresmerter som hovedgene, selvom øret er normalt."
      ],
      notat: "Refererede øresmerter.",
      foreneligHvis: [
        [
          { felt: "trommehinde", er: "upaafaldende" },
          { felt: "oeregang", er: "upaafaldende" }
        ]
      ],
      kilder: ["lh-oeresmerter"],
      status: "UDKAST"
    }
  ],

  behandling: [
    // Afventende strategi: foreslås kun for børn ≥ 6 mdr uden nogen af kildernes antibiotikakriterier
    // (og uden øreflåd, risiko og recidiv, så DSAM, Region H og LH alle er enige).
    {
      id: "beh-afvent",
      tekst:
        "Børn ≥ 6 mdr uden antibiotikakriterier: afvent op til 3 døgn med smertebehandling; ny kontakt, hvis ikke bedre. Evt. recept til senere brug.",
      notat: "Afventende strategi med smertebehandling; ny kontakt, hvis ikke bedre efter 3 døgn.",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn" },
          { felt: "varighed", er: "kort" },
          { felt: "oereflaad", er: "nej" },
          { felt: "roedeflag", er: "ingen" },
          { felt: "risiko", er: "ingen" },
          { felt: "tidligere", er: "foerste" }
        ],
        [
          { felt: "patient", er: "smaa" },
          { felt: "side", er: "hoejre" },
          { felt: "varighed", er: "kort" },
          { felt: "oereflaad", er: "nej" },
          { felt: "roedeflag", er: "ingen" },
          { felt: "risiko", er: "ingen" },
          { felt: "tidligere", er: "foerste" }
        ],
        [
          { felt: "patient", er: "smaa" },
          { felt: "side", er: "venstre" },
          { felt: "varighed", er: "kort" },
          { felt: "oereflaad", er: "nej" },
          { felt: "roedeflag", er: "ingen" },
          { felt: "risiko", er: "ingen" },
          { felt: "tidligere", er: "foerste" }
        ]
      ],
      kilder: ["dsam-luftveje-aom", "rh-antibiotika-aom", "lh-aom"],
      status: "UDKAST"
    },
    // Antibiotika til børn: foreslås ved < 6 mdr, ved < 2 år og dobbeltsidig, ved forløb > 3 dage og ved
    // påvirket almentilstand – de kriterier, alle tre kilder har. Ubesvaret alder/allergi/episode: intet forslag.
    {
      id: "beh-aom-barn",
      tekst: "Børn: penicillin V 50 mg/kg/døgn fordelt på 3 doser i 5 dage.",
      notat: "Penicillin V 50 mg/kg/døgn fordelt på 3 doser i 5 dage.",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "spaed" },
          { felt: "allergi", er: "nej" },
          { felt: "tidligere", er: "foerste" }
        ],
        [
          { felt: "patient", er: "smaa" },
          { felt: "side", er: "begge" },
          { felt: "allergi", er: "nej" },
          { felt: "tidligere", er: "foerste" }
        ],
        [
          { felt: "patient", er: "smaa" },
          { felt: "varighed", er: "lang" },
          { felt: "allergi", er: "nej" },
          { felt: "tidligere", er: "foerste" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "varighed", er: "lang" },
          { felt: "allergi", er: "nej" },
          { felt: "tidligere", er: "foerste" }
        ],
        [
          { felt: "patient", er: "smaa" },
          { felt: "roedeflag", er: "paavirket" },
          { felt: "allergi", er: "nej" },
          { felt: "tidligere", er: "foerste" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "roedeflag", er: "paavirket" },
          { felt: "allergi", er: "nej" },
          { felt: "tidligere", er: "foerste" }
        ]
      ],
      kilder: ["dsam-luftveje-aom", "rh-antibiotika-aom", "lh-aom"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Præparat og doser: DSAM 2024 – penicillin V 50 mg/kg/døgn fordelt på 3 doser i 5 dage; Region Hovedstaden 2025 – samme, men fordelt på 4 doser; Lægehåndbogen 2026 – amoxicillin 50 mg/kg/døgn fordelt på 3 doser i 5–7 dage (over 40 kg: 500 mg × 3). Indikation: DSAM og Region H – under 6 mdr; over 6 mdr ved under 2 år og dobbeltsidig, øreflåd og påvirket almentilstand, eller forløb > 3 dage; alment påvirkede altid. Lægehåndbogen – desuden alle børn med øreflåd, recidiverende AOM, mistanke om komplikation og risikobørn; forløb over 2–3 dage uden bedring.",
        kilder: ["dsam-luftveje-aom", "rh-antibiotika-aom", "lh-aom"]
      }
    },
    {
      id: "beh-aom-allergi-barn",
      tekst:
        "Børn med penicillinallergi: clarithromycin 15 mg/kg/døgn fordelt på 2 doser i 5 dage. Fra 40 kg: roxithromycin 150 mg × 2 i 5 dage (Region H).",
      notat: "Penicillinallergi: clarithromycin 15 mg/kg/døgn fordelt på 2 doser i 5 dage.",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "spaed" },
          { felt: "allergi", er: "ja" }
        ],
        [
          { felt: "patient", er: "smaa" },
          { felt: "side", er: "begge" },
          { felt: "allergi", er: "ja" }
        ],
        [
          { felt: "patient", er: "smaa" },
          { felt: "varighed", er: "lang" },
          { felt: "allergi", er: "ja" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "varighed", er: "lang" },
          { felt: "allergi", er: "ja" }
        ],
        [
          { felt: "patient", er: "smaa" },
          { felt: "roedeflag", er: "paavirket" },
          { felt: "allergi", er: "ja" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "roedeflag", er: "paavirket" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["dsam-luftveje-aom", "rh-antibiotika-aom", "lh-aom"],
      status: "UDKAST",
      konflikt: {
        beskrivelse: "Varighed: 5 dage (DSAM 2024, Region Hovedstaden 2025) mod 5–7 dage (Lægehåndbogen 2026).",
        kilder: ["dsam-luftveje-aom", "rh-antibiotika-aom", "lh-aom"]
      }
    },
    {
      id: "beh-aom-voksen",
      tekst: "Voksne: penicillin V 1 mio. IE eller 800 mg × 4 i 5 dage.",
      notat: "Penicillin V 1 mio. IE × 4 i 5 dage.",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "tidligere", er: "foerste" }
        ]
      ],
      kilder: ["rh-antibiotika-aom", "lh-aom"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Region Hovedstaden 2025: penicillin V 1 mio. IE eller 800 mg × 4 i 5 dage. Lægehåndbogen 2026: penicillin V 660 mg (1 mio. IE) × 3 i 7 dage, og voksne med AOM behandles (alle). DSAM 2024 omhandler kun børn.",
        kilder: ["rh-antibiotika-aom", "lh-aom", "dsam-luftveje-aom"]
      }
    },
    {
      id: "beh-aom-allergi-voksen",
      tekst: "Voksne med penicillinallergi: roxithromycin 150 mg × 2 i 5 dage.",
      notat: "Penicillinallergi: roxithromycin 150 mg × 2 i 5 dage.",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-aom", "lh-aom"],
      status: "UDKAST",
      konflikt: {
        beskrivelse: "Region Hovedstaden 2025: roxithromycin 150 mg × 2 i 5 dage. Lægehåndbogen 2026: clarithromycin 500 mg × 2 i 7 dage.",
        kilder: ["rh-antibiotika-aom", "lh-aom"]
      }
    },
    {
      id: "beh-svigt-barn",
      tekst: "Behandlingssvigt eller recidiv, børn: amoxicillin/clavulansyre 50/12,5 mg/kg/døgn fordelt på 3 doser i 7 dage.",
      notat: "Amoxicillin/clavulansyre 50/12,5 mg/kg/døgn fordelt på 3 doser i 7 dage.",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "spaed" },
          { felt: "tidligere", er: "svigt" },
          { felt: "allergi", er: "nej" }
        ],
        [
          { felt: "patient", er: "smaa" },
          { felt: "tidligere", er: "svigt" },
          { felt: "allergi", er: "nej" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "tidligere", er: "svigt" },
          { felt: "allergi", er: "nej" }
        ],
        [
          { felt: "patient", er: "spaed" },
          { felt: "tidligere", er: "gentagne" },
          { felt: "allergi", er: "nej" }
        ],
        [
          { felt: "patient", er: "smaa" },
          { felt: "tidligere", er: "gentagne" },
          { felt: "allergi", er: "nej" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "tidligere", er: "gentagne" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["dsam-luftveje-aom", "lh-aom"],
      status: "UDKAST"
    },
    {
      id: "beh-svigt-voksen",
      tekst: "Behandlingssvigt eller recidiv, voksne: amoxicillin/clavulansyre 500/125 mg × 3 i 7 dage.",
      notat: "Amoxicillin/clavulansyre 500/125 mg × 3 i 7 dage.",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "tidligere", er: "svigt" },
          { felt: "allergi", er: "nej" }
        ],
        [
          { felt: "patient", er: "voksen" },
          { felt: "tidligere", er: "gentagne" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["lh-aom"],
      status: "UDKAST"
    },
    {
      id: "beh-draen",
      tekst:
        "Dræn og øreflåd > 3 dage, upåvirket barn > 6 mdr: rens øregangen, derefter ciprofloxacin + fluocinolon 6–8 dråber × 2 eller ciprofloxacin + dexamethason 4 dråber × 2, i 7 dage. Ikke systemisk antibiotika.",
      notat: "Ciprofloxacin/steroid-øredråber × 2 dagligt i 7 dage efter rensning af øregangen.",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "smaa" },
          { felt: "risiko", er: "draen" },
          { felt: "oereflaad", er: "ja" },
          { felt: "varighed", er: "lang" },
          { felt: "roedeflag", er: "ingen" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "risiko", er: "draen" },
          { felt: "oereflaad", er: "ja" },
          { felt: "varighed", er: "lang" },
          { felt: "roedeflag", er: "ingen" }
        ]
      ],
      kilder: ["dsam-luftveje-aom", "rh-antibiotika-aom", "lh-aom"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Region Hovedstaden 2025: lokalbehandling ved vedvarende øreflåd > 3 dage uden påvirket almentilstand. Lægehåndbogen 2026: upåvirkede børn kan først forsøges med øreskylning i 3–4 døgn; dråber ved flåd > 3–4 døgn, feber eller påvirket almentilstand. DSAM 2024 angiver kun præparat og dosis.",
        kilder: ["rh-antibiotika-aom", "lh-aom", "dsam-luftveje-aom"]
      }
    },
    {
      id: "beh-smerte",
      tekst:
        "Paracetamol (børn 50 mg/kg/døgn fordelt på 3–4 doser), evt. NSAID ved stærke smerter. Næsespray/-dråber virker ikke på mellemøret.",
      notat: "Smertebehandling med paracetamol, evt. NSAID.",
      gaelderFor: ["diff-aom", "diff-myringitis", "diff-ekstern"],
      forslagVed: ["diff-aom", "diff-myringitis", "diff-ekstern"],
      kilder: ["dsam-luftveje-aom", "lh-aom", "lh-myringitis", "lh-ekstern-otit"],
      status: "UDKAST"
    },
    {
      id: "beh-sikkerhedsnet",
      tekst:
        "Sikkerhedsnet: tegn på mastoiditis (rødme/hævelse bag øret, stritøre). Ingen effekt af antibiotika: kontrol inden 48 t (< 2 år) eller 72 t (ældre børn).",
      notat: "Sikkerhedsnet: kontakt ved rødme/hævelse bag øret eller manglende bedring.",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      kilder: ["dsam-luftveje-aom", "lh-aom", "lh-mastoiditis"],
      status: "UDKAST"
    },
    {
      id: "beh-kontrol-8-uger",
      tekst: "Børn: otoskopi og tympanometri efter ca. 8 uger (med eller uden antibiotika) for at udelukke SOM.",
      notat: "Kontrol med otoskopi og tympanometri om ca. 8 uger.",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      foreslaaHvis: [[{ felt: "patient", er: "spaed" }], [{ felt: "patient", er: "smaa" }], [{ felt: "patient", er: "barn" }]],
      kilder: ["dsam-luftveje-aom", "rh-antibiotika-aom", "lh-aom"],
      status: "UDKAST",
      konflikt: {
        beskrivelse: "DSAM 2024 og Region Hovedstaden 2025: børn. Lægehåndbogen 2026: \"Alle bør kontrolleres\" efter 8 uger (uklart, om voksne er med).",
        kilder: ["dsam-luftveje-aom", "rh-antibiotika-aom", "lh-aom"]
      }
    },
    {
      id: "beh-som",
      tekst:
        "Observation ca. 3 mdr; otoskopi og tympanometri hver 4.–6. uge. Ingen antibiotika; næsesteroid og næsedråber virker ikke på SOM. Autoinflation (Valsalva, Otovent) kan forsøges.",
      notat: "Observation; kontrol med otoskopi og tympanometri om 4–6 uger.",
      gaelderFor: ["diff-som"],
      forslagVed: ["diff-som"],
      kilder: ["lh-som"],
      status: "UDKAST"
    },
    {
      id: "beh-myringitis",
      tekst:
        "Smertelindring. Antibiotika kun ved udvikling til AOM; evt. recept til start, hvis tiltagende eller smerter ud over 2–3 dage.",
      notat: "Ingen antibiotika; ny kontakt, hvis tiltagende eller smerter ud over 2–3 dage.",
      gaelderFor: ["diff-myringitis"],
      forslagVed: ["diff-myringitis"],
      kilder: ["lh-myringitis"],
      status: "UDKAST"
    },
    {
      id: "beh-ekstern-rens",
      tekst: "Rens øregangen: sug, ellers skylning med eddikevand 1:3 (ikke ved perforation).",
      notat: "Øregangen renset.",
      gaelderFor: ["diff-ekstern"],
      forslagVed: ["diff-ekstern"],
      kilder: ["lh-ekstern-otit"],
      status: "UDKAST"
    },
    {
      id: "beh-ekstern-draaber",
      tekst:
        "Antibiotika + steroid-øredråber × 2 dagligt i 1 uge (højst 7–10 døgn: svamperisiko). Ciprofloxacin er effektivt; undgå Ciflox (hvid hinde). Perforation: ciprofloxacin/steroid. Systemisk antibiotika kun i svære tilfælde, med ØNH-læge.",
      notat: "Antibiotika/steroid-øredråber × 2 dagligt i 1 uge.",
      gaelderFor: ["diff-ekstern"],
      forslagVed: ["diff-ekstern"],
      kilder: ["lh-ekstern-otit"],
      status: "UDKAST"
    },
    {
      id: "beh-ekstern-raad",
      tekst:
        "Undgå vatpinde, ørepropper og in-ear; hold øret tørt, ingen svømning. Efter vandkontakt: eddikevand eller sure dråber (Otinova). Ikke bedre efter 7 døgn: revurdér diagnosen.",
      notat: "Råd om at holde øret tørt og undgå vatpinde; ny vurdering, hvis ikke bedre inden for 7 døgn.",
      gaelderFor: ["diff-ekstern"],
      forslagVed: ["diff-ekstern"],
      kilder: ["lh-ekstern-otit"],
      status: "UDKAST"
    },
    {
      id: "beh-oerevoks",
      tekst:
        "Blødgør med madolie/babyolie et par dage (apotekets dråber er ikke bedre), derefter skylning. Skyl ikke ved mistanke om perforation, tidligere otitis eller opereret øre; ses trommehinden ikke: tympanometri først. Undgå vatpinde.",
      notat: "Madolie/babyolie i øregangen et par dage, derefter skylning. Råd om at undgå vatpinde.",
      gaelderFor: ["diff-oerevoks"],
      forslagVed: ["diff-oerevoks"],
      kilder: ["lh-oerevoks"],
      status: "UDKAST"
    },
    {
      id: "beh-otomykose",
      tekst:
        "Antimykotisk creme (clotrimazol/miconazol) i mindst 3 uger, helst via ØNH-læge.",
      notat: "Antimykotisk creme i øregangen i mindst 3 uger.",
      gaelderFor: ["diff-otomykose"],
      forslagVed: ["diff-otomykose"],
      kilder: ["lh-ekstern-otit"],
      status: "UDKAST"
    }
  ],

  henvisning: [
    {
      id: "hen-mastoiditis",
      til: "Sygehus, øre-næse-hals (akut)",
      kriterier: "Mistanke om mastoiditis: akut henvisning til sygehus mhp. vurdering ved øre-næse-halslæge.",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      foreslaaHvis: [[{ felt: "palpation", er: "mastoid" }]],
      notat: "Henvist akut til ØNH-afdeling mhp. mastoiditis.",
      kilder: ["lh-mastoiditis", "lh-aom"],
      status: "UDKAST"
    },
    {
      id: "hen-noe",
      til: "Øre-næse-halslæge (akut)",
      kriterier:
        "Mistanke om nekrotiserende ekstern otit. LH: Hb, CRP, L+D, glukose, kreatinin og dyrkning af øresekret i almen praksis.",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-ekstern"],
      forslagVed: ["diff-ekstern"],
      foreslaaHvis: [
        [{ felt: "oeregang", er: "granulation" }],
        [
          { felt: "roedeflag", er: "natsmerter" },
          { felt: "risiko", er: "diabetes" }
        ],
        [
          { felt: "roedeflag", er: "natsmerter" },
          { felt: "risiko", er: "immun" }
        ]
      ],
      notat: "Henvist akut til ØNH mhp. nekrotiserende ekstern otit.",
      kilder: ["lh-ekstern-otit", "lh-noe"],
      status: "UDKAST"
    },
    {
      id: "hen-oenh-ekstern",
      til: "Privatpraktiserende øre-næse-halslæge",
      kriterier:
        "Øregang for hævet til dråber (meche), ingen effekt efter 2–3 døgn, alment påvirket, otomykose, perforation. Lavere tærskel ved diabetes/immunsvækkelse. Sikringsgruppe 1: ingen henvisning nødvendig.",
      gyldighed: "national",
      gaelderFor: ["diff-ekstern", "diff-otomykose"],
      forslagVed: ["diff-ekstern", "diff-otomykose"],
      foreslaaHvis: [[{ felt: "oeregang", er: "lukket" }], [{ felt: "oeregang", er: "svamp" }], [{ felt: "roedeflag", er: "paavirket" }]],
      notat: "Henvist til ØNH-speciallæge mhp. ekstern otit.",
      kilder: ["lh-ekstern-otit", "sundhed-sikringsgrupper"],
      status: "UDKAST"
    },
    {
      id: "hen-oenh-aom",
      til: "Privatpraktiserende øre-næse-halslæge",
      kriterier:
        "Recidiverende AOM (dræn?), usikker diagnose, øreflåd > 5–7 dage trods behandling, svigt efter skift af antibiotikum, udtalte smerter, øreopereret/tidligere komplikation, risikobørn. Sikringsgruppe 1: ingen henvisning nødvendig.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-aom"],
      forslagVed: ["diff-aom"],
      foreslaaHvis: [[{ felt: "tidligere", er: "gentagne" }], [{ felt: "risiko", er: "opereret" }], [{ felt: "risiko", er: "kranio" }]],
      notat: "Henvist til ØNH-speciallæge mhp. recidiverende mellemørebetændelse.",
      kilder: ["dsam-luftveje-aom", "lh-aom", "sundhed-sikringsgrupper"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Recidiverende AOM: DSAM 2024 – > 3 episoder over 6 mdr eller ≥ 4 over 1 år; Lægehåndbogen 2026 – ≥ 3 på 6 mdr eller ≥ 4 på 12 mdr.",
        kilder: ["dsam-luftveje-aom", "lh-aom"]
      }
    },
    {
      id: "hen-oenh-som",
      til: "Privatpraktiserende øre-næse-halslæge",
      kriterier:
        "SOM > 3 mdr (tidligere ved trivselsproblemer; dræn?), forsinket tale/sprog, gentagne AOM, voksen med ensidig SOM. Sikringsgruppe 1: ingen henvisning nødvendig.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-som"],
      forslagVed: ["diff-som"],
      foreslaaHvis: [
        [{ felt: "varighed", er: "mdr" }],
        [{ felt: "tidligere", er: "gentagne" }],
        [
          { felt: "patient", er: "voksen" },
          { felt: "side", er: "hoejre" }
        ],
        [
          { felt: "patient", er: "voksen" },
          { felt: "side", er: "venstre" }
        ]
      ],
      notat: "Henvist til ØNH-speciallæge mhp. sekretorisk otitis media.",
      kilder: ["lh-som", "sundhed-sikringsgrupper"],
      status: "UDKAST"
    },
    {
      id: "hen-oenh-smerter",
      til: "Privatpraktiserende øre-næse-halslæge",
      kriterier:
        "Stærke uforklarede øresmerter eller mistanke om tumor (MR via ØNH-læge). Sikringsgruppe 1: ingen henvisning nødvendig.",
      gyldighed: "national",
      gaelderFor: ["diff-refereret"],
      forslagVed: ["diff-refereret"],
      foreslaaHvis: [[{ felt: "roedeflag", er: "tumor" }]],
      notat: "Henvist til ØNH-speciallæge mhp. uafklarede øresmerter.",
      kilder: ["lh-oeresmerter", "sundhed-sikringsgrupper"],
      status: "UDKAST"
    },
    {
      id: "hen-oenh-voks",
      til: "Privatpraktiserende øre-næse-halslæge",
      kriterier:
        "Ørevoks: fjernelse lykkes ikke, perforation eller trommehindeatrofi, symptomer trods fjernelse. Akut ved smerter under skylning. Sikringsgruppe 1: ingen henvisning nødvendig.",
      gyldighed: "national",
      gaelderFor: ["diff-oerevoks"],
      notat: "Henvist til ØNH-speciallæge mhp. fjernelse af ørevoks.",
      kilder: ["lh-oerevoks", "sundhed-sikringsgrupper"],
      status: "UDKAST"
    }
  ]
};
