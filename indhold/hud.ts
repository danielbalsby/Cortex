import type { Region } from "./typer";

// HUD / BLØDDELSINFEKTIONER  (infektionsblokken)
//
// Sådan retter du: se vejledningen øverst i knae.ts – opbygningen er den samme.
//
// Tredje udsnit af infektionsblokken (2026-12-14), bygget som hals.ts og lunger.ts. Bevidst kort:
// de hyppige hudinfektioner i almen praksis (erysipelas, cellulitis, impetigo, absces/furunkel,
// erythema migrans, bidsår, herpes zoster) og de få ting, der ikke må overses (nekrotiserende
// bløddelsinfektion, ansigt, sepsis, bid i led/sene, zoster ved øje/øre, neuroborreliose).
//
// Alt nedenfor er UDKAST skrevet 2026-12-14 ud fra de anførte kilder, som alle er åbnet og læst
// den dag. Kun du sætter status: "GODKENDT".
//
// Ingen kildebelagt score i hud: intet tælles.
//
// Antibiotikaforslag afhænger af patient (voksen / barn ≥ 20 kg / barn < 20 kg), allergi og
// episode (fx udbredt impetigo, inficeret bid). Er et af felterne ubesvaret, foreslås intet
// antibiotikum. Forslag gives kun, hvor kilderne er enige: fx bidprofylakse kun ved hånd, dybe bid
// og immunsvækkelse (Region H og Lægehåndbogen er enige dér; Lægehåndbogens øvrige indikationer
// står i konflikten), og intet automatisk forslag til bidprofylakse ved penicillinallergi
// (Region H: moxifloxacin p.o.; Lægehåndbogen: ceftriaxon i.v.).

export const hud: Region = {
  id: "hud",
  navn: "Hud",

  grupper: [
    {
      id: "anamnese",
      titel: "Anamnese",
      felter: [
        {
          // Styrer kun, hvilken dosis/formulering der foreslås. Skrives ikke i notatet.
          id: "patient",
          label: "Patient",
          type: "enkelt",
          kunTilFlag: true,
          hjaelp:
            "Voksen = over 40 kg eller over 12 år (Region H 2025). Dicloxacillin-kapsler fra 20 kg; under 20 kg flucloxacillin mikstur (Region H 2025)",
          valg: [
            { id: "voksen", label: "Voksen", notat: "Voksen." },
            { id: "barn20", label: "Barn ≥ 20 kg", notat: "Barn ≥ 20 kg." },
            { id: "barn", label: "Barn < 20 kg", notat: "Barn < 20 kg." }
          ]
        },
        {
          id: "alder",
          label: "Alder",
          type: "enkelt",
          kunTilFlag: true,
          visHvis: [{ felt: "patient", er: "voksen" }],
          hjaelp: "Zoster: antiviral behandling over 50 år pga. risiko for postherpetisk neuralgi (Lægehåndbogen 2024)",
          valg: [
            { id: "under50", label: "< 50", notat: "Under 50 år." },
            { id: "50plus", label: "≥ 50", notat: "50 år eller derover." }
          ]
        },
        {
          id: "udloeser",
          label: "Udløser",
          type: "flere",
          valg: [
            { id: "ingen", label: "Ingen kendt", alene: true, notat: "Ingen kendt udløser." },
            { id: "flaat", label: "Flåtbid", notat: "Flåtbid." },
            { id: "bid", label: "Bid", notat: "Bid." },
            { id: "saar", label: "Sår/rift", notat: "Sår eller rift." },
            { id: "indgang", label: "Fodsvamp/eksem", notat: "Fodsvamp eller eksem som mulig indgangsport." }
          ]
        },
        {
          id: "bid",
          label: "Bid",
          type: "flere",
          visHvis: [{ felt: "udloeser", er: "bid" }],
          hjaelp:
            "Profylakse ved hånd, dybe skarpe bid og immunsvækkede; Lægehåndbogen: start inden 8 timer (Region H 2025, Lægehåndbogen 2024)",
          valg: [
            { id: "dyr", label: "Dyr", notat: "Dyrebid." },
            { id: "menneske", label: "Menneske", notat: "Menneskebid." },
            { id: "haand", label: "Hånd", notat: "Bid på hånden." },
            { id: "dybt", label: "Dybt", notat: "Dybt bid." },
            { id: "led", label: "Led/sene/knogle", notat: "Mulig involvering af led, sene eller knogle." }
          ]
        },
        {
          id: "bidinfektion",
          label: "Bid inficeret",
          type: "enkelt",
          visHvis: [{ felt: "udloeser", er: "bid" }],
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen tegn på infektion i bidsåret." },
            { id: "ja", label: "Ja", notat: "Inficeret bidsår." }
          ]
        },
        {
          id: "varighed",
          label: "Varighed",
          type: "enkelt",
          hjaelp:
            "Zoster: antiviral behandling har effekt, hvis den startes inden 72 timer (Lægehåndbogen 2024). Erythema migrans: 3–30 dage efter flåtbid (Lægehåndbogen 2025)",
          valg: [
            { id: "under72", label: "< 72 t", notat: "Debut for under 72 timer siden." },
            { id: "dage", label: "3–14 dage", notat: "Varighed 3–14 dage." },
            { id: "uger", label: "> 2 uger", notat: "Varighed over 2 uger." }
          ]
        },
        {
          id: "baggrund",
          label: "Baggrund",
          type: "flere",
          valg: [
            { id: "ingen", label: "Ingen", alene: true, notat: "Ikke diabetes, ikke immunsvækket." },
            { id: "diabetes", label: "Diabetes", notat: "Diabetes." },
            { id: "immun", label: "Immunsvækket", notat: "Immunsvækket." },
            { id: "recidiv", label: "Tidl. episoder", notat: "Tidligere episoder." }
          ]
        },
        {
          id: "feber",
          label: "Feber",
          type: "enkelt",
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen feber." },
            { id: "ja", label: "Ja", notat: "Feber." }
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
          id: "lokalisation",
          label: "Lokalisation",
          type: "enkelt",
          valg: [
            { id: "ben", label: "Ben/fod", notat: "Lokaliseret til ben/fod." },
            { id: "arm", label: "Arm/hånd", notat: "Lokaliseret til arm/hånd." },
            { id: "ansigt", label: "Ansigt", notat: "Lokaliseret til ansigtet." },
            { id: "krop", label: "Krop", notat: "Lokaliseret til truncus." }
          ]
        },
        {
          id: "hudfund",
          label: "Hudfund",
          type: "flere",
          hjaelp:
            "Erysipelas: skarp afgrænsning, optegn omridset. Cellulitis: diffus, dybere. Erythema migrans: > 5 cm, breder sig over uger (Lægehåndbogen 2024 og 2025)",
          valg: [
            { id: "skarp", label: "Skarp afgrænsning", notat: "Skarpt afgrænset rødme." },
            { id: "diffus", label: "Diffus rødme", notat: "Diffust afgrænset rødme og hævelse." },
            { id: "skorper", label: "Gule skorper", notat: "Honninggule skorper." },
            { id: "blaerer", label: "Slappe blærer", notat: "Slappe blærer." },
            { id: "fluktuation", label: "Fluktuation", notat: "Fluktuation." },
            { id: "ring", label: "Ring > 5 cm", notat: "Ringformet rødme over 5 cm." },
            { id: "dermatom", label: "Vesikler i dermatom", notat: "Grupperede vesikler svarende til et dermatom." },
            { id: "lymfangit", label: "Lymfangit", notat: "Lymfangit." }
          ]
        },
        {
          id: "udbredning",
          label: "Udbredning",
          type: "enkelt",
          hjaelp: "Impetigo: få og afgrænsede læsioner → lokal behandling; udbredte → systemisk (Region H 2025)",
          valg: [
            { id: "faa", label: "Få/afgrænset", notat: "Få, afgrænsede læsioner." },
            { id: "udbredt", label: "Udbredt", notat: "Udbredte læsioner." }
          ]
        },
        {
          id: "roedeflag",
          label: "Alarm",
          type: "flere",
          valg: [
            // Lægens registrering af de undersøgte tegn. Fremhæver eller skjuler ingen flag: de vises altid.
            {
              id: "ingen",
              label: "Ingen",
              alene: true,
              notat: "Ingen uforholdsmæssige smerter, hurtig progression, misfarvning, krepitation, øjen- eller nerveinvolvering."
            },
            { id: "smerter", label: "Smerter ude af proportion", notat: "Smerter ude af proportion til fundene." },
            { id: "hurtig", label: "Hurtig progression", notat: "Hurtig progression over timer." },
            { id: "nekrose", label: "Blå-sort hud/blærer", notat: "Blå-sort misfarvning eller hæmoragiske blærer." },
            { id: "krepitation", label: "Krepitation", notat: "Krepitation i bløddele." },
            { id: "naesespids", label: "Næsespids/øje", notat: "Læsion på næsespids eller ved øjet." },
            { id: "neuro", label: "Facialisparese/radikulær", notat: "Facialisparese eller radikulære smerter." }
          ]
        },
        {
          id: "objektivt-tekst",
          label: "Supplerende",
          type: "tekst",
          pladsholder: "Fx temperatur, størrelse i cm (ingen navn/CPR)"
        }
      ]
    }
  ],

  notat: [
    { overskrift: "S", felter: ["udloeser", "bid", "bidinfektion", "varighed", "baggrund", "feber", "allergi", "anamnese-tekst"] },
    { overskrift: "O", felter: ["almen", "lokalisation", "hudfund", "udbredning", "roedeflag", "objektivt-tekst"] }
  ],

  kilder: [
    {
      id: "rh-antibiotika-hud",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel:
        "Antibiotikavejledning for primærsektoren (opdateret 25.11.2025), Hud og bløddele s. 12–15 (impetigo, erysipelas, furunkulose, sår, bidsår, erythema migrans), Herpes zoster s. 20, MRSA s. 21",
      aar: 2025,
      url: "https://www.sundhed.dk/content/cms/21/103521_20251125-antibiotikavejledning-for-primrsektoren.pdf",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-erysipelas",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Erysipelas",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/hud/tilstande-og-sygdomme/erytemer/erysipelas/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-cellulit",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Cellulit",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/hud/tilstande-og-sygdomme/erytemer/cellulit/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-impetigo",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Impetigo",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/hud/tilstande-og-sygdomme/pustuloese-tilstande/impetigo/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-abscesser",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Abscesser i huden",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/hud/tilstande-og-sygdomme/pustuloese-tilstande/abscesser-i-huden/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-bakterielle",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Bakterielle hudinfektioner",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/hud/tilstande-og-sygdomme/pustuloese-tilstande/bakterielle-hudinfektioner/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-borreliose",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Borreliose",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/infektioner/tilstande-og-sygdomme/bakteriesygdomme/borreliose/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-bid",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Dyre- og menneskebid",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/generelt/tilstande-og-sygdomme/oevrige-sygdomme/dyre-og-menneskebid/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-zoster",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Herpes zoster (helvedesild)",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/hud/tilstande-og-sygdomme/vesikulaere-tilstande/herpes-zoster/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-nsti",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Nekrotiserende bløddelsinfektioner",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/infektioner/tilstande-og-sygdomme/bakteriesygdomme/nekrotiserende-bloeddelsinfektioner/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "rh-dermatologi",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Visitationsmeddelelse: Dermato-venerologi (gældende fra juli 2018)",
      aar: 2018,
      url: "https://sundhed.dk/sundhedsfaglig/information-til-praksis/hovedstaden/almen-praksis/patientbehandling/patientforloeb/visitation-hovedside/visitationsmeddelelser/dermato-venerologi",
      sidstTjekket: "2026-12-14"
    }
  ],

  roedeFlag: [
    {
      id: "flag-nsti",
      tekst:
        "Mulig nekrotiserende bløddelsinfektion: smerter ude af proportion, hurtig progression over timer, blå-sort misfarvning, hæmoragiske blærer, krepitation, ødem ud over rødmen. Feber kun hos ca. 60 %; lav CRP udelukker ikke.",
      handling: "Indlæg øjeblikkeligt – på mistanken alene.",
      kilder: ["lh-nsti", "lh-cellulit", "lh-bakterielle"],
      status: "UDKAST",
      fremhaevHvis: [
        [{ felt: "roedeflag", er: "smerter" }],
        [{ felt: "roedeflag", er: "hurtig" }],
        [{ felt: "roedeflag", er: "nekrose" }],
        [{ felt: "roedeflag", er: "krepitation" }]
      ]
    },
    {
      id: "flag-sepsis",
      tekst: "Erysipelas/cellulitis med påvirket almentilstand, tegn på sepsis eller manglende respons på behandling.",
      handling: "Indlæggelse til i.v. antibiotika.",
      kilder: ["lh-erysipelas", "lh-cellulit", "lh-bakterielle"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "almen", er: "paavirket" }]]
    },
    {
      id: "flag-ansigt",
      tekst: "Erysipelas eller cellulitis i ansigtet.",
      handling: "Indlæggelse (se konflikten om hastegrad).",
      kilder: ["lh-cellulit", "lh-bakterielle", "lh-erysipelas"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "lokalisation", er: "ansigt" }]],
      konflikt: {
        beskrivelse:
          "Lægehåndbogen, Cellulit 2024: akut henvisning ved cellulitis i ansigtet. Lægehåndbogen, Bakterielle hudinfektioner 2025: erysipelas eller flegmone i ansigtet skal indlægges. Lægehåndbogen, Erysipelas 2024: erysipelas i ansigtet er ofte indlæggelseskrævende.",
        kilder: ["lh-cellulit", "lh-bakterielle", "lh-erysipelas"]
      }
    },
    {
      id: "flag-bid",
      tekst:
        "Alvorligt bidsår: led-, sene- eller knogleinvolvering, svær infektion, multiple bid, sepsis eller sår i ansigtet.",
      handling: "Skadestue/hospital, lav tærskel. Led/knogle: røntgen. Ansigtssår: plastikkirurg.",
      kilder: ["lh-bid", "rh-antibiotika-hud"],
      status: "UDKAST",
      fremhaevHvis: [
        [{ felt: "bid", er: "led" }],
        [
          { felt: "udloeser", er: "bid" },
          { felt: "lokalisation", er: "ansigt" }
        ],
        [
          { felt: "udloeser", er: "bid" },
          { felt: "almen", er: "paavirket" }
        ]
      ]
    },
    {
      id: "flag-zoster",
      tekst:
        "Zoster ved øje, øre eller immunsvækkelse: læsioner på næsespidsen (ophthalmicus), facialisparese (oticus, Ramsay Hunt), generaliseret zoster hos immunsvækket.",
      handling: "Ophthalmicus: øjenlæge. Oticus: øre-næse-halslæge. Generaliseret eller påvirket almentilstand: ofte indlæggelse.",
      kilder: ["lh-zoster"],
      status: "UDKAST",
      fremhaevHvis: [
        [{ felt: "roedeflag", er: "naesespids" }],
        [
          { felt: "hudfund", er: "dermatom" },
          { felt: "roedeflag", er: "neuro" }
        ],
        [
          { felt: "hudfund", er: "dermatom" },
          { felt: "baggrund", er: "immun" }
        ]
      ]
    },
    {
      id: "flag-neuroborreliose",
      tekst:
        "Mulig neuroborreliose eller borrelia-carditis: smertefuld radikulitis, perifer facialisparese, subakut lymfocytær meningitis; hjertesymptomer.",
      handling: "Neuroborreliose: infektionsmedicinsk afdeling (lumbalpunktur). Carditis: kardiologisk afdeling.",
      kilder: ["lh-borreliose"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "roedeflag", er: "neuro" }]]
    }
  ],

  differentialdiagnoser: [
    {
      id: "diff-erysipelas",
      navn: "Erysipelas",
      kendetegn: [
        "Overfladisk, oftest gruppe A-streptokokker. Akut debut, feber, oftest påvirket almentilstand.",
        "Skarp afgrænsning, ensidig. Hyppigst underben og ansigt.",
        "Indgangsport: fodsvamp i tåinterstitser, eksem, sår. Ca. hver fjerde får ny episode inden for 3 år."
      ],
      notat: "Erysipelas.",
      foreneligHvis: [[{ felt: "hudfund", er: "skarp" }]],
      kilder: ["lh-erysipelas", "rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "diff-cellulitis",
      navn: "Cellulitis",
      kendetegn: [
        "Dybere end erysipelas og diffust afgrænset. Streptokokker (ca. 60 %) og S. aureus (ca. 30 %).",
        "CRP kan være lav tidligt. Podning giver sjældent udslag uden sår.",
        "Bedring forventes 12–24 timer efter behandlingsstart."
      ],
      notat: "Cellulitis.",
      foreneligHvis: [[{ felt: "hudfund", er: "diffus" }]],
      kilder: ["lh-cellulit"],
      status: "UDKAST"
    },
    {
      id: "diff-impetigo",
      navn: "Impetigo (børnesår)",
      kendetegn: [
        "Honninggule skorper ved næse og mund, eller slappe blærer (bulløs). Oftest S. aureus.",
        "Almentilstand upåvirket. Pod første gang og ved manglende respons, recidiv eller udbrud i familien.",
        "Smitsom, så længe der er sår eller skorper."
      ],
      notat: "Impetigo.",
      foreneligHvis: [[{ felt: "hudfund", er: "skorper" }], [{ felt: "hudfund", er: "blaerer" }]],
      kilder: ["lh-impetigo", "rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "diff-absces",
      navn: "Absces/furunkel",
      kendetegn: [
        "Klinisk diagnose ved fluktuation. Oftest S. aureus.",
        "Furunkel = absces udgået fra en hårsæk; karbunkel = sammenflydende furunkler, ofte med feber.",
        "Recidiv: tænk bærertilstand og diabetes. Obs hidradenitis suppurativa."
      ],
      notat: "Absces.",
      foreneligHvis: [[{ felt: "hudfund", er: "fluktuation" }]],
      kilder: ["lh-abscesser", "lh-bakterielle", "rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "diff-em",
      navn: "Erythema migrans (borrelia)",
      kendetegn: [
        "Velafgrænset rødme > 5 cm, der breder sig over uger, ofte med central opklaring. 3–30 dage efter flåtbid; kun ca. halvdelen husker biddet.",
        "Klinisk diagnose: serologi anbefales ikke. CRP almindeligvis normal.",
        "Profylakse efter flåtbid anbefales ikke (risiko < 2 %)."
      ],
      notat: "Erythema migrans.",
      foreneligHvis: [[{ felt: "hudfund", er: "ring" }]],
      kilder: ["lh-borreliose", "rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "diff-bid",
      navn: "Bidsår (dyr/menneske)",
      kendetegn: [
        "Infektionsrisiko: kattebid op til 80 %, hundebid 5–25 %, menneskebid 15–25 %; højere på hånden.",
        "Hånd sutureres ikke primært. Primær sutur kan overvejes < 6 timer, hvis ingen risikofaktorer.",
        "Rabiesprofylakse i Danmark kun efter flagermusbid; bid i udlandet: vurder risikoen."
      ],
      notat: "Bidsår.",
      foreneligHvis: [[{ felt: "udloeser", er: "bid" }]],
      kilder: ["lh-bid", "rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "diff-zoster",
      navn: "Herpes zoster",
      kendetegn: [
        "Halvsidigt udslæt i et dermatom. Ca. 75 % har prodromale smerter.",
        "Smitter (kan give skoldkopper): undgå kontakt med immunsvækkede, der ikke har haft skoldkopper.",
        "Nye læsioner efter en uge: mistænk immunsvækkelse."
      ],
      notat: "Herpes zoster.",
      foreneligHvis: [[{ felt: "hudfund", er: "dermatom" }]],
      kilder: ["lh-zoster"],
      status: "UDKAST"
    },
    {
      id: "diff-dvt",
      navn: "Dyb venetrombose",
      kendetegn: ["Hævet ben uden infektionstegn, højst let temperaturforhøjelse, CRP ikke forhøjet som ved erysipelas."],
      notat: "Obs dyb venetrombose.",
      foreneligHvis: [
        [
          { felt: "lokalisation", er: "ben" },
          { felt: "feber", er: "nej" }
        ]
      ],
      kilder: ["lh-erysipelas", "lh-cellulit"],
      status: "UDKAST"
    },
    {
      id: "diff-nsti",
      navn: "Nekrotiserende bløddelsinfektion",
      kendetegn: [
        "Udvikler sig over timer: takykardi, lavt BT, påvirket sensorium.",
        "Differentialdiagnose til erysipelas og cellulitis. Se Obs diagnoser."
      ],
      notat: "Obs nekrotiserende bløddelsinfektion.",
      foreneligHvis: [
        [{ felt: "roedeflag", er: "smerter" }],
        [{ felt: "roedeflag", er: "hurtig" }],
        [{ felt: "roedeflag", er: "nekrose" }],
        [{ felt: "roedeflag", er: "krepitation" }]
      ],
      kilder: ["lh-nsti", "lh-cellulit"],
      status: "UDKAST"
    }
  ],

  behandling: [
    // Erysipelas. Antibiotikaforslag afhænger af patient og allergi: kun det punkt, der passer, foreslås.
    {
      id: "beh-erys-penicillin",
      tekst: "Voksne: penicillin V 1 mio. IE (800 mg) × 4 i 5–7 dage.",
      notat: "Penicillin V 1 mio. IE × 4 i 5–7 dage.",
      gaelderFor: ["diff-erysipelas"],
      forslagVed: ["diff-erysipelas"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-erysipelas"],
      status: "UDKAST"
    },
    {
      id: "beh-erys-penicillin-barn",
      tekst: "Børn: penicillin V 50 mg/kg/døgn fordelt på 4 doser i 5–7 dage.",
      notat: "Penicillin V 50 mg/kg/døgn fordelt på 4 doser i 5–7 dage.",
      gaelderFor: ["diff-erysipelas"],
      forslagVed: ["diff-erysipelas"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn20" },
          { felt: "allergi", er: "nej" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "beh-erys-diclox",
      tekst:
        "Mistænkt stafylokokinfektion (diabetes, svigt på penicillin, blærer): tillæg dicloxacillin 1 g × 4. Børn: 50 mg/kg/døgn ÷ 4 (< 20 kg flucloxacillin mikstur).",
      notat: "Tillæg dicloxacillin 1 g × 4 i 5–7 dage.",
      gaelderFor: ["diff-erysipelas"],
      forslagVed: ["diff-erysipelas"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "baggrund", er: "diabetes" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-erysipelas"],
      status: "UDKAST"
    },
    {
      id: "beh-erys-allergi",
      tekst: "Voksne med penicillinallergi: roxithromycin 150 mg × 2 i 5–7 dage. LH: alternativt clindamycin.",
      notat: "Penicillinallergi: roxithromycin 150 mg × 2 i 5–7 dage.",
      gaelderFor: ["diff-erysipelas"],
      forslagVed: ["diff-erysipelas"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-erysipelas"],
      status: "UDKAST"
    },
    {
      id: "beh-erys-allergi-barn",
      tekst: "Børn med penicillinallergi: clarithromycin 15 mg/kg/døgn ÷ 2 i 5–7 dage. Fra 40 kg: roxithromycin 150 mg × 2.",
      notat: "Penicillinallergi: clarithromycin 15 mg/kg/døgn fordelt på 2 doser i 5–7 dage.",
      gaelderFor: ["diff-erysipelas"],
      forslagVed: ["diff-erysipelas"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn20" },
          { felt: "allergi", er: "ja" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "beh-erys-pleje",
      tekst:
        "Optegn rødmens omrids. Elevation. Pod fra indgangsport. Behandl indgangsport (fodsvamp, eksem). Underben: støttebind mod kroniske ødemer. Ingen lokal antibiotika.",
      notat: "Omrids optegnet. Elevation. Indgangsport behandles.",
      gaelderFor: ["diff-erysipelas", "diff-cellulitis"],
      forslagVed: ["diff-erysipelas", "diff-cellulitis"],
      kilder: ["lh-erysipelas", "rh-antibiotika-hud"],
      status: "UDKAST"
    },
    // Cellulitis: kun Lægehåndbogen har et selvstændigt regime (se konflikten).
    {
      id: "beh-cellulitis",
      tekst:
        "Voksne, ukompliceret: penicillin V 2 mio. IE × 4 + dicloxacillin 1 g × 3–4 p.o. Varighed efter respons (LH: op til 3 uger). Paracetamol.",
      notat: "Penicillin V 2 mio. IE × 4 + dicloxacillin 1 g × 4.",
      gaelderFor: ["diff-cellulitis"],
      forslagVed: ["diff-cellulitis"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["lh-cellulit"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Lægehåndbogen, Cellulit 2024: penicillin 2 mio. × 4 + dicloxacillin 1000 mg × 3–4 i op til 3 uger. Region Hovedstadens antibiotikavejledning 2025 har ikke cellulitis som selvstændigt afsnit; erysipelas behandles med penicillin V 1 mio. IE × 4 i 5–7 dage, dicloxacillin tillægges ved mistænkt stafylokokinfektion.",
        kilder: ["lh-cellulit", "rh-antibiotika-hud"]
      }
    },
    {
      id: "beh-cellulitis-allergi",
      tekst: "Voksne med penicillinallergi: roxithromycin 150 mg × 2 eller clindamycin 600 mg × 2–3.",
      notat: "Penicillinallergi: roxithromycin 150 mg × 2.",
      gaelderFor: ["diff-cellulitis"],
      forslagVed: ["diff-cellulitis"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["lh-cellulit"],
      status: "UDKAST"
    },
    // Impetigo: lokal behandling altid; systemisk kun ved udbredte læsioner.
    {
      id: "beh-impetigo-lokal",
      tekst:
        "Klorhexidinsæbe/-creme dagligt eller sæbebad; fusidin kun ved svigt på få læsioner. Pod første gang. Vask håndklæder og sengetøj ved 60°. Børnehave først, når skorperne er faldet af.",
      notat: "Klorhexidinvask dagligt. Podet. Hygiejneråd.",
      gaelderFor: ["diff-impetigo"],
      forslagVed: ["diff-impetigo"],
      kilder: ["rh-antibiotika-hud", "lh-impetigo"],
      status: "UDKAST"
    },
    {
      id: "beh-impetigo-diclox",
      tekst: "Udbredte læsioner, voksne: dicloxacillin 1 g × 4 i 5–7 dage.",
      notat: "Dicloxacillin 1 g × 4 i 5–7 dage.",
      gaelderFor: ["diff-impetigo"],
      forslagVed: ["diff-impetigo"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "udbredning", er: "udbredt" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-impetigo"],
      status: "UDKAST"
    },
    {
      id: "beh-impetigo-diclox-barn",
      tekst: "Udbredte læsioner, børn ≥ 20 kg: dicloxacillin-kapsler 50 mg/kg/døgn ÷ 4 i 5–7 dage.",
      notat: "Dicloxacillin 50 mg/kg/døgn fordelt på 4 doser i 5–7 dage.",
      gaelderFor: ["diff-impetigo"],
      forslagVed: ["diff-impetigo"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn20" },
          { felt: "allergi", er: "nej" },
          { felt: "udbredning", er: "udbredt" }
        ]
      ],
      kilder: ["rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "beh-impetigo-fluclox-barn",
      tekst: "Udbredte læsioner, børn < 20 kg: flucloxacillin mikstur 50 mg/kg/døgn ÷ 4 i 5–7 dage.",
      notat: "Flucloxacillin mikstur 50 mg/kg/døgn fordelt på 4 doser i 5–7 dage.",
      gaelderFor: ["diff-impetigo"],
      forslagVed: ["diff-impetigo"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "nej" },
          { felt: "udbredning", er: "udbredt" }
        ]
      ],
      kilder: ["rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "beh-impetigo-allergi",
      tekst: "Udbredte læsioner og penicillinallergi: voksne roxithromycin 150 mg × 2 i 5–7 dage.",
      notat: "Penicillinallergi: roxithromycin 150 mg × 2 i 5–7 dage.",
      gaelderFor: ["diff-impetigo"],
      forslagVed: ["diff-impetigo"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "ja" },
          { felt: "udbredning", er: "udbredt" }
        ]
      ],
      kilder: ["rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "beh-impetigo-allergi-barn",
      tekst: "Udbredte læsioner og penicillinallergi, børn: clarithromycin 15 mg/kg/døgn ÷ 2 i 5–7 dage. Fra 40 kg: roxithromycin 150 mg × 2.",
      notat: "Penicillinallergi: clarithromycin 15 mg/kg/døgn fordelt på 2 doser i 5–7 dage.",
      gaelderFor: ["diff-impetigo"],
      forslagVed: ["diff-impetigo"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn20" },
          { felt: "allergi", er: "ja" },
          { felt: "udbredning", er: "udbredt" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "ja" },
          { felt: "udbredning", er: "udbredt" }
        ]
      ],
      kilder: ["rh-antibiotika-hud"],
      status: "UDKAST"
    },
    // Absces og furunkulose.
    {
      id: "beh-absces",
      tekst:
        "Incision og drænage i lokalbedøvelse, D+R, evt. dræn. Skyl med saltvand dagligt den første uge. Systemisk antibiotika oftest ikke indiceret.",
      notat: "Incision og drænage. D+R. Ingen antibiotika.",
      gaelderFor: ["diff-absces"],
      forslagVed: ["diff-absces"],
      kilder: ["lh-abscesser"],
      status: "UDKAST"
    },
    {
      id: "beh-furunkulose",
      tekst:
        "Recidiv: pod næse, svælg, aksiller og perineum hos patient og husstand. Klorhexidinsæbe på hele kroppen dagligt i 7–10 dage. Udred for diabetes. Antibiotika kun efter podesvar.",
      notat: "Recidiverende furunkulose: podning for bærertilstand, klorhexidinvask 7–10 dage, blodsukker.",
      gaelderFor: ["diff-absces"],
      forslagVed: ["diff-absces"],
      foreslaaHvis: [[{ felt: "baggrund", er: "recidiv" }]],
      kilder: ["rh-antibiotika-hud", "lh-abscesser", "lh-bakterielle"],
      status: "UDKAST"
    },
    // Erythema migrans.
    {
      id: "beh-em",
      tekst: "Voksne: penicillin V 1,5 mio. IE × 3 i 10 dage. Ingen serologi. Gravide: se konflikten.",
      notat: "Penicillin V 1,5 mio. IE × 3 i 10 dage.",
      gaelderFor: ["diff-em"],
      forslagVed: ["diff-em"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-borreliose"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Gravide: Region Hovedstaden 2025 – konferer med klinisk mikrobiolog. Lægehåndbogen 2025 – penicillin 1,5 mio. IE i 10 dage (anført under multiple EM).",
        kilder: ["rh-antibiotika-hud", "lh-borreliose"]
      }
    },
    {
      id: "beh-em-barn",
      tekst: "Børn: penicillin V 100 mg/kg/døgn (maks. 3 g) i 10 dage. Antal doser: se konflikten.",
      notat: "Penicillin V 100 mg/kg/døgn (maks. 3 g) fordelt på 4 doser i 10 dage.",
      gaelderFor: ["diff-em"],
      forslagVed: ["diff-em"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn20" },
          { felt: "allergi", er: "nej" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-borreliose"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Region Hovedstaden 2025: 100 mg/kg/døgn, maks. 3 g, fordelt på 4 doser i 10 dage. Lægehåndbogen 2025: 0,15 mio. IE/kg/døgn, maks. 4,5 mio. IE, fordelt på 3 doser i 10 dage.",
        kilder: ["rh-antibiotika-hud", "lh-borreliose"]
      }
    },
    {
      id: "beh-em-allergi",
      tekst: "Voksne med penicillinallergi: doxycyclin 100 mg × 2 i 10 dage (startdosis: se konflikten). LH: alternativt cefuroximaxetil 500 mg × 2.",
      notat: "Penicillinallergi: doxycyclin 100 mg × 2 i 10 dage.",
      gaelderFor: ["diff-em"],
      forslagVed: ["diff-em"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-borreliose"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Region Hovedstaden 2025: doxycyclin 100 mg × 2 i 10 dage (voksne og børn over 12 år). Lægehåndbogen 2025: 200 mg × 1 første dag, derefter 100 mg × 2, i alt 10 dage.",
        kilder: ["rh-antibiotika-hud", "lh-borreliose"]
      }
    },
    {
      id: "beh-em-allergi-barn",
      tekst: "Børn med penicillinallergi: 8–12 år doxycyclin; under 8 år azithromycin. Doser: se konflikten.",
      notat: "Penicillinallergi: doxycyclin (8–12 år) eller azithromycin (under 8 år) efter vægt.",
      gaelderFor: ["diff-em"],
      forslagVed: ["diff-em"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn20" },
          { felt: "allergi", er: "ja" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-borreliose"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Doxycyclin 8–12 år: Region Hovedstaden 2025 – 4 mg/kg/døgn fordelt på 2 doser (maks. 100 mg pr. dosis); Lægehåndbogen 2025 – 4 mg/kg (maks. 200 mg) første dag, derefter 2 mg/kg (maks. 100 mg). Azithromycin under 8 år: Region Hovedstaden – 10 mg/kg × 1 i 3 dage, eller 10 mg/kg første døgn og 5 mg/kg i 4 døgn; Lægehåndbogen – 20 mg/kg (maks. 1 g) første døgn, derefter 10 mg/kg (maks. 500 mg) dag 2–5.",
        kilder: ["rh-antibiotika-hud", "lh-borreliose"]
      }
    },
    // Bidsår. Profylakse foreslås kun ved de indikationer, Region H og Lægehåndbogen deler.
    {
      id: "beh-bid-saar",
      tekst:
        "Rens grundigt, fjern dødt væv, D+R fra inficerede sår. Hånd sutureres ikke primært. Tetanus: booster, hvis sidste vaccine > 10 år (fuldt vaccineret) eller > 5 år (kun grundvaccineret).",
      notat: "Bidsår renset og revideret. Tetanusstatus vurderet.",
      gaelderFor: ["diff-bid"],
      forslagVed: ["diff-bid"],
      kilder: ["lh-bid", "rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "beh-bid-profylakse",
      tekst: "Profylakse, voksne: penicillin V 1 mio. IE (800 mg) × 4 i 3 dage. Indikationer: se konflikten.",
      notat: "Antibiotikaprofylakse: penicillin V 1 mio. IE × 4 i 3 dage.",
      gaelderFor: ["diff-bid"],
      forslagVed: ["diff-bid"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "bidinfektion", er: "nej" },
          { felt: "bid", er: "haand" }
        ],
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "bidinfektion", er: "nej" },
          { felt: "bid", er: "dybt" }
        ],
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "bidinfektion", er: "nej" },
          { felt: "baggrund", er: "immun" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-bid"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Indikation: Region Hovedstaden 2025 – alle håndlæsioner, dybe skarpe bid, immunsvækkede. Lægehåndbogen 2024 – desuden knogle-, led- og senelæsioner, knusningslæsioner, alvorlige bidsår, diabetes, leversygdom, alkoholisme, ledimplantater/hjerteklapper; start inden 8 timer.",
        kilder: ["rh-antibiotika-hud", "lh-bid"]
      }
    },
    {
      id: "beh-bid-profylakse-barn",
      tekst: "Profylakse, børn: penicillin V 50 mg/kg/døgn ÷ 4 i 3 dage. Menneskebid: + dicloxacillin/flucloxacillin 50 mg/kg/døgn ÷ 4.",
      notat: "Antibiotikaprofylakse: penicillin V 50 mg/kg/døgn fordelt på 4 doser i 3 dage.",
      gaelderFor: ["diff-bid"],
      forslagVed: ["diff-bid"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn20" },
          { felt: "allergi", er: "nej" },
          { felt: "bidinfektion", er: "nej" },
          { felt: "bid", er: "haand" }
        ],
        [
          { felt: "patient", er: "barn20" },
          { felt: "allergi", er: "nej" },
          { felt: "bidinfektion", er: "nej" },
          { felt: "bid", er: "dybt" }
        ],
        [
          { felt: "patient", er: "barn20" },
          { felt: "allergi", er: "nej" },
          { felt: "bidinfektion", er: "nej" },
          { felt: "baggrund", er: "immun" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "nej" },
          { felt: "bidinfektion", er: "nej" },
          { felt: "bid", er: "haand" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "nej" },
          { felt: "bidinfektion", er: "nej" },
          { felt: "bid", er: "dybt" }
        ],
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "nej" },
          { felt: "bidinfektion", er: "nej" },
          { felt: "baggrund", er: "immun" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-bid"],
      status: "UDKAST"
    },
    {
      id: "beh-bid-menneske",
      tekst: "Menneskebid, voksne: tillæg dicloxacillin 1 g × 4 (profylakse 3 dage). Etableret infektion: også metronidazol 500 mg × 3.",
      notat: "Menneskebid: tillæg dicloxacillin 1 g × 4.",
      gaelderFor: ["diff-bid"],
      forslagVed: ["diff-bid"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "bid", er: "menneske" },
          { felt: "bid", er: "haand" }
        ],
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "bid", er: "menneske" },
          { felt: "bid", er: "dybt" }
        ],
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "bid", er: "menneske" },
          { felt: "baggrund", er: "immun" }
        ],
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "bid", er: "menneske" },
          { felt: "bidinfektion", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-bid"],
      status: "UDKAST"
    },
    {
      id: "beh-bid-infektion",
      tekst: "Etableret infektion, voksne: penicillin V 1 mio. IE (800 mg) × 4 i 10 dage. Børn: 50 mg/kg/døgn ÷ 4. Juster efter D+R.",
      notat: "Inficeret bidsår: penicillin V 1 mio. IE × 4 i 10 dage.",
      gaelderFor: ["diff-bid"],
      forslagVed: ["diff-bid"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "bidinfektion", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-bid"],
      status: "UDKAST"
    },
    {
      id: "beh-bid-allergi",
      tekst:
        "Penicillinallergi, voksne: etableret infektion moxifloxacin 400 mg × 1 i 10 dage (menneskebid: + metronidazol 500 mg × 3). Profylakse og børn: se konflikten.",
      notat: "Penicillinallergi: moxifloxacin 400 mg × 1 i 10 dage.",
      gaelderFor: ["diff-bid"],
      forslagVed: ["diff-bid"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "ja" },
          { felt: "bidinfektion", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-bid"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Profylakse ved penicillinallergi: Region Hovedstaden 2025 – moxifloxacin 400 mg × 1 i 3 dage. Lægehåndbogen 2024 – ceftriaxon 250 mg i.v. som engangsdosis (børn 25 mg/kg). Børn med allergi: Region Hovedstaden – konferer med klinisk mikrobiolog; Lægehåndbogen – ceftriaxon.",
        kilder: ["rh-antibiotika-hud", "lh-bid"]
      }
    },
    // Herpes zoster.
    {
      id: "beh-zoster",
      tekst:
        "Valaciclovir 1 g × 3 i 7 dage (immunkompetente voksne), start inden 72 timer. Indikation: over 50 år, udbredt og smertefuld, øje/øre, immunsvækket.",
      notat: "Valaciclovir 1 g × 3 i 7 dage.",
      gaelderFor: ["diff-zoster"],
      forslagVed: ["diff-zoster"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "varighed", er: "under72" },
          { felt: "alder", er: "50plus" }
        ],
        [
          { felt: "patient", er: "voksen" },
          { felt: "varighed", er: "under72" },
          { felt: "baggrund", er: "immun" }
        ],
        [
          { felt: "patient", er: "voksen" },
          { felt: "varighed", er: "under72" },
          { felt: "udbredning", er: "udbredt" }
        ],
        [
          { felt: "patient", er: "voksen" },
          { felt: "varighed", er: "under72" },
          { felt: "roedeflag", er: "naesespids" }
        ]
      ],
      kilder: ["rh-antibiotika-hud", "lh-zoster"],
      status: "UDKAST"
    }
  ],

  henvisning: [
    {
      id: "hen-indlaeggelse",
      til: "Akut indlæggelse",
      kriterier:
        "Mistanke om nekrotiserende bløddelsinfektion (øjeblikkeligt); påvirket almentilstand eller sepsis (i.v. antibiotika); erysipelas/cellulitis i ansigtet; manglende respons.",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-erysipelas", "diff-cellulitis", "diff-nsti"],
      forslagVed: ["diff-erysipelas", "diff-cellulitis", "diff-nsti"],
      foreslaaHvis: [
        [{ felt: "almen", er: "paavirket" }],
        [{ felt: "lokalisation", er: "ansigt" }],
        [{ felt: "roedeflag", er: "smerter" }],
        [{ felt: "roedeflag", er: "hurtig" }],
        [{ felt: "roedeflag", er: "nekrose" }],
        [{ felt: "roedeflag", er: "krepitation" }]
      ],
      notat: "Indlagt akut.",
      kilder: ["lh-nsti", "lh-erysipelas", "lh-cellulit", "lh-bakterielle"],
      status: "UDKAST"
    },
    {
      id: "hen-bid-hospital",
      til: "Skadestue/hospital (bidsår)",
      kriterier:
        "Led-, sene- eller knogleinvolvering, alvorlige eller multiple bid, svær infektion, sepsis, manglende respons; lav tærskel. Ansigtssår: plastikkirurg.",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-bid"],
      forslagVed: ["diff-bid"],
      foreslaaHvis: [[{ felt: "bid", er: "led" }], [{ felt: "lokalisation", er: "ansigt" }], [{ felt: "almen", er: "paavirket" }]],
      notat: "Henvist akut til skadestue mhp. revision af bidsår.",
      kilder: ["lh-bid", "rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "hen-oejenlaege",
      til: "Øjenlæge (zoster ophthalmicus)",
      kriterier: "Zoster med læsioner på næsespidsen eller ved øjet: fare for skade på cornea.",
      gyldighed: "national",
      gaelderFor: ["diff-zoster"],
      forslagVed: ["diff-zoster"],
      foreslaaHvis: [[{ felt: "roedeflag", er: "naesespids" }]],
      notat: "Henvist til øjenlæge mhp. zoster ophthalmicus.",
      kilder: ["lh-zoster"],
      status: "UDKAST"
    },
    {
      id: "hen-oenh",
      til: "Øre-næse-halslæge (zoster oticus)",
      kriterier: "Zoster ved øret, evt. med facialisparese (Ramsay Hunt).",
      gyldighed: "national",
      gaelderFor: ["diff-zoster"],
      forslagVed: ["diff-zoster"],
      foreslaaHvis: [[{ felt: "roedeflag", er: "neuro" }]],
      notat: "Henvist til øre-næse-halslæge mhp. zoster oticus.",
      kilder: ["lh-zoster"],
      status: "UDKAST"
    },
    {
      id: "hen-infektionsmedicin",
      til: "Infektionsmedicinsk afdeling (neuroborreliose)",
      kriterier: "Mistanke om neuroborreliose (radikulitis, facialisparese, meningitis) eller sjældne manifestationer med tvivl om diagnosen. Carditis: kardiologi.",
      gyldighed: "national",
      gaelderFor: ["diff-em"],
      forslagVed: ["diff-em"],
      foreslaaHvis: [[{ felt: "roedeflag", er: "neuro" }]],
      notat: "Henvist til infektionsmedicinsk afdeling mhp. neuroborreliose.",
      kilder: ["lh-borreliose"],
      status: "UDKAST"
    },
    {
      id: "hen-privat-dermatolog",
      til: "Privatpraktiserende speciallæge i dermatologi",
      kriterier:
        "Komplicerede eller meget udbredte impetigo; hidradenitis med vedvarende symptomer. Elektive henvisninger til hospitalsdermatologi modtages kun fra speciallægepraksis (Region H).",
      hast: "elektiv",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-impetigo", "diff-absces"],
      notat: "Henvist til praktiserende dermatolog.",
      kilder: ["lh-impetigo", "lh-bakterielle", "rh-dermatologi"],
      status: "UDKAST"
    },
    {
      id: "hen-kirurgi-absces",
      til: "Kirurgisk/ortopædkirurgisk afdeling (absces)",
      kriterier: "Absces, der kræver omfattende analgesi eller er teknisk vanskelig i almen praksis. Perianal absces: som regel kirurg.",
      gyldighed: "national",
      gaelderFor: ["diff-absces"],
      notat: "Henvist til kirurgisk vurdering af absces.",
      kilder: ["lh-abscesser"],
      status: "UDKAST"
    },
    {
      id: "hen-diabetes-saar",
      til: "Diabetesklinik/sårcenter",
      kriterier: "Inficeret diabetisk sår: lav tærskel for kontakt.",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-erysipelas", "diff-cellulitis"],
      forslagVed: ["diff-erysipelas", "diff-cellulitis"],
      foreslaaHvis: [
        [
          { felt: "baggrund", er: "diabetes" },
          { felt: "udloeser", er: "saar" }
        ]
      ],
      notat: "Kontakt til diabetesklinik/sårcenter mhp. diabetisk sår.",
      kilder: ["rh-antibiotika-hud"],
      status: "UDKAST"
    },
    {
      id: "hen-mrsa",
      til: "MRSA-rådgivning",
      kriterier:
        "Påvist MRSA: bærerbehandling efter MRSA-teamet Herlev (3868 6712, kl. 9–15) eller MRSA VidenCenter Hvidovre (3862 2429, kl. 8–15.30). Systemisk behandling aftales med klinisk mikrobiologisk afdeling.",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-absces", "diff-impetigo"],
      notat: "MRSA: kontakt til MRSA-rådgivning.",
      kilder: ["rh-antibiotika-hud"],
      status: "UDKAST"
    }
  ]
};
