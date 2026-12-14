import type { Region } from "./typer";

// BIHULER / AKUT RHINOSINUITIS  (infektionsblokken)
//
// Sådan retter du: se vejledningen øverst i knae.ts – opbygningen er den samme.
//
// Tredje udsnit af infektionsblokken (2026-12-14), bygget som hals.ts og lunger.ts. Bevidst kort:
// det hyppige forløb (viral/postviral → symptomatisk; ≥ 3 af 5 kriterier → overvej penicillin V)
// og de få ting, der ikke må overses (orbital/intrakraniel komplikation, næse-/bihulecancer).
//
// Alt nedenfor er UDKAST skrevet 2026-12-14 ud fra de anførte kilder, som alle er åbnet og læst
// den dag. Kun du sætter status: "GODKENDT".
//
// De fem kriterier for bakteriel infektion (misfarvet flåd, stærk lokal smerte, feber, CRP, tofaset
// forløb – mindst 3) er ens i DSAM, Region H og Lægehåndbogen og tælles af Cortex (som Centor).
// Feber-tærsklen er forskellig (DSAM ≥ 38,0 °C; Region H og LH > 38,0 °C), så scoren tælles efter
// begge. CRP "Ikke målt" er vurderet uden point; notatet skriver, at CRP ikke er målt.
//
// Kilderne er uenige om børnedosis, varighed af penicillin, førstevalg ved penicillinallergi og
// behandlingssvigt. Konflikterne er navngivet i de berørte punkter. Antibiotika foreslås kun ud fra
// Region H/DSAM (det, kilderne er enige om, eller den regionale vejledning, hvor kun den og LH findes).

export const bihuler: Region = {
  id: "bihuler",
  navn: "Bihuler",

  grupper: [
    {
      id: "anamnese",
      titel: "Anamnese",
      felter: [
        {
          // Styrer kun dosisforslaget. Skrives ikke i notatet: alderen står i journalen.
          id: "patient",
          label: "Patient",
          type: "enkelt",
          kunTilFlag: true,
          hjaelp:
            "Styrer dosisforslaget. Region H bruger voksendosis penicillin V ved > 40 kg eller > 12 år (pneumoniafsnittet, Region H 2025). DSAM's afsnit gælder kun voksne (DSAM 2024)",
          valg: [
            { id: "voksen", label: "Voksen", notat: "Voksen." },
            { id: "barn", label: "Barn", notat: "Barn." }
          ]
        },
        {
          id: "varighed",
          label: "Varighed",
          type: "enkelt",
          hjaelp:
            "Viral < 10 dage; postviral > 10 dage og < 12 uger; kronisk ≥ 12 uger (DSAM 2024, Lægehåndbogen 2026)",
          valg: [
            { id: "under10", label: "< 10 dage", notat: "Symptomer i under 10 dage." },
            { id: "mellem", label: "10 dage–12 uger", notat: "Symptomer i over 10 dage, under 12 uger." },
            { id: "over12", label: "≥ 12 uger", notat: "Symptomer i 12 uger eller mere." }
          ]
        },
        {
          // Flervalg: misfarvet flåd, stærk lokal smerte og tofaset forløb er tre af de fem kriterier for bakteriel infektion.
          id: "symptomer",
          label: "Symptomer",
          type: "flere",
          hjaelp:
            "Bakteriel ved ≥ 3 af: misfarvet flåd, stærk lokal smerte, tofaset forløb (forværring efter bedring), feber, CRP ≥ 50 (DSAM 2024, Region H 2025, LH 2026). Dårlig lugt/smag: tænk odontogen (LH 2026)",
          valg: [
            { id: "stoppet", label: "Tilstoppet næse", notat: "Tilstoppet næse." },
            { id: "misfarvet", label: "Misfarvet flåd", notat: "Misfarvet næseflåd." },
            { id: "smerte", label: "Stærk lokal smerte", notat: "Stærk lokal smerte over bihule." },
            { id: "lugtesans", label: "Nedsat lugtesans", notat: "Nedsat lugtesans." },
            { id: "tofaset", label: "Tofaset forløb", notat: "Tofaset forløb med forværring efter bedring." },
            { id: "lugtsmag", label: "Dårlig lugt/smag", notat: "Dårlig lugt eller smag." }
          ]
        },
        {
          id: "feber",
          label: "Feber",
          type: "enkelt",
          hjaelp: "Kriterie for bakteriel infektion. Tærskel: DSAM ≥ 38,0 °C; Region H og Lægehåndbogen > 38,0 °C (DSAM 2024, Region H 2025, LH 2026)",
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen feber." },
            { id: "38", label: "38,0", notat: "Temperatur 38,0 °C." },
            { id: "over38", label: "> 38,0", notat: "Feber over 38,0 °C." }
          ]
        },
        {
          id: "episode",
          label: "Episode",
          type: "enkelt",
          valg: [
            { id: "foerste", label: "Første", notat: "Første episode." },
            { id: "svigt", label: "Behandlingssvigt", notat: "Manglende effekt af igangværende antibiotikabehandling." },
            { id: "gentagne", label: "Gentagne (≥ 4/år)", notat: "Gentagne episoder, mindst 4 om året." }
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
              notat: "Ingen synsforstyrrelser, hævelse om øje/ansigt, voldsom hovedpine, neurologiske udfald, ensidig stenose eller blodigt sekret."
            },
            { id: "oeje", label: "Hævelse om øje/ansigt", notat: "Rødme eller hævelse omkring øje eller i ansigtet." },
            { id: "syn", label: "Synsforstyrrelse", notat: "Synsforstyrrelser eller dobbeltsyn." },
            { id: "hovedpine", label: "Voldsom hovedpine", notat: "Voldsom frontal hovedpine." },
            { id: "neuro", label: "Sløv/neuro-udfald", notat: "Nedsat bevidsthed eller neurologiske udfald." },
            { id: "ensidig", label: "Ensidig stenose/blod", notat: "Ensidig næsestenose eller blodigt sekret." }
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
          id: "crp",
          label: "CRP",
          type: "enkelt",
          hjaelp:
            "Kriterie ved ≥ 50 mg/l (DSAM 2024, Region H 2025). Normal CRP taler imod bakteriel infektion. LH: supplement ved tvivl, især efter over en uges symptomer (LH 2026)",
          valg: [
            { id: "under50", label: "< 50", notat: "CRP under 50 mg/l." },
            { id: "over50", label: "≥ 50", notat: "CRP 50 mg/l eller derover." },
            { id: "ikke", label: "Ikke målt", notat: "CRP ikke målt." }
          ]
        },
        {
          id: "objektivt-tekst",
          label: "Supplerende",
          type: "tekst",
          pladsholder: "Fx temperatur (ingen navn/CPR)"
        }
      ]
    }
  ],

  notat: [
    { overskrift: "S", felter: ["varighed", "symptomer", "feber", "episode", "allergi", "roedeflag", "anamnese-tekst"] },
    { overskrift: "O", felter: ["crp", "objektivt-tekst"] }
  ],

  kilder: [
    {
      id: "dsam-luftveje-bihuler",
      udgiver: "DSAM",
      dansk: true,
      titel: "Akutte luftvejsinfektioner – diagnostik og behandling (2. udgave), afsnit Akut rhinosinuit s. 23–27",
      aar: 2024,
      url: "https://content.dsam.dk/guides/vejlednings-pdf/k9-6733754-akutte-luftvejsinfektioner---indhold-final.pdf",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "rh-antibiotika-bihuler",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Antibiotikavejledning for primærsektoren (opdateret 25.11.2025), Akut sinuitis s. 5",
      aar: 2025,
      url: "https://www.sundhed.dk/content/cms/21/103521_20251125-antibiotikavejledning-for-primrsektoren.pdf",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-bihulebetaendelse",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Bihulebetændelse, akut",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/naese-og-bihuler/bihulebetaendelse-akut/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-bihulebetaendelse-kronisk",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Bihulebetændelse, kronisk",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/naese-og-bihuler/bihulebetaendelse-kronisk/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-naese-bihulecancer",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Næse- og bihulecancer",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/naese-og-bihuler/naese-og-bihulecancer/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "ugeskr-rhinosinuitis",
      udgiver: "Ugeskrift for Læger",
      dansk: true,
      titel: "Stevens EM, Pedersen CK, Guldager M, von Buchwald C. Akutte og kroniske næsebihulebetændelser. Ugeskr Læger 2025;187:V03250241",
      aar: 2025,
      url: "https://content.ugeskriftet.dk/sites/default/files/V03250241_WEB.pdf",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "sikringsgruppe-1-oenh",
      udgiver: "sundhed.dk",
      dansk: true,
      titel: "Sundhedskort og sikringsgrupper (gruppe 1: ingen henvisning til øre-næse-halslæge)",
      aar: 2026,
      url: "https://cms.sundhed.dk/Home/Borger/patientrettigheder/sygesikring-og-laegevalg/sundhedskort-og-sikringsgrupper",
      sidstTjekket: "2026-12-14"
    }
  ],

  // Kriterierne for bakteriel infektion tælles af Cortex (som Centor): ren sammenlægning af kildernes
  // egne fem kriterier. Feber-tærsklen er forskellig, så scoren tælles efter begge. Skrives i O:, når
  // alle fem er vurderet.
  score: {
    navn: "Bakterielle kriterier",
    notatAfsnit: "O",
    varianter: [
      {
        id: "dsam",
        navn: "DSAM ≥ 38,0 °C",
        kilder: ["dsam-luftveje-bihuler"],
        kriterier: [
          { label: "Misfarvet flåd", felt: "symptomer", hvis: [[{ felt: "symptomer", er: "misfarvet" }]] },
          { label: "Stærk lokal smerte", felt: "symptomer", hvis: [[{ felt: "symptomer", er: "smerte" }]] },
          { label: "Feber", felt: "feber", hvis: [[{ felt: "feber", er: "38" }], [{ felt: "feber", er: "over38" }]] },
          { label: "CRP ≥ 50", felt: "crp", hvis: [[{ felt: "crp", er: "over50" }]] },
          { label: "Tofaset forløb", felt: "symptomer", hvis: [[{ felt: "symptomer", er: "tofaset" }]] }
        ]
      },
      {
        id: "rh-lh",
        navn: "Region H/LH > 38,0 °C",
        kilder: ["rh-antibiotika-bihuler", "lh-bihulebetaendelse"],
        kriterier: [
          { label: "Misfarvet flåd", felt: "symptomer", hvis: [[{ felt: "symptomer", er: "misfarvet" }]] },
          { label: "Stærk lokal smerte", felt: "symptomer", hvis: [[{ felt: "symptomer", er: "smerte" }]] },
          { label: "Feber", felt: "feber", hvis: [[{ felt: "feber", er: "over38" }]] },
          { label: "CRP ≥ 50", felt: "crp", hvis: [[{ felt: "crp", er: "over50" }]] },
          { label: "Tofaset forløb", felt: "symptomer", hvis: [[{ felt: "symptomer", er: "tofaset" }]] }
        ]
      }
    ],
    trin: [
      { fra: 0, til: 2, tekst: "0–2: ikke kriterier for bakteriel infektion. CRP kan supplere ved tvivl (LH)." },
      {
        fra: 3,
        til: 5,
        tekst: "3–5: støtter bakteriel infektion. Antibiotika gavner mest ved vedvarende symptomer eller forværring efter 5–10 dage (DSAM)."
      }
    ],
    kilder: ["dsam-luftveje-bihuler", "rh-antibiotika-bihuler", "lh-bihulebetaendelse"],
    status: "UDKAST",
    konflikt: {
      beskrivelse:
        "Feber: DSAM 2024 ≥ 38,0 °C; Region Hovedstaden 2025 og Lægehåndbogen 2026 over 38,0 °C. CRP: DSAM og Region Hovedstaden ≥ 50 mg/l; Lægehåndbogen \"forhøjet CRP\" i kriterielisten og \"over 50 mg/l kan understøtte\" i teksten. CRP \"Ikke målt\" giver intet point.",
      kilder: ["dsam-luftveje-bihuler", "rh-antibiotika-bihuler", "lh-bihulebetaendelse"]
    }
  },

  roedeFlag: [
    {
      id: "flag-orbital",
      tekst:
        "Mulig orbital eller ossøs komplikation: rødme eller hævelse om øje, ansigt eller pande, synsforstyrrelser, dobbeltsyn. Kan give blindhed.",
      handling: "Akut til ØNH-afdeling (øjeblikkelig undersøgelse og behandling).",
      kilder: ["dsam-luftveje-bihuler", "lh-bihulebetaendelse", "ugeskr-rhinosinuitis"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "roedeflag", er: "oeje" }], [{ felt: "roedeflag", er: "syn" }]]
    },
    {
      id: "flag-intrakraniel",
      tekst:
        "Mulig intrakraniel komplikation (meningitis, absces): voldsom frontal hovedpine, nedsat bevidsthed, neurologiske udfald.",
      handling: "Akut til ØNH-afdeling.",
      kilder: ["dsam-luftveje-bihuler", "lh-bihulebetaendelse", "ugeskr-rhinosinuitis"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "roedeflag", er: "hovedpine" }], [{ felt: "roedeflag", er: "neuro" }]]
    },
    {
      id: "flag-cancer",
      tekst:
        "Mulig næse-/bihulecancer: ensidig næsestenose, blodigt eller purulent sekret, ansigts-/orbitasmerter, nedsat trigeminussensibilitet, hævelse i kind eller gane. Risiko: træstøv, rygning.",
      handling: "Akut til øre-næse-halslæge i kræftpakke for hoved-halskræft.",
      kilder: ["lh-naese-bihulecancer"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "roedeflag", er: "ensidig" }]]
    }
  ],

  differentialdiagnoser: [
    {
      id: "diff-viral",
      navn: "Viral rhinosinuitis (forkølelse)",
      kendetegn: ["Under 10 dage. Langt de fleste tilfælde."],
      notat: "Viral rhinosinuitis.",
      foreneligHvis: [[{ felt: "varighed", er: "under10" }]],
      kilder: ["dsam-luftveje-bihuler", "lh-bihulebetaendelse", "rh-antibiotika-bihuler"],
      status: "UDKAST"
    },
    {
      id: "diff-postviral",
      navn: "Postviral rhinosinuitis",
      kendetegn: ["10 dage–12 uger (før 10 dage kun ved markant forværring).", "Kun 0,5–2 % bliver bakterielle."],
      notat: "Postviral rhinosinuitis.",
      foreneligHvis: [[{ felt: "varighed", er: "mellem" }]],
      kilder: ["dsam-luftveje-bihuler", "lh-bihulebetaendelse"],
      status: "UDKAST"
    },
    {
      id: "diff-bakteriel",
      navn: "Akut bakteriel rhinosinuitis",
      kendetegn: [
        "≥ 3 af 5: misfarvet flåd, stærk lokal smerte (ofte ensidig), tofaset forløb, feber, CRP ≥ 50.",
        "Antibiotika gavner mest ved vedvarende symptomer eller forværring efter 5–10 dage. NNT 19; forebygger ikke komplikationer."
      ],
      notat: "Akut bakteriel rhinosinuitis.",
      // Mindst 3 af de 5 kriterier (samme kriterier som scoren; feber efter begge tærskler). Kun fremhævning.
      foreneligHvis: [
        [{ felt: "symptomer", er: "misfarvet" }, { felt: "symptomer", er: "smerte" }, { felt: "feber", er: "38" }],
        [{ felt: "symptomer", er: "misfarvet" }, { felt: "symptomer", er: "smerte" }, { felt: "feber", er: "over38" }],
        [{ felt: "symptomer", er: "misfarvet" }, { felt: "symptomer", er: "smerte" }, { felt: "crp", er: "over50" }],
        [{ felt: "symptomer", er: "misfarvet" }, { felt: "symptomer", er: "smerte" }, { felt: "symptomer", er: "tofaset" }],
        [{ felt: "symptomer", er: "misfarvet" }, { felt: "feber", er: "38" }, { felt: "crp", er: "over50" }],
        [{ felt: "symptomer", er: "misfarvet" }, { felt: "feber", er: "over38" }, { felt: "crp", er: "over50" }],
        [{ felt: "symptomer", er: "misfarvet" }, { felt: "feber", er: "38" }, { felt: "symptomer", er: "tofaset" }],
        [{ felt: "symptomer", er: "misfarvet" }, { felt: "feber", er: "over38" }, { felt: "symptomer", er: "tofaset" }],
        [{ felt: "symptomer", er: "misfarvet" }, { felt: "crp", er: "over50" }, { felt: "symptomer", er: "tofaset" }],
        [{ felt: "symptomer", er: "smerte" }, { felt: "feber", er: "38" }, { felt: "crp", er: "over50" }],
        [{ felt: "symptomer", er: "smerte" }, { felt: "feber", er: "over38" }, { felt: "crp", er: "over50" }],
        [{ felt: "symptomer", er: "smerte" }, { felt: "feber", er: "38" }, { felt: "symptomer", er: "tofaset" }],
        [{ felt: "symptomer", er: "smerte" }, { felt: "feber", er: "over38" }, { felt: "symptomer", er: "tofaset" }],
        [{ felt: "symptomer", er: "smerte" }, { felt: "crp", er: "over50" }, { felt: "symptomer", er: "tofaset" }],
        [{ felt: "feber", er: "38" }, { felt: "crp", er: "over50" }, { felt: "symptomer", er: "tofaset" }],
        [{ felt: "feber", er: "over38" }, { felt: "crp", er: "over50" }, { felt: "symptomer", er: "tofaset" }]
      ],
      kilder: ["dsam-luftveje-bihuler", "rh-antibiotika-bihuler", "lh-bihulebetaendelse", "ugeskr-rhinosinuitis"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Indikation for antibiotika: DSAM 2024 og Region Hovedstaden 2025 – ≥ 3 af de 5 kriterier. Lægehåndbogen 2026 – også > 10 dage uden bedring, høj feber, udtalte ensidige smerter, påvirket almentilstand eller mistanke om komplikation. Ugeskr Læger 2025 – svære eller langvarige (> 10 dage) tilfælde.",
        kilder: ["dsam-luftveje-bihuler", "rh-antibiotika-bihuler", "lh-bihulebetaendelse", "ugeskr-rhinosinuitis"]
      }
    },
    {
      id: "diff-odontogen",
      navn: "Odontogen rhinosinuitis",
      kendetegn: ["Ensidige symptomer med dårlig lugt eller smag.", "Luftvejssymptomer kan mangle."],
      notat: "Mulig odontogen rhinosinuitis.",
      foreneligHvis: [[{ felt: "symptomer", er: "lugtsmag" }]],
      kilder: ["lh-bihulebetaendelse"],
      status: "UDKAST"
    },
    {
      id: "diff-kronisk",
      navn: "Kronisk rhinosinuitis",
      kendetegn: ["≥ 12 uger: stoppet næse eller flåd + ansigtstryk eller nedsat lugtesans.", "Bekræftes ved endoskopi og/eller CT."],
      notat: "Kronisk rhinosinuitis.",
      foreneligHvis: [[{ felt: "varighed", er: "over12" }]],
      kilder: ["lh-bihulebetaendelse-kronisk", "dsam-luftveje-bihuler"],
      status: "UDKAST"
    },
    {
      id: "diff-kompliceret",
      navn: "Kompliceret rhinosinuitis (orbital, ossøs, intrakraniel)",
      kendetegn: ["Yderst sjælden. Faresignaler: se røde flag."],
      notat: "Mistanke om kompliceret rhinosinuitis.",
      foreneligHvis: [
        [{ felt: "roedeflag", er: "oeje" }],
        [{ felt: "roedeflag", er: "syn" }],
        [{ felt: "roedeflag", er: "hovedpine" }],
        [{ felt: "roedeflag", er: "neuro" }]
      ],
      kilder: ["dsam-luftveje-bihuler", "lh-bihulebetaendelse", "ugeskr-rhinosinuitis"],
      status: "UDKAST"
    },
    {
      id: "diff-andre",
      navn: "Andre årsager til næsegener eller ansigtssmerter",
      kendetegn: ["Allergisk rhinitis, migræne, tensionshovedpine, trigeminusneuralgi, TMD, tandsmerter, malign sygdom."],
      notat: "Overvejet anden årsag til næsegener/ansigtssmerter.",
      foreneligHvis: [[{ felt: "roedeflag", er: "ensidig" }]],
      kilder: ["lh-bihulebetaendelse", "lh-naese-bihulecancer"],
      status: "UDKAST"
    }
  ],

  behandling: [
    {
      id: "beh-symptomatisk",
      tekst:
        "Saltvandsskylning, analgetika, xylometazolin højst 7–10 dage. Uden antibiotika er halvdelen raske efter 1 uge, 64 % efter 2 uger.",
      notat: "Saltvandsskylning, analgetika, evt. xylometazolin højst 7–10 dage.",
      gaelderFor: ["diff-viral", "diff-postviral", "diff-bakteriel"],
      forslagVed: ["diff-viral", "diff-postviral"],
      kilder: ["dsam-luftveje-bihuler", "rh-antibiotika-bihuler", "lh-bihulebetaendelse"],
      status: "UDKAST"
    },
    {
      id: "beh-steroid",
      tekst: "Nasalsteroid kan overvejes ved symptomer > 10 dage eller samtidig allergisk rhinitis. Beskeden effekt.",
      notat: "Nasalsteroid.",
      gaelderFor: ["diff-postviral", "diff-bakteriel"],
      kilder: ["dsam-luftveje-bihuler", "lh-bihulebetaendelse", "ugeskr-rhinosinuitis"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "DSAM 2024: højdosis nasalsteroid kan overvejes, hvis ikke bedre efter mindst 10 dage (sparsom evidens). Lægehåndbogen 2026: kan overvejes ved moderate symptomer, især ved samtidig allergisk rhinitis. Ugeskr Læger 2025: som supplement ved symptomer over 10 dage.",
        kilder: ["dsam-luftveje-bihuler", "lh-bihulebetaendelse", "ugeskr-rhinosinuitis"]
      }
    },
    // Antibiotikaforslagene afhænger af patient, allergi og episode: kun det punkt, der passer med
    // lægens svar, foreslås (foreslaaHvis). Er et af felterne ubesvaret, foreslås intet antibiotikum.
    {
      id: "beh-penicillin",
      tekst: "Voksne: penicillin V 1 mio. IE (660 mg) × 4 i 5 dage; 800 mg × 4 er ligeværdigt.",
      notat: "Penicillin V 1 mio. IE × 4 i 5 dage.",
      gaelderFor: ["diff-bakteriel"],
      forslagVed: ["diff-bakteriel"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "episode", er: "foerste" }
        ]
      ],
      kilder: ["dsam-luftveje-bihuler", "rh-antibiotika-bihuler", "lh-bihulebetaendelse"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Varighed: DSAM 2024 og Region Hovedstaden 2025 – 5 dage; Lægehåndbogen 2026 – 5–7 dage; Ugeskr Læger 2025 – penicillin V 1 mio. IE eller amoxicillin 500 mg × 4 i 7 dage.",
        kilder: ["dsam-luftveje-bihuler", "rh-antibiotika-bihuler", "lh-bihulebetaendelse", "ugeskr-rhinosinuitis"]
      }
    },
    {
      id: "beh-penicillin-barn",
      tekst: "Børn: penicillin V 50 mg/kg/døgn fordelt på 4 doser i 5 dage.",
      notat: "Penicillin V 50 mg/kg/døgn fordelt på 4 doser i 5 dage.",
      gaelderFor: ["diff-bakteriel"],
      forslagVed: ["diff-bakteriel"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "nej" },
          { felt: "episode", er: "foerste" }
        ]
      ],
      kilder: ["rh-antibiotika-bihuler", "lh-bihulebetaendelse"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Region Hovedstaden 2025: 50 mg/kg/døgn fordelt på 4 doser i 5 dage. Lægehåndbogen 2026: 33–66 mg/kg/døgn fordelt på 3–4 doser i 5–7 dage. DSAM 2024 omfatter kun voksne.",
        kilder: ["rh-antibiotika-bihuler", "lh-bihulebetaendelse", "dsam-luftveje-bihuler"]
      }
    },
    {
      id: "beh-allergi",
      tekst: "Voksne med penicillinallergi: roxithromycin 150 mg × 2 i 5 dage.",
      notat: "Penicillinallergi: roxithromycin 150 mg × 2 i 5 dage.",
      gaelderFor: ["diff-bakteriel"],
      forslagVed: ["diff-bakteriel"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["dsam-luftveje-bihuler", "rh-antibiotika-bihuler", "lh-bihulebetaendelse"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "DSAM 2024 og Region Hovedstaden 2025: roxithromycin. Lægehåndbogen 2026: doxycyclin som førstevalg (200 mg dag 1, derefter 100 mg dagligt i 6 dage), alternativt roxithromycin.",
        kilder: ["dsam-luftveje-bihuler", "rh-antibiotika-bihuler", "lh-bihulebetaendelse"]
      }
    },
    {
      id: "beh-allergi-barn",
      tekst:
        "Børn med penicillinallergi: clarithromycin oral suspension 15 mg/kg/døgn fordelt på 2 doser i 5 dage. Fra 40 kg kan roxithromycin 150 mg × 2 i 5 dage bruges.",
      notat: "Penicillinallergi: clarithromycin 15 mg/kg/døgn fordelt på 2 doser i 5 dage.",
      gaelderFor: ["diff-bakteriel"],
      forslagVed: ["diff-bakteriel"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-bihuler", "lh-bihulebetaendelse"],
      status: "UDKAST",
      konflikt: {
        beskrivelse: "Varighed: Region Hovedstaden 2025 – 5 dage; Lægehåndbogen 2026 – 7,5 mg/kg × 2 i 7 dage.",
        kilder: ["rh-antibiotika-bihuler", "lh-bihulebetaendelse"]
      }
    },
    {
      id: "beh-svigt",
      tekst:
        "Svigt eller recidiv, voksne: revurdér diagnosen. Amoxicillin/clavulansyre 500/125 mg × 3 i 7 dage eller doxycyclin 200 mg dag 1, derefter 100 mg × 1 i 6 dage.",
      notat: "Behandlingssvigt: amoxicillin/clavulansyre 500/125 mg × 3 i 7 dage.",
      gaelderFor: ["diff-bakteriel"],
      forslagVed: ["diff-bakteriel"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "episode", er: "svigt" }
        ]
      ],
      kilder: ["dsam-luftveje-bihuler", "lh-bihulebetaendelse", "rh-antibiotika-bihuler"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "DSAM 2024 og Lægehåndbogen 2026: skift til amoxicillin/clavulansyre eller doxycyclin (LH: ved manglende effekt efter 3–5 døgn). Region Hovedstaden 2025: henvis evt. til øre-næse-halslæge.",
        kilder: ["dsam-luftveje-bihuler", "lh-bihulebetaendelse", "rh-antibiotika-bihuler"]
      }
    },
    {
      id: "beh-svigt-barn",
      tekst: "Behandlingssvigt, børn under 40 kg: amoxicillin/clavulansyre 50/12,5 mg/kg/døgn fordelt på 3 doser i 7 dage.",
      notat: "Behandlingssvigt: amoxicillin/clavulansyre 50/12,5 mg/kg/døgn fordelt på 3 doser i 7 dage.",
      gaelderFor: ["diff-bakteriel"],
      forslagVed: ["diff-bakteriel"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "nej" },
          { felt: "episode", er: "svigt" }
        ]
      ],
      kilder: ["lh-bihulebetaendelse"],
      status: "UDKAST"
    },
    {
      id: "beh-odontogen",
      tekst:
        "Tandårsagen behandles (tandlæge). Antibiotika med anaerob dækning, fx amoxicillin/clavulansyre; voksne evt. + metronidazol 400 mg × 3 i 7–10 dage.",
      notat: "Tandlæge mhp. behandling af tandfokus.",
      gaelderFor: ["diff-odontogen"],
      forslagVed: ["diff-odontogen"],
      kilder: ["lh-bihulebetaendelse"],
      status: "UDKAST"
    },
    {
      id: "beh-kronisk",
      tekst:
        "Lokalsteroid i mindst 2 måneder og daglig saltvandsskylning. Ikke antibiotika rutinemæssigt.",
      notat: "Lokalsteroid i mindst 2 måneder og daglig saltvandsskylning.",
      gaelderFor: ["diff-kronisk"],
      forslagVed: ["diff-kronisk"],
      kilder: ["lh-bihulebetaendelse-kronisk"],
      status: "UDKAST"
    },
    {
      id: "beh-sikkerhedsnet",
      tekst:
        "Varer typisk 2–3 uger. Kontakt ved forværring eller manglende bedring; straks ved syns- eller øjengener, hævelse i ansigtet, voldsom hovedpine eller sløvhed.",
      notat: "Varer typisk 2–3 uger. Kontakt ved forværring; straks ved syns- eller øjengener, voldsom hovedpine eller sløvhed.",
      gaelderFor: ["diff-viral", "diff-postviral", "diff-bakteriel", "diff-odontogen"],
      forslagVed: ["diff-viral", "diff-postviral", "diff-bakteriel", "diff-odontogen"],
      kilder: ["dsam-luftveje-bihuler"],
      status: "UDKAST"
    }
  ],

  henvisning: [
    {
      id: "hen-akut-oenh",
      til: "ØNH-afdeling (akut)",
      kriterier: "Mistanke om orbital eller intrakraniel komplikation.",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-kompliceret"],
      forslagVed: ["diff-kompliceret"],
      foreslaaHvis: [
        [{ felt: "roedeflag", er: "oeje" }],
        [{ felt: "roedeflag", er: "syn" }],
        [{ felt: "roedeflag", er: "hovedpine" }],
        [{ felt: "roedeflag", er: "neuro" }]
      ],
      notat: "Henvist akut til ØNH-afdeling mhp. kompliceret rhinosinuitis.",
      kilder: ["lh-bihulebetaendelse", "ugeskr-rhinosinuitis", "dsam-luftveje-bihuler"],
      status: "UDKAST"
    },
    {
      id: "hen-kraeftpakke",
      til: "Øre-næse-halslæge (kræftpakke)",
      kriterier: "Mistanke om næse-/bihulecancer: akut i kræftpakkeforløb for hoved-halskræft.",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-andre"],
      forslagVed: ["diff-andre"],
      foreslaaHvis: [[{ felt: "roedeflag", er: "ensidig" }]],
      notat: "Henvist akut i kræftpakkeforløb for hoved-halskræft.",
      kilder: ["lh-naese-bihulecancer"],
      status: "UDKAST"
    },
    {
      id: "hen-privat-oenh",
      til: "Privatpraktiserende øre-næse-halslæge",
      kriterier:
        "≥ 4 episoder om året, kronisk forløb, behandlingssvigt, odontogen årsag, ensidige symptomer eller polypper. Sikringsgruppe 1: ingen henvisning nødvendig.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-bakteriel", "diff-postviral", "diff-kronisk", "diff-odontogen"],
      forslagVed: ["diff-bakteriel", "diff-postviral"],
      foreslaaHvis: [[{ felt: "episode", er: "gentagne" }]],
      notat: "Henvist til øre-næse-halslæge mhp. recidiverende rhinosinuitis.",
      kilder: [
        "dsam-luftveje-bihuler",
        "lh-bihulebetaendelse",
        "lh-bihulebetaendelse-kronisk",
        "rh-antibiotika-bihuler",
        "sikringsgruppe-1-oenh"
      ],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Kronisk: DSAM 2024 henviser ved kronisk rhinosinuitis (≥ 12 uger); Lægehåndbogen 2026 ved symptomer over 12 uger trods tilstrækkelig medicinsk behandling (lokalsteroid i mindst 2 måneder). Derfor foreslås henvisningen kun automatisk ved ≥ 4 episoder om året, ikke ved kronisk forløb.",
        kilder: ["dsam-luftveje-bihuler", "lh-bihulebetaendelse-kronisk"]
      }
    }
  ]
};
