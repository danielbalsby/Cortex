import type { Region } from "./typer";

// HALS / TONSILLER  (infektionsblokken)
//
// Sådan retter du: se vejledningen øverst i knae.ts – opbygningen er den samme.
//
// Første udsnit af infektionsblokken (2026-12-11). Bevidst kort: det hyppige forløb
// (Centor → strep A → penicillin eller symptomatisk) og de få alvorlige ting, der ikke
// må overses. Centor-kriterierne er fire selvstændige felter; Cortex tæller ikke point
// (ingen score-logik) – behandlingspunkterne gengiver kildernes tærskler.
//
// Alt nedenfor er UDKAST skrevet 2026-12-11 ud fra de anførte kilder, som alle er
// åbnet og læst den dag. Kun du sætter status: "GODKENDT".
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
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen feber." },
            { id: "ja", label: "Ja", notat: "Feber." }
          ]
        },
        {
          id: "hoste",
          label: "Hoste/snue",
          type: "enkelt",
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen hoste eller snue." },
            { id: "ja", label: "Ja", notat: "Hoste, snue eller hæshed." }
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
          type: "enkelt",
          valg: [
            { id: "upaafaldende", label: "Upåfaldende", notat: "Tonsiller upåfaldende." },
            { id: "roede", label: "Røde", notat: "Røde tonsiller uden belægninger." },
            { id: "belaegninger", label: "Belægninger", notat: "Tonsilbelægninger." }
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
      sidstTjekket: "2026-12-11"
    },
    {
      id: "lh-streptokokhals",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Streptokokhalsinfektion",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/oere-naese-hals/tilstande-og-sygdomme/svaelget-midterste-del/streptokokhalsinfektion/",
      sidstTjekket: "2026-12-11"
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
      sidstTjekket: "2026-12-11"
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
        "Strep A-test: sensitivitet ca. 85 % (DSAM) / > 90 % (LH), specificitet ca. 95 %; positivt svar tages som sandt."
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
        "Hoste, snue eller hæshed taler imod streptokokker: hverken test eller antibiotika."
      ],
      notat: "Viral faryngitis.",
      foreneligHvis: [[{ felt: "hoste", er: "ja" }], [{ felt: "strepa", er: "negativ" }]],
      kilder: ["dsam-luftveje", "rh-antibiotika"],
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
      tekst: "Centor 0–1, eller hoste, snue eller hæshed: hverken strep A-test eller antibiotika.",
      notat: "Centor 0–1: ingen test eller antibiotika.",
      gaelderFor: ["diff-viral"],
      kilder: ["dsam-luftveje", "rh-antibiotika", "lh-streptokokhals"],
      status: "UDKAST"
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
    {
      id: "beh-penicillin",
      tekst:
        "Penicillin V 1 mio. IE (660 mg) × 4 i 5 dage; 800 mg (1,2 mio. IE) × 4 er ligeværdigt. Børn: 50 mg/kg/døgn i 5 dage.",
      notat: "Penicillin V 1 mio. IE × 4 i 5 dage.",
      gaelderFor: ["diff-gas"],
      forslagVed: ["diff-gas"],
      kilder: ["dsam-luftveje", "rh-antibiotika", "lh-streptokokhals"],
      status: "UDKAST",
      konflikt: {
        beskrivelse: "Børn: fordelt på 3 doser (DSAM 2024, Lægehåndbogen 2026) mod 4 doser (Region Hovedstaden 2025).",
        kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"]
      }
    },
    {
      id: "beh-allergi",
      tekst:
        "Penicillinallergi: roxithromycin 150 mg × 2 i 5 dage. Børn: clarithromycin 15 mg/kg/døgn fordelt på 2 doser i 5 dage.",
      notat: "Penicillinallergi: roxithromycin 150 mg × 2 i 5 dage.",
      gaelderFor: ["diff-gas"],
      kilder: ["dsam-luftveje", "rh-antibiotika", "lh-streptokokhals"],
      status: "UDKAST"
    },
    {
      id: "beh-recidiv",
      tekst:
        "Første recidiv eller behandlingssvigt: penicillin V i 10 dage. Gentagne recidiver: amoxicillin/clavulansyre 500/125 mg × 3 i 7 dage eller clindamycin 600 mg × 2 i 7 dage. Ved recidiv kan husstand podes.",
      notat: "Recidiv: penicillin V i 10 dage.",
      gaelderFor: ["diff-gas"],
      kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Gentagne recidiver: DSAM 2024 og Lægehåndbogen 2026 angiver amoxicillin/clavulansyre eller clindamycin; Region Hovedstaden 2025 angiver behandling efter podesvar eller efter konference med klinisk mikrobiologi.",
        kilder: ["dsam-luftveje", "lh-streptokokhals", "rh-antibiotika"]
      }
    },
    {
      id: "beh-dyrkning",
      tekst:
        "Negativ strep A, men mistanke om bakteriel årsag: dyrkning for streptokokker gr. C/G og Fusobacterium; angiv mistanke om Fusobacterium på rekvisitionen. Evt. konference med klinisk mikrobiologi.",
      notat: "Svælgpodning til dyrkning.",
      gaelderFor: ["diff-cg-fuso"],
      forslagVed: ["diff-cg-fuso"],
      kilder: ["rh-antibiotika", "dsam-luftveje"],
      status: "UDKAST"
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
      tekst: "Børn kan komme i institution 2 døgn efter start af antibiotika, hvis almentilstanden er god.",
      notat: "Institution 2 døgn efter start af antibiotika ved god almentilstand.",
      gaelderFor: ["diff-gas"],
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
        "Recidiverende tonsillitis (tonsillektomi overvejes ved ≥ 5 episoder på 1 år eller ≥ 3 om året i 2 år) eller gentagne behandlingssvigt. Sikringsgruppe 1 kræver ikke henvisning.",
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
