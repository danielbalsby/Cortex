import type { Region } from "./typer";

// HALS / TONSILLER  (infektionsblokken)
//
// Sådan retter du: se vejledningen øverst i knae.ts – opbygningen er den samme.
//
// Første udsnit af infektionsblokken (2026-12-11). Bevidst kort: det hyppige forløb
// (Centor → strep A → penicillin eller symptomatisk) og de få alvorlige ting, der ikke
// må overses. Centor-kriterierne er fire selvstændige felter, og Cortex tæller point (se score
// nedenfor); behandlingspunkterne gengiver kildernes tærskler.
//
// Alt nedenfor er UDKAST skrevet 2026-12-11 ud fra de anførte kilder, som alle er
// åbnet og læst den dag. Kun du sætter status: "GODKENDT".
//
// Gennemgang 2026-12-11 (infektionsfaglig review): antibiotikaforslag afhænger nu af alder,
// allergi og episode (foreslaaHvis), feber registreres med tærskel, og tre nye konflikter er
// navngivet (virale symptomer, behandlingssvigt, dyrkning for gr. C/G).
//
// 2026-12-14 (Daniels ønske): hoste/snue, alarm og tonsiller er flervalg med et "nej/ingen/upåfaldende",
// der udelukker de andre. Hævede tonsiller registreres, men giver ikke Centor-point (ingen af de tre
// kilder har hævelse som kriterium). DSAM, Lægehåndbogen og Region H's Centor-afsnit er genlæst den dag.
//
// 2026-12-15 (Daniels ønske): "Tonsillektomeret" er et udelukkende valg under Tonsiller. Tonsilkriteriet
// tælles som vurderet med 0 point. DSAM 2024, Lægehåndbogen 2026 og Region H 2025 er genlæst den dag
// og omtaler ikke tonsillektomerede (hverken Centor eller podning); det står i konflikten under score.
//
// Kilderne er uenige om feber-tærsklen i Centor (DSAM ≥ 38 °C; Lægehåndbogen og
// Region Hovedstaden ≥ 38,5 °C), om aldersmodificeret Centor og om antal døgndoser
// penicillin til børn. Konflikterne er navngivet i de berørte punkter.

export const hals: Region = {
  id: "hals",
  navn: "Hals/tonsiller",

  grupper: [
    {
      id: "anamnese",
      titel: "Anamnese",
      felter: [
        {
          // Styrer kun, hvilken dosis der foreslås (børn/voksne). Skrives ikke i notatet: alderen står i journalen.
          id: "alder",
          label: "Alder",
          type: "enkelt",
          kunTilFlag: true,
          hjaelp:
            "Styrer dosisforslaget. Under 3 år er tonsillitis næsten altid viral, med atypiske symptomer (Lægehåndbogen 2026: Streptokokhalsinfektion)",
          valg: [
            { id: "barn", label: "Barn", notat: "Barn." },
            { id: "voksen", label: "Voksen", notat: "Voksen." }
          ]
        },
        {
          id: "varighed",
          label: "Varighed",
          type: "enkelt",
          valg: [
            { id: "dage", label: "Få dage", notat: "Halssmerter i få dage." },
            { id: "uge", label: "Over en uge", notat: "Halssmerter i over en uge." }
          ]
        },
        {
          id: "feber",
          label: "Feber",
          type: "enkelt",
          hjaelp:
            "Centor-kriterie. Tærskel: DSAM ≥ 38 °C; Lægehåndbogen > 38,5 °C; Region H ≥ 38,5 °C (DSAM 2024, Lægehåndbogen 2026, Region H 2025)",
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen feber." },
            { id: "lav", label: "38–38,4", notat: "Feber 38–38,4 °C." },
            { id: "hoej", label: "≥ 38,5", notat: "Feber ≥ 38,5 °C." }
          ]
        },
        {
          // Flervalg: kun fravær af hoste er et Centor-point (DSAM 2024, Region H 2025, Lægehåndbogen 2026).
          // Snue og hæshed tæller ikke i Centor, men Region H fraråder test ved et af de tre symptomer.
          id: "hoste",
          label: "Hoste/snue",
          type: "flere",
          hjaelp:
            "Fravær af hoste giver 1 Centor-point. Region H: ingen test eller antibiotika ved hoste, snue eller hæshed (Region H 2025). Lægehåndbogen: viral årsag sandsynlig ved ≥ 2 forkølelsessymptomer (LH 2026)",
          valg: [
            { id: "nej", label: "Nej", alene: true, notat: "Ingen hoste, snue eller hæshed." },
            { id: "hoste", label: "Hoste", notat: "Hoste." },
            { id: "snue", label: "Snue", notat: "Snue." },
            { id: "haeshed", label: "Hæshed", notat: "Hæshed." }
          ]
        },
        {
          id: "tidligere",
          label: "Tidligere",
          type: "enkelt",
          valg: [
            { id: "foerste", label: "Første episode", notat: "Første episode." },
            { id: "recidiv", label: "Recidiv", notat: "Recidiv efter nylig behandlet halsbetændelse." },
            { id: "gentagne", label: "Gentagne", notat: "Gentagne halsbetændelser." }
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
            { id: "ingen", label: "Ingen", alene: true, notat: "Ingen savlen, stridor/åndenød, trismus, sløvhed eller udslæt." },
            { id: "savlen", label: "Savler/kan ikke synke spyt", notat: "Savler og kan ikke synke spyt." },
            { id: "stridor", label: "Stridor/åndenød", notat: "Stridor eller åndenød." },
            { id: "trismus", label: "Trismus", notat: "Trismus." },
            { id: "paavirket", label: "Sløv/forvirret", notat: "Sløv eller forvirret." },
            { id: "udslaet", label: "Udslæt", notat: "Hududslæt." }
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
          id: "tonsiller",
          label: "Tonsiller",
          type: "flere",
          hjaelp:
            "Centor-point kun for belægninger; hævelse er ikke et kriterium. LH: \"Højrøde tonsiller, ofte med ekssudat/belægninger\" (DSAM 2024, Region H 2025, Lægehåndbogen 2026)",
          valg: [
            { id: "upaafaldende", label: "Upåfaldende", alene: true, notat: "Tonsiller upåfaldende." },
            { id: "roede", label: "Rødme", notat: "Røde tonsiller." },
            { id: "belaegninger", label: "Belægninger", notat: "Tonsilbelægninger." },
            { id: "haevede", label: "Hævede", notat: "Hævede tonsiller." },
            {
              id: "tonsillektomeret",
              label: "Tonsillektomeret",
              alene: true,
              hjaelp:
                "Tonsilkriteriet i Centor giver 0 point; Centor er højst 3. Kilderne omtaler ikke tonsillektomerede (DSAM 2024, Region H 2025, Lægehåndbogen 2026)",
              notat: "Tonsillektomeret."
            }
          ]
        },
        {
          id: "peritonsillaert",
          label: "Asymmetri",
          type: "enkelt",
          valg: [
            { id: "nej", label: "Nej", notat: "Symmetrisk svælg, uvula midtstillet." },
            { id: "ja", label: "Ja", notat: "Ensidig peritonsillær hævelse, uvula forskudt." }
          ]
        },
        {
          id: "lymfeknuder",
          label: "Lymfeknuder",
          type: "enkelt",
          valg: [
            { id: "nej", label: "Ikke ømme", notat: "Ingen ømme, forstørrede halslymfeknuder." },
            { id: "ja", label: "Ømme, forstørrede", notat: "Ømme, forstørrede forreste halslymfeknuder." }
          ]
        },
        {
          id: "strepa",
          label: "Strep A",
          type: "enkelt",
          valg: [
            { id: "negativ", label: "Negativ", notat: "Strep A-test negativ." },
            { id: "positiv", label: "Positiv", notat: "Strep A-test positiv." }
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
    { overskrift: "S", felter: ["varighed", "feber", "hoste", "tidligere", "allergi", "roedeflag", "anamnese-tekst"] },
    { overskrift: "O", felter: ["tonsiller", "peritonsillaert", "lymfeknuder", "strepa", "objektivt-tekst"] }
  ],

  kilder: [
    {
      id: "dsam-luftveje",
      udgiver: "DSAM",
      dansk: true,
      titel: "Akutte luftvejsinfektioner – diagnostik og behandling (2. udgave), afsnit Akut faryngo-tonsillit s. 18–23",
      aar: 2024,
      url: "https://content.dsam.dk/guides/vejlednings-pdf/k9-6733754-akutte-luftvejsinfektioner---indhold-final.pdf",
      sidstTjekket: "2026-12-15"
    },
    {
      id: "lh-streptokokhals",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Streptokokhalsinfektion",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/svaelget-midterste-del/streptokokhalsinfektion/",
      sidstTjekket: "2026-12-15"
    },
    {
      id: "lh-peritonsillaer-absces",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Peritonsillær absces",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/svaelget-midterste-del/peritonsillaer-absces/",
      sidstTjekket: "2026-12-11"
    },
    {
      id: "lh-epiglottitis",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Epiglottitis, akut",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/paediatri/tilstande-og-sygdomme/infektioner/epiglottit-akut/",
      sidstTjekket: "2026-12-11"
    },
    {
      id: "rh-antibiotika",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Antibiotikavejledning for primærsektoren (opdateret 25.11.2025), Akut faryngo-tonsillitis s. 6",
      aar: 2025,
      url: "https://www.sundhed.dk/content/cms/21/103521_20251125-antibiotikavejledning-for-primrsektoren.pdf",
      sidstTjekket: "2026-12-15"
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

  // Centor tælles af Cortex (Daniels valg 2026-12-11): ren sammenlægning af kildernes egne kriterier.
  // Feber-tærsklen er forskellig, så scoren tælles efter begge, og begge vises, når de giver forskellige tal.
  // Scoren skrives i O:, når alle fire kriterier er vurderet.
  score: {
    navn: "Centor",
    notatAfsnit: "O",
    varianter: [
      {
        id: "dsam",
        navn: "DSAM ≥ 38 °C",
        kilder: ["dsam-luftveje"],
        kriterier: [
          { label: "Feber", felt: "feber", hvis: [[{ felt: "feber", er: "lav" }], [{ felt: "feber", er: "hoej" }]] },
          { label: "Tonsilbelægninger", felt: "tonsiller", hvis: [[{ felt: "tonsiller", er: "belaegninger" }]] },
          { label: "Ømme, forstørrede lymfeknuder", felt: "lymfeknuder", hvis: [[{ felt: "lymfeknuder", er: "ja" }]] },
          {
            label: "Ingen hoste",
            felt: "hoste",
            hvis: [[{ felt: "hoste", er: "nej" }], [{ felt: "hoste", er: "snue" }], [{ felt: "hoste", er: "haeshed" }]],
            medmindre: [[{ felt: "hoste", er: "hoste" }]]
          }
        ]
      },
      {
        id: "lh-rh",
        navn: "LH/Region H ≥ 38,5 °C",
        kilder: ["lh-streptokokhals", "rh-antibiotika"],
        kriterier: [
          { label: "Feber", felt: "feber", hvis: [[{ felt: "feber", er: "hoej" }]] },
          { label: "Tonsilbelægninger", felt: "tonsiller", hvis: [[{ felt: "tonsiller", er: "belaegninger" }]] },
          { label: "Ømme, forstørrede lymfeknuder", felt: "lymfeknuder", hvis: [[{ felt: "lymfeknuder", er: "ja" }]] },
          {
            label: "Ingen hoste",
            felt: "hoste",
            hvis: [[{ felt: "hoste", er: "nej" }], [{ felt: "hoste", er: "snue" }], [{ felt: "hoste", er: "haeshed" }]],
            medmindre: [[{ felt: "hoste", er: "hoste" }]]
          }
        ]
      }
    ],
    trin: [
      { fra: 0, til: 1, tekst: "0–1: hverken strep A-test eller antibiotika." },
      { fra: 2, til: 3, tekst: "2–3: strep A-test. Positiv: antibiotika. Negativ: ingen antibiotika." },
      { fra: 4, til: 4, tekst: "4: antibiotika kan overvejes uden test (LH: ved almen påvirkning, ellers test)." }
    ],
    kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"],
    status: "UDKAST",
    konflikt: {
      beskrivelse:
        "Feber: DSAM 2024 ≥ 38 °C; Lægehåndbogen 2026 > 38,5 °C; Region Hovedstaden 2025 ≥ 38,5 °C. Lægehåndbogen bruger aldersmodificeret Centor (under 3 år −1, 3–14 år +1, ≥ 45 år −1), som Cortex ikke tæller med; DSAM fraråder aldersmodifikation. Region Hovedstaden: ingen test ved hoste, snue eller hæshed uanset point. Tonsilkriteriet: DSAM 2024 og Region Hovedstaden 2025 – belægninger; Lægehåndbogen 2026 – \"Højrøde tonsiller, ofte med ekssudat/belægninger\". Cortex giver kun point for belægninger; hævede tonsiller giver ikke point. Tonsillektomerede: ingen af de tre kilder omtaler dem (tjekket 2026-12-15); Cortex tæller tonsilkriteriet som 0 point, så Centor er højst 3.",
      kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"]
    }
  },

  roedeFlag: [
    {
      id: "flag-epiglottitis",
      tekst:
        "Mulig epiglottitis: savler og kan ikke synke spyt, inspiratorisk stridor, sidder foroverlænet, hæs eller grødet stemme. De fleste danske tilfælde er voksne.",
      handling:
        "Akut indlæggelse: varsl sygehuset straks, transport siddende og lægeledsaget. Forsøg ikke inspektion af svælget, og giv intet per os.",
      kilder: ["lh-epiglottitis"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "roedeflag", er: "savlen" }], [{ felt: "roedeflag", er: "stridor" }]]
    },
    {
      id: "flag-peritonsillaer",
      tekst:
        "Mulig peritonsillær absces: tiltagende halssmerter, trismus, grødet stemme, ensidig peritonsillær hævelse, uvula forskudt mod den raske side, påvirket almentilstand.",
      handling: "Akut henvisning til øre-næse-halslæge eller ØNH-afdeling.",
      kilder: ["lh-peritonsillaer-absces", "lh-streptokokhals", "rh-antibiotika"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "roedeflag", er: "trismus" }], [{ felt: "peritonsillaert", er: "ja" }]]
    },
    {
      id: "flag-dyb-absces",
      tekst: "Mulig para- eller retrofaryngeal absces: halssvulst, tiltagende synkebesvær eller åndedrætsbesvær.",
      handling: "Akut indlæggelse.",
      kilder: ["lh-streptokokhals"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "roedeflag", er: "stridor" }]]
    },
    {
      // Faretegnene er DSAM's generelle faretegn ved luftvejsinfektion; handlingen er Lægehåndbogens
      // for invasiv GAS-infektion. To kilder sat sammen – vurder, om du vil have det sådan.
      id: "flag-invasiv",
      tekst:
        "Mulig alvorlig/invasiv infektion: meget høj feber, sløvhed, forvirring eller hududslæt (fx bakteriæmi, meningitis, nekrotiserende fasciitis).",
      handling: "Akut indlæggelse ved mistanke om invasiv GAS-infektion.",
      kilder: ["dsam-luftveje", "lh-streptokokhals"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "roedeflag", er: "paavirket" }], [{ felt: "roedeflag", er: "udslaet" }]]
    }
  ],

  differentialdiagnoser: [
    {
      id: "diff-gas",
      navn: "Streptokoktonsillitis (gruppe A)",
      kendetegn: [
        "Centor: feber, tonsilbelægninger, ømme forstørrede forreste halslymfeknuder, ingen hoste (1 point hver).",
        "Ca. 30 % af halsbetændelser er bakterielle; GAS hyppigst hos 3–15-årige.",
        "Strep A-test: sensitivitet ca. 85 % (DSAM) / > 90 % (LH), specificitet ca. 95 %; positivt svar tages som sandt.",
        "Skarlagensfeber: diffust rødt, gåsehudsagtigt udslæt, der bleger ved tryk og sparer området om munden; senere hindbærtunge og afskalning."
      ],
      notat: "Akut streptokoktonsillitis.",
      foreneligHvis: [[{ felt: "strepa", er: "positiv" }]],
      kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Feber-tærskel: DSAM 2024 ≥ 38 °C; Lægehåndbogen 2026 > 38,5 °C og Region Hovedstaden 2025 ≥ 38,5 °C. Lægehåndbogen bruger aldersmodificeret Centor (3–14 år +1, ≥ 45 år −1); DSAM fraråder aldersmodifikation.",
        kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"]
      }
    },
    {
      id: "diff-viral",
      navn: "Viral faryngitis",
      kendetegn: [
        "Ca. 70 % af halsbetændelser skyldes virus.",
        "Hoste, snue eller hæshed taler for virus (hvor mange symptomer der skal til: se konflikten under Centor 0–1).",
        "Under 3 år: næsten altid viral; symptomerne kan være atypiske (nedsat appetit, feber, mavesmerter, kvalme/opkastning)."
      ],
      notat: "Viral faryngitis.",
      foreneligHvis: [
        [{ felt: "hoste", er: "hoste" }],
        [{ felt: "hoste", er: "snue" }],
        [{ felt: "hoste", er: "haeshed" }],
        [{ felt: "strepa", er: "negativ" }]
      ],
      kilder: ["dsam-luftveje", "rh-antibiotika", "lh-streptokokhals"],
      status: "UDKAST"
    },
    {
      id: "diff-mono",
      navn: "Mononukleose",
      kendetegn: [
        "Snigende debut; tonsilbelægninger (obs mononukleose).",
        "Hurtigtest bliver først positiv efter 7–10 dage; EBV-serologi ved fortsat mistanke."
      ],
      notat: "Mulig mononukleose.",
      foreneligHvis: [
        [
          { felt: "tonsiller", er: "belaegninger" },
          { felt: "strepa", er: "negativ" }
        ]
      ],
      kilder: ["lh-streptokokhals", "rh-antibiotika"],
      status: "UDKAST"
    },
    {
      id: "diff-cg-fuso",
      navn: "Streptokokker gr. C/G eller Fusobacterium necrophorum",
      kendetegn: [
        "Negativ strep A-test, men mistanke om bakteriel årsag.",
        "Fusobacterium især hos teenagere og unge voksne; Lemierres syndrom er meget sjældent."
      ],
      notat: "Mulig bakteriel tonsillitis med negativ strep A-test.",
      foreneligHvis: [
        [
          { felt: "strepa", er: "negativ" },
          { felt: "tonsiller", er: "belaegninger" }
        ]
      ],
      kilder: ["rh-antibiotika", "dsam-luftveje"],
      status: "UDKAST"
    },
    {
      id: "diff-pta",
      navn: "Peritonsillær absces",
      kendetegn: [
        "Trismus, grødet stemme, ensidig hævelse, uvula forskudt, påvirket almentilstand.",
        "Under 1 % af behandlede streptokoktonsillitter."
      ],
      notat: "Mistanke om peritonsillær absces.",
      foreneligHvis: [[{ felt: "roedeflag", er: "trismus" }], [{ felt: "peritonsillaert", er: "ja" }]],
      kilder: ["lh-peritonsillaer-absces", "lh-streptokokhals"],
      status: "UDKAST"
    }
  ],

  behandling: [
    {
      id: "beh-centor-lav",
      tekst:
        "Centor 0–1: hverken strep A-test eller antibiotika. Tydelige virale symptomer (hoste, snue, hæshed) taler også imod test og antibiotika.",
      notat: "Centor 0–1: ingen test eller antibiotika.",
      gaelderFor: ["diff-viral"],
      kilder: ["dsam-luftveje", "rh-antibiotika", "lh-streptokokhals"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Virale symptomer: Region Hovedstaden 2025 – ingen test og ingen antibiotika, hvis blot ét af hoste, snue eller hæshed er til stede. Lægehåndbogen 2026 – viral årsag sandsynlig ved mindst 2 af hoste/hæshed, løbende næse, muskel- og ledsmerter. DSAM 2024 – fravær af hoste er ét Centor-point; hoste og snue nævnes som tegn på virus.",
        kilder: ["rh-antibiotika", "lh-streptokokhals", "dsam-luftveje"]
      }
    },
    {
      id: "beh-centor-test",
      tekst: "Centor 2–3: strep A-test (pod begge tonsiller). Positiv: antibiotika. Negativ: ingen antibiotika. CRP bruges ikke rutinemæssigt.",
      notat: "Strep A-test taget.",
      kilder: ["dsam-luftveje", "rh-antibiotika", "lh-streptokokhals"],
      status: "UDKAST"
    },
    {
      id: "beh-centor-4",
      tekst: "Centor 4: antibiotika kan overvejes uden test.",
      notat: "Centor 4: antibiotika uden test.",
      gaelderFor: ["diff-gas"],
      kilder: ["dsam-luftveje", "lh-streptokokhals"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "DSAM 2024: især hos teenagere og unge voksne; ved negativ test kan podning overvejes. Lægehåndbogen 2026: uden test ved almen påvirkning, ellers hurtigtest; overvej mononukleose ved snigende debut.",
        kilder: ["dsam-luftveje", "lh-streptokokhals"]
      }
    },
    // Antibiotikaforslagene afhænger af alder, allergi og episode: kun det punkt, der passer med
    // lægens svar, foreslås (foreslaaHvis). Er et af felterne ubesvaret, foreslås intet antibiotikum.
    {
      id: "beh-penicillin",
      tekst: "Voksne: penicillin V 1 mio. IE (660 mg) × 4 i 5 dage; 800 mg × 4 kan også bruges.",
      notat: "Penicillin V 1 mio. IE × 4 i 5 dage.",
      gaelderFor: ["diff-gas"],
      forslagVed: ["diff-gas"],
      foreslaaHvis: [
        [
          { felt: "alder", er: "voksen" },
          { felt: "allergi", er: "nej" },
          { felt: "tidligere", er: "foerste" }
        ]
      ],
      kilder: ["dsam-luftveje", "rh-antibiotika", "lh-streptokokhals"],
      status: "UDKAST"
    },
    {
      id: "beh-penicillin-barn",
      tekst: "Børn: penicillin V 50 mg/kg/døgn fordelt på 3 doser i 5 dage.",
      notat: "Penicillin V 50 mg/kg/døgn fordelt på 3 doser i 5 dage.",
      gaelderFor: ["diff-gas"],
      forslagVed: ["diff-gas"],
      foreslaaHvis: [
        [
          { felt: "alder", er: "barn" },
          { felt: "allergi", er: "nej" },
          { felt: "tidligere", er: "foerste" }
        ]
      ],
      kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"],
      status: "UDKAST",
      konflikt: {
        beskrivelse: "Børn: fordelt på 3 doser (DSAM 2024, Lægehåndbogen 2026) mod 4 doser (Region Hovedstaden 2025).",
        kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"]
      }
    },
    {
      id: "beh-allergi",
      tekst:
        "Voksne med penicillinallergi: roxithromycin 150 mg × 2 i 5 dage. Lægehåndbogen nævner også clarithromycin 500 mg × 2 i 5 dage.",
      notat: "Penicillinallergi: roxithromycin 150 mg × 2 i 5 dage.",
      gaelderFor: ["diff-gas"],
      forslagVed: ["diff-gas"],
      foreslaaHvis: [
        [
          { felt: "alder", er: "voksen" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["dsam-luftveje", "rh-antibiotika", "lh-streptokokhals"],
      status: "UDKAST"
    },
    {
      id: "beh-allergi-barn",
      tekst:
        "Børn med penicillinallergi: clarithromycin oral suspension 15 mg/kg/døgn fordelt på 2 doser i 5 dage. Fra 40 kg kan roxithromycin 150 mg × 2 i 5 dage bruges (Region Hovedstaden).",
      notat: "Penicillinallergi: clarithromycin 15 mg/kg/døgn fordelt på 2 doser i 5 dage.",
      gaelderFor: ["diff-gas"],
      forslagVed: ["diff-gas"],
      foreslaaHvis: [
        [
          { felt: "alder", er: "barn" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["dsam-luftveje", "rh-antibiotika", "lh-streptokokhals"],
      status: "UDKAST"
    },
    {
      id: "beh-recidiv",
      tekst: "Første recidiv: penicillin V i samme dosis som ovenfor, men i 10 dage.",
      notat: "Recidiv: penicillin V i 10 dage.",
      gaelderFor: ["diff-gas"],
      forslagVed: ["diff-gas"],
      foreslaaHvis: [
        [
          { felt: "tidligere", er: "recidiv" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"],
      status: "UDKAST"
    },
    {
      id: "beh-gentagne",
      tekst:
        "Behandlingssvigt eller gentagne recidiver: amoxicillin/clavulansyre 500/125 mg × 3 i 7 dage eller clindamycin 600 mg × 2 i 7 dage. Børn: amoxicillin/clavulansyre 50/12,5 mg/kg/døgn fordelt på 3 doser i 7 dage. Overvej podning af husstanden.",
      notat: "Behandlingssvigt/gentagne recidiver: amoxicillin/clavulansyre 500/125 mg × 3 i 7 dage.",
      gaelderFor: ["diff-gas"],
      kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Behandlingssvigt: DSAM 2024 og Lægehåndbogen 2026 – amoxicillin/clavulansyre eller clindamycin; Region Hovedstaden 2025 – penicillin V i 10 dage. Gentagne recidiver: DSAM og Lægehåndbogen som ovenfor; Region Hovedstaden – behandling efter podesvar eller konference med klinisk mikrobiologi.",
        kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"]
      }
    },
    {
      id: "beh-dyrkning",
      tekst:
        "Negativ strep A, men fortsat mistanke om bakteriel årsag: svælgpodning til dyrkning; angiv mistanke om Fusobacterium necrophorum på rekvisitionen. Evt. konference med klinisk mikrobiologi. Man kan vente op til 4–5 dage fra symptomdebut på svar uden øget risiko for immunologiske komplikationer.",
      notat: "Svælgpodning til dyrkning.",
      gaelderFor: ["diff-cg-fuso"],
      forslagVed: ["diff-cg-fuso"],
      kilder: ["rh-antibiotika", "dsam-luftveje", "lh-streptokokhals"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Gruppe C/G: Region Hovedstaden 2025 – overvej dyrkning for S. dysgalactiae (gr. C/G) eller Fusobacterium. DSAM 2024 – gr. C/G skal ikke undersøges rutinemæssigt; dyrkning kun i særlige tilfælde (mistanke om Fusobacterium, uafklarede recidiver).",
        kilder: ["rh-antibiotika", "dsam-luftveje"]
      }
    },
    {
      id: "beh-mono",
      tekst: "Mononukleose-hurtigtest er først positiv efter 7–10 dage; EBV-serologi ved fortsat mistanke.",
      notat: "Mononukleosetest/EBV-serologi.",
      gaelderFor: ["diff-mono"],
      forslagVed: ["diff-mono"],
      kilder: ["lh-streptokokhals"],
      status: "UDKAST"
    },
    {
      id: "beh-symptomatisk",
      tekst:
        "Symptomatisk: paracetamol kan overvejes. Uden antibiotika er halvdelen symptomfri efter 3 dage og 90 % efter 7 dage; antibiotika forkorter forløbet ca. 16 timer (NNT 6).",
      notat: "Symptomatisk behandling, evt. paracetamol.",
      gaelderFor: ["diff-viral", "diff-mono"],
      forslagVed: ["diff-viral"],
      kilder: ["dsam-luftveje"],
      status: "UDKAST"
    },
    {
      id: "beh-sikkerhedsnet",
      tekst:
        "Sikkerhedsnet: kontakt ved forværring eller manglende bedring inden for 3–5 dage. Nævn trismus og faretegn (meget høj feber, sløvhed, forvirring, udslæt): egen læge, vagtlæge, 1813 eller 112.",
      notat: "Sikkerhedsnet: kontakt ved forværring, trismus eller manglende bedring inden for 3–5 dage.",
      gaelderFor: ["diff-gas", "diff-viral", "diff-mono", "diff-cg-fuso"],
      forslagVed: ["diff-gas", "diff-viral", "diff-mono", "diff-cg-fuso"],
      kilder: ["lh-streptokokhals", "dsam-luftveje"],
      status: "UDKAST"
    },
    {
      id: "beh-institution",
      tekst: "Børn kan komme i institution 2 døgn efter start af antibiotika, hvis almentilstanden er god og barnet er feberfrit.",
      notat: "Institution 2 døgn efter start af antibiotika, når feberfri og i god almentilstand.",
      gaelderFor: ["diff-gas"],
      foreslaaHvis: [[{ felt: "alder", er: "barn" }]], // foreslås aldrig (intet forslagVed); folder punktet sammen hos voksne
      kilder: ["lh-streptokokhals"],
      status: "UDKAST"
    }
  ],

  henvisning: [
    {
      id: "hen-pta",
      til: "Øre-næse-hals (akut)",
      kriterier: "Mistanke om peritonsillær absces: akut til øre-næse-halslæge eller ØNH-afdeling.",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-pta"],
      forslagVed: ["diff-pta"],
      foreslaaHvis: [[{ felt: "roedeflag", er: "trismus" }], [{ felt: "peritonsillaert", er: "ja" }]],
      notat: "Henvist akut til ØNH mhp. peritonsillær absces.",
      kilder: ["lh-peritonsillaer-absces", "lh-streptokokhals", "rh-antibiotika"],
      status: "UDKAST"
    },
    {
      id: "hen-oenh-recidiv",
      til: "Privatpraktiserende øre-næse-halslæge",
      kriterier:
        "Recidiverende tonsillitis (tonsillektomi overvejes ved ≥ 5 episoder på 1 år eller ≥ 3 om året i 2 år; børn under 15 år kun efter nøje overvejelse), tidligere peritonsillær absces eller gentagne behandlingssvigt. Sikringsgruppe 1 kræver ikke henvisning.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-gas"],
      forslagVed: ["diff-gas"],
      foreslaaHvis: [[{ felt: "tidligere", er: "gentagne" }]],
      notat: "Henvist til ØNH-speciallæge mhp. recidiverende tonsillitis.",
      kilder: ["lh-streptokokhals", "sundhed-sikringsgrupper"],
      status: "UDKAST"
    }
  ]
};
