import type { Region } from "./typer";

// URINVEJE / URINVEJSINFEKTION  (infektionsblokken)
//
// Sådan retter du: se vejledningen øverst i knae.ts – opbygningen er den samme.
//
// Tredje udsnit af infektionsblokken (2026-12-14), bygget som hals.ts og lunger.ts. Bevidst kort:
// det hyppige forløb (ukompliceret cystitis → stix, pivmecillinam 3 dage; kompliceret → D+R,
// 5 dage; pyelonefritis → D+R, CRP, 7 dage eller indlæggelse) og de få ting, der ikke må overses
// (urosepsis, barn under 2 år, prostatitis med retention, synligt blod).
//
// Alt nedenfor er UDKAST skrevet 2026-12-14 ud fra de anførte kilder, som alle er åbnet og læst
// den dag. Kun du sætter status: "GODKENDT".
//
// Der findes ingen aktuel DSAM-vejledning om UVI (DSAM "Urinvejssymptomer" er fra 2009 og mærket
// "over 5 år"), så Region Hovedstadens antibiotikavejledning og Lægehåndbogen bærer indholdet.
// Ingen kildebelagt score til UVI, så her tælles ingenting.
//
// Planforslag (A) gives kun, hvor kilderne er enige om præparat, dosis og varighed. Fx foreslås
// trimethoprim (ikke nitrofurantoin) ved penicillinallergi i ukompliceret cystitis, fordi kilderne
// er uenige om nitrofurantoin-dosis. Uenighederne står i konflikterne.

export const urinveje: Region = {
  id: "urinveje",
  navn: "Urinveje",

  grupper: [
    {
      id: "anamnese",
      titel: "Anamnese",
      felter: [
        {
          // Styrer antibiotikaforslag og børnenes faretegn. Ikke i notatet (står i journalen).
          id: "patient",
          label: "Patient",
          type: "enkelt",
          kunTilFlag: true,
          hjaelp:
            "Mænd, gravide og børn har altid kompliceret UVI. Barn = under 15 år (Region H 2025) / under 16 år (Lægehåndbogen 2024). Barn under 2 år: akut børneafdeling (Region H 2025)",
          valg: [
            { id: "kvinde", label: "Kvinde", notat: "Ikke-gravid kvinde." },
            { id: "gravid", label: "Gravid", notat: "Gravid." },
            { id: "mand", label: "Mand", notat: "Mand." },
            { id: "barn", label: "Barn ≥ 2 år", notat: "Barn 2 år eller ældre." },
            { id: "barnU2", label: "Barn < 2 år", notat: "Barn under 2 år." }
          ]
        },
        {
          id: "komplicerende",
          label: "Komplicerende",
          type: "flere",
          hjaelp:
            "Recidiv: ≥ 3 på 12 mdr. eller 2 på 6 mdr. (Lægehåndbogen 2024); ≥ 3 på et år (Region H 2025). Kateter: bakteriuri næsten altid (Region H 2025)",
          valg: [
            { id: "ingen", label: "Ingen", alene: true, notat: "Ingen kendte komplicerende forhold." },
            { id: "recidiv", label: "Recidiv", notat: "Recidiverende UVI." },
            { id: "komorbiditet", label: "Diabetes/immunsuppr.", notat: "Diabetes, immunsuppression eller anden svær komorbiditet." },
            { id: "patologi", label: "Urinvejspatologi/sten", notat: "Kendt urinvejspatologi eller sten." },
            { id: "kateter", label: "Kateter", notat: "Kateterbærer." },
            { id: "institution", label: "Plejehjem", notat: "Bor på plejehjem/institution." }
          ]
        },
        {
          id: "symptomer",
          label: "Symptomer",
          type: "flere",
          hjaelp: "Ca. halvdelen af kvinder med typiske symptomer har ingen bakteriuri (Lægehåndbogen 2024)",
          valg: [
            { id: "ingen", label: "Ingen", alene: true, notat: "Ingen vandladningssymptomer." },
            { id: "svie", label: "Svie", notat: "Svie ved vandladning." },
            { id: "trang", label: "Hyppig trang", notat: "Hyppig vandladning og trang." },
            { id: "suprapubisk", label: "Suprapubisk smerte", notat: "Suprapubiske smerter." },
            { id: "udfloed", label: "Udflåd/kløe", notat: "Udflåd eller kløe." }
          ]
        },
        {
          id: "feber",
          label: "Feber",
          type: "enkelt",
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen feber." },
            { id: "ja", label: "> 38", notat: "Feber over 38 °C." }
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
            { id: "ingen", label: "Ingen", alene: true, notat: "Ingen flankesmerter, kulderystelser, konfusion, synligt blod eller vandladningsstop." },
            { id: "flanke", label: "Flankesmerter", notat: "Flankesmerter." },
            { id: "kulderystelser", label: "Kulderystelser", notat: "Kulderystelser." },
            { id: "konfusion", label: "Konfusion", notat: "Konfus." },
            { id: "haematuri", label: "Synligt blod", notat: "Synligt blod i urinen." },
            { id: "retention", label: "Urinretention", notat: "Urinretention." },
            { id: "perineum", label: "Perineale smerter", notat: "Smerter i perineum." }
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
          id: "flanke",
          label: "Flankeømhed",
          type: "enkelt",
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen flankeømhed." },
            { id: "ja", label: "Ja", notat: "Flankeømhed." }
          ]
        },
        {
          id: "prostata",
          label: "Prostata (rektal)",
          type: "enkelt",
          visHvis: [{ felt: "patient", er: "mand" }],
          hjaelp: "Akut prostatitis: diffust forstørret, øm. Prostatamassage frarådes – kan udløse bakteriæmi (Lægehåndbogen 2024)",
          valg: [
            { id: "normal", label: "Normal", notat: "Prostata upåfaldende ved rektaleksploration." },
            { id: "oem", label: "Øm, forstørret", notat: "Prostata øm og forstørret ved rektaleksploration." }
          ]
        },
        {
          id: "stix",
          label: "Urinstix",
          type: "enkelt",
          hjaelp:
            "Leuk + nitrit begge positive ≈ 90 %, begge negative ≈ 15 % (Region H 2025). Nitrit-positiv ≈ 90 %, leuk + blod ≈ 70 % (Lægehåndbogen 2024). Under 2 år udelukker stix ikke UVI (Lægehåndbogen 2025)",
          valg: [
            { id: "negativ", label: "Negativ", notat: "Urinstix: leukocytter og nitrit negative." },
            { id: "begge", label: "Leuk + nitrit +", notat: "Urinstix: leukocytter og nitrit positive." },
            { id: "leuk", label: "Kun leuk +", notat: "Urinstix: leukocytter positive, nitrit negativ." },
            { id: "nitrit", label: "Kun nitrit +", notat: "Urinstix: nitrit positiv, leukocytter negative." }
          ]
        },
        {
          id: "crp",
          label: "CRP",
          type: "enkelt",
          hjaelp: "Ved feber eller flankesmerter. CRP ofte markant forhøjet ved pyelonefritis (Lægehåndbogen 2024); typisk > 100 ved øvre UVI hos børn (Lægehåndbogen 2025)",
          valg: [
            { id: "under20", label: "< 20", notat: "CRP < 20 mg/L." },
            { id: "20til100", label: "20–100", notat: "CRP 20–100 mg/L." },
            { id: "over100", label: "> 100", notat: "CRP > 100 mg/L." }
          ]
        },
        {
          id: "objektivt-tekst",
          label: "Supplerende",
          type: "tekst",
          pladsholder: "Fx temperatur, puls, BT (ingen navn/CPR)"
        }
      ]
    }
  ],

  notat: [
    { overskrift: "S", felter: ["komplicerende", "symptomer", "feber", "allergi", "roedeflag", "anamnese-tekst"] },
    { overskrift: "O", felter: ["almen", "flanke", "prostata", "stix", "crp", "objektivt-tekst"] }
  ],

  kilder: [
    {
      id: "rh-antibiotika-uvi",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel:
        "Antibiotikavejledning for primærsektoren (opdateret 25.11.2025), Urinvejsinfektioner s. 8–9: ukompliceret og kompliceret cystitis, cystitis hos gravide, pyelonefritis",
      aar: 2025,
      url: "https://www.sundhed.dk/content/cms/21/103521_20251125-antibiotikavejledning-for-primrsektoren.pdf",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "rh-cystitis-recidiv",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Forløbsbeskrivelse: Cystitis hos kvinder, recidiverende ukompliceret (forebyggelse og henvisning)",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/hovedstaden/almen-praksis/patientbehandling/patientforloeb/forloebsbeskrivelser-icpc/u-urinveje/cystitis-recividerende-ukompliceret-hos-kvinder/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "rh-uvi-boern",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Forløbsbeskrivelse: Urinvejsinfektion hos børn (akut henvisning og henvisningskriterier)",
      aar: 2025,
      url: "https://sundhed.dk/sundhedsfaglig/information-til-praksis/hovedstaden/almen-praksis/patientbehandling/patientforloeb/forloebsbeskrivelser-icpc/u-urinveje/urinvejsinfektion-hos-boern",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "rh-kraeft-urinveje",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Forløbsbeskrivelse: Kræft i urinvejene (indgang til pakkeforløb, specialistrådgivning)",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/hovedstaden/almen-praksis/patientbehandling/patientforloeb/forloebsbeskrivelser-icpc/u-urinveje/kraeft-urinveje",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "rh-haematuri",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Forløbsbeskrivelse: Hæmaturi",
      aar: 2023,
      url: "https://sundhed.dk/sundhedsfaglig/information-til-praksis/hovedstaden/almen-praksis/patientbehandling/patientforloeb/forloebsbeskrivelser-icpc/u-urinveje/haematuri",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-cystitis",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Cystitis hos ikke-gravide kvinder",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/nyrer-og-urinveje/tilstande-og-sygdomme/infektioner/cystitis-hos-ikke-gravide-kvinder/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-uvi-maend",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Nedre urinvejsinfektion hos mænd",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/nyrer-og-urinveje/tilstande-og-sygdomme/infektioner/nedre-urinvejsinfektion-hos-maend/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-pyelonefritis",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Pyelonefritis",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/nyrer-og-urinveje/tilstande-og-sygdomme/infektioner/pyelonefritis/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-uvi-gravide",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Urinvejsinfektion og asymptomatisk bakteriuri hos gravide",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/obstetrik/tilstande-og-sygdomme/svangerskabsgener/urinvejsinfektion-og-asymptomatisk-bakteriuri-hos-gravide/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-uvi-boern",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Urinvejsinfektion hos børn",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/paediatri/tilstande-og-sygdomme/infektioner/urinvejsinfektion-hos-boern/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "lh-prostatitis",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Prostatitis, akut",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/mandlige-koensorganer/tilstande-og-sygdomme/prostata/prostatitis-akut/",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "sst-urologi",
      udgiver: "SST",
      dansk: true,
      titel: "Specialevejledning for urologi (22. december 2025), s. 2: speciallægepraksis",
      aar: 2025,
      url: "https://www.sst.dk/media/wtumopnx/specialevejledning-for-urologi-den-22-december-2025.pdf",
      sidstTjekket: "2026-12-14"
    },
    {
      id: "eau-uvi",
      udgiver: "EAU",
      dansk: false,
      titel: "EAU Guidelines on Urological Infections, kapitel The Guideline (UTI hos mænd, prostatainvolvering)",
      aar: 2026,
      url: "https://uroweb.org/guidelines/urological-infections/chapter/the-guideline",
      sidstTjekket: "2026-12-14"
    }
  ],

  roedeFlag: [
    {
      id: "flag-urosepsis",
      tekst:
        "Mulig urosepsis: påvirket almentilstand ud over forventelig feberreaktion, høj puls, lavt blodtryk. Skrøbelige ældre: konfusion, nedsat urinproduktion.",
      handling: "Akut indlæggelse.",
      kilder: ["lh-pyelonefritis"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "almen", er: "paavirket" }], [{ felt: "roedeflag", er: "konfusion" }]]
    },
    {
      id: "flag-pyelonefritis",
      tekst: "Mulig pyelonefritis: feber, kulderystelser, flankesmerter eller -ømhed. Nedre UVI-symptomer kan mangle.",
      handling:
        "Børn: akut børneafdeling. Gravide: indlæggelse (hovedregel). Skrøbelige ældre, immunsupprimerede: lav tærskel for indlæggelse. Øvrige: D+R, CRP, antibiotika samme dag.",
      kilder: ["lh-pyelonefritis", "rh-antibiotika-uvi", "rh-uvi-boern", "lh-uvi-gravide"],
      status: "UDKAST",
      fremhaevHvis: [
        [{ felt: "roedeflag", er: "flanke" }],
        [{ felt: "roedeflag", er: "kulderystelser" }],
        [{ felt: "flanke", er: "ja" }],
        [{ felt: "feber", er: "ja" }]
      ]
    },
    {
      id: "flag-barn-under-2",
      tekst: "Barn under 2 år med mistanke om UVI: stix udelukker ikke UVI; under 1 år regnes al UVI som øvre.",
      handling: "Akut henvisning til børneafdeling.",
      kilder: ["rh-uvi-boern", "lh-uvi-boern", "rh-antibiotika-uvi"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "patient", er: "barnU2" }]]
    },
    {
      id: "flag-prostatitis",
      tekst: "Mulig akut prostatitis: mand med akut perineal smerte, feber, øm prostata eller urinretention.",
      handling: "Urinretention, påvirket almentilstand eller mistanke om sepsis: indlæggelse. Ingen prostatamassage.",
      kilder: ["lh-prostatitis"],
      status: "UDKAST",
      fremhaevHvis: [
        [{ felt: "roedeflag", er: "perineum" }],
        [{ felt: "roedeflag", er: "retention" }],
        [{ felt: "prostata", er: "oem" }]
      ]
    },
    {
      id: "flag-haematuri",
      tekst:
        "Mulig kræft i urinvejene: synligt blod uden anden åbenbar årsag (fx 1. gangs dyrkningsverificeret cystitis hos kvinde, katetertraume, sten). Over 60 år også usynligt blod med blæresmerter, irritative vandladningsgener, flankesmerter eller udfyldning.",
      handling: "Pakkeforløb for kræft i urinvejene. Specialistrådgivning hverdage 8–15: 3869 7751.",
      kilder: ["rh-kraeft-urinveje", "rh-haematuri"],
      status: "UDKAST",
      fremhaevHvis: [[{ felt: "roedeflag", er: "haematuri" }]]
    }
  ],

  differentialdiagnoser: [
    {
      id: "diff-cystitis",
      navn: "Cystitis, ukompliceret",
      kendetegn: [
        "Rask, ikke-gravid kvinde uden komplicerende forhold. Svie, hyppig trang, suprapubiske smerter.",
        "Stix: se feltets hjælpetekst. Begge negative: overvej anden årsag.",
        "De fleste bedres inden for ca. 1 uge; ingen opfølgning nødvendig."
      ],
      notat: "Ukompliceret cystitis.",
      foreneligHvis: [
        [
          { felt: "patient", er: "kvinde" },
          { felt: "komplicerende", er: "ingen" },
          { felt: "symptomer", er: "svie" }
        ],
        [
          { felt: "patient", er: "kvinde" },
          { felt: "komplicerende", er: "ingen" },
          { felt: "symptomer", er: "trang" }
        ]
      ],
      kilder: ["rh-antibiotika-uvi", "lh-cystitis"],
      status: "UDKAST"
    },
    {
      id: "diff-cystitis-kompliceret",
      navn: "Cystitis, kompliceret",
      kendetegn: [
        "Mænd, gravide, børn, svær komorbiditet (fx diabetes, immundefekt), urinvejspatologi, recidiv, institutionsbeboere.",
        "Altid D+R før behandling.",
        "Kateter: bakteriuri næsten altid; behandl kun ved mistanke om pyelonefritis eller urosepsis."
      ],
      notat: "Kompliceret cystitis.",
      foreneligHvis: [
        [{ felt: "patient", er: "mand" }, { felt: "symptomer", er: "svie" }],
        [{ felt: "patient", er: "mand" }, { felt: "symptomer", er: "trang" }],
        [{ felt: "patient", er: "gravid" }, { felt: "symptomer", er: "svie" }],
        [{ felt: "patient", er: "gravid" }, { felt: "symptomer", er: "trang" }],
        [{ felt: "patient", er: "barn" }, { felt: "symptomer", er: "svie" }],
        [{ felt: "patient", er: "barn" }, { felt: "symptomer", er: "trang" }],
        [{ felt: "komplicerende", er: "recidiv" }, { felt: "symptomer", er: "svie" }],
        [{ felt: "komplicerende", er: "recidiv" }, { felt: "symptomer", er: "trang" }],
        [{ felt: "komplicerende", er: "komorbiditet" }, { felt: "symptomer", er: "svie" }],
        [{ felt: "komplicerende", er: "komorbiditet" }, { felt: "symptomer", er: "trang" }],
        [{ felt: "komplicerende", er: "patologi" }, { felt: "symptomer", er: "svie" }],
        [{ felt: "komplicerende", er: "patologi" }, { felt: "symptomer", er: "trang" }],
        [{ felt: "komplicerende", er: "institution" }, { felt: "symptomer", er: "svie" }],
        [{ felt: "komplicerende", er: "institution" }, { felt: "symptomer", er: "trang" }]
      ],
      kilder: ["rh-antibiotika-uvi", "lh-cystitis", "lh-uvi-maend"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Barn: under 15 år (Region Hovedstaden 2025) eller under 16 år (Lægehåndbogen 2024). Recidiv: 3 eller flere de seneste år (Region H antibiotikavejledning 2025), 3 eller flere inden for et år (Region H forløbsbeskrivelse 2025), 3 eller flere på 12 måneder eller 2 på 6 måneder (Lægehåndbogen 2024).",
        kilder: ["rh-antibiotika-uvi", "rh-cystitis-recidiv", "lh-cystitis", "lh-uvi-maend"]
      }
    },
    {
      id: "diff-pyelonefritis",
      navn: "Pyelonefritis",
      kendetegn: [
        "Feber, kulderystelser, flankesmerter, evt. kvalme og opkastning. Nedre UVI-symptomer behøver ikke være til stede.",
        "Skrøbelige ældre: sepsislignende billede med konfusion og dårlig almentilstand.",
        "CRP ofte markant forhøjet. Billeddiagnostik kun ved mistanke om obstruktion."
      ],
      notat: "Pyelonefritis.",
      foreneligHvis: [
        [{ felt: "flanke", er: "ja" }],
        [{ felt: "roedeflag", er: "flanke" }],
        [{ felt: "roedeflag", er: "kulderystelser" }],
        [{ felt: "feber", er: "ja" }, { felt: "symptomer", er: "svie" }],
        [{ felt: "feber", er: "ja" }, { felt: "symptomer", er: "trang" }]
      ],
      kilder: ["lh-pyelonefritis", "rh-antibiotika-uvi"],
      status: "UDKAST"
    },
    {
      id: "diff-prostatitis",
      navn: "Akut prostatitis",
      kendetegn: [
        "Akut, stærk smerte i perineum, evt. udstråling til abdomen eller ryg; feber, kulderystelser, påvirket almentilstand; evt. dysuri og retention.",
        "Rektal: diffust forstørret, øm prostata. Ingen prostatamassage.",
        "CRP forhøjet. PSA er ofte forhøjet, men ikke indiceret."
      ],
      notat: "Akut prostatitis.",
      foreneligHvis: [
        [{ felt: "patient", er: "mand" }, { felt: "roedeflag", er: "perineum" }],
        [{ felt: "prostata", er: "oem" }]
      ],
      kilder: ["lh-prostatitis"],
      status: "UDKAST"
    },
    {
      id: "diff-uretritis",
      navn: "Uretritis (klamydia, gonoré, M. genitalium)",
      kendetegn: [
        "Svie, evt. udflåd, med negativ eller ukarakteristisk stix.",
        "Seksuelt aktive piger: altid klamydiatest (Region H)."
      ],
      notat: "Mulig uretritis.",
      foreneligHvis: [
        [{ felt: "symptomer", er: "udfloed" }],
        [{ felt: "symptomer", er: "svie" }, { felt: "stix", er: "negativ" }]
      ],
      kilder: ["lh-cystitis", "lh-uvi-maend", "rh-cystitis-recidiv", "rh-uvi-boern"],
      status: "UDKAST"
    },
    {
      id: "diff-vaginitis",
      navn: "Vaginitis",
      kendetegn: ["Fx bakteriel vaginose. Udflåd eller kløe."],
      notat: "Mulig vaginitis.",
      foreneligHvis: [[{ felt: "patient", er: "kvinde" }, { felt: "symptomer", er: "udfloed" }]],
      kilder: ["lh-cystitis"],
      status: "UDKAST"
    },
    {
      id: "diff-asb",
      navn: "Asymptomatisk bakteriuri",
      kendetegn: [
        "Positiv stix eller dyrkning uden vandladningssymptomer. Hyppig hos ældre og kateterbærere.",
        "Ældre: anamnesen vægtes højere end urinfundet.",
        "Gravide: to dyrkninger > 10⁵ CFU/ml af samme bakterie med mindst 24 timers mellemrum."
      ],
      notat: "Asymptomatisk bakteriuri.",
      foreneligHvis: [
        [{ felt: "symptomer", er: "ingen" }, { felt: "stix", er: "begge" }],
        [{ felt: "symptomer", er: "ingen" }, { felt: "stix", er: "leuk" }],
        [{ felt: "symptomer", er: "ingen" }, { felt: "stix", er: "nitrit" }]
      ],
      kilder: ["lh-cystitis", "rh-antibiotika-uvi", "rh-uvi-boern", "lh-uvi-gravide"],
      status: "UDKAST"
    },
    {
      id: "diff-kraeft",
      navn: "Kræft i urinvejene",
      kendetegn: [
        "Synligt blod uden anden åbenbar årsag; over 60 år også usynligt blod med symptomer (se Obs diagnoser).",
        "Langvarigt tobaksforbrug øger risikoen."
      ],
      notat: "Obs kræft i urinvejene.",
      foreneligHvis: [[{ felt: "roedeflag", er: "haematuri" }]],
      kilder: ["rh-kraeft-urinveje", "rh-haematuri", "lh-uvi-maend"],
      status: "UDKAST"
    }
  ],

  behandling: [
    // Ukompliceret cystitis. Antibiotikaforslag afhænger af patient og allergi: kun det punkt, der
    // passer, foreslås. Er et af felterne ubesvaret, foreslås intet antibiotikum.
    {
      id: "beh-stix",
      tekst:
        "Leuk + nitrit begge positive: behandl uden D+R. Andre stixsvar: D+R og vent med behandling, hvis muligt. Begge negative: overvej anden årsag.",
      notat: "Urin sendt til D+R; behandling afventer svar, hvis muligt.",
      gaelderFor: ["diff-cystitis"],
      forslagVed: ["diff-cystitis"],
      foreslaaHvis: [[{ felt: "stix", er: "leuk" }], [{ felt: "stix", er: "nitrit" }], [{ felt: "stix", er: "negativ" }]],
      kilder: ["rh-antibiotika-uvi", "lh-cystitis"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Region Hovedstaden 2025: begge felter (leukocytter og nitrit) positive giver ca. 90 % sandsynlighed og gør D+R unødvendig. Lægehåndbogen 2024: nitrit-positiv alene giver ca. 90 %; leukocytter og blod positive ca. 70 %.",
        kilder: ["rh-antibiotika-uvi", "lh-cystitis"]
      }
    },
    {
      id: "beh-pivm-3",
      tekst: "Pivmecillinam 400 mg × 3 i 3 dage.",
      notat: "Pivmecillinam 400 mg × 3 i 3 dage.",
      gaelderFor: ["diff-cystitis"],
      forslagVed: ["diff-cystitis"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "kvinde" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["rh-antibiotika-uvi", "lh-cystitis"],
      status: "UDKAST"
    },
    {
      // Trimethoprim foreslås, fordi kilderne er enige om dosis; nitrofurantoin-dosis er uenig.
      id: "beh-allergi-3",
      tekst: "Penicillinallergi: trimethoprim 200 mg × 2 i 3 dage, eller nitrofurantoin × 4 i 3 dage (dosis: se konflikten).",
      notat: "Penicillinallergi: trimethoprim 200 mg × 2 i 3 dage.",
      gaelderFor: ["diff-cystitis"],
      forslagVed: ["diff-cystitis"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "kvinde" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-uvi", "lh-cystitis"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Nitrofurantoin: 100 mg × 4 (Region Hovedstadens antibiotikavejledning 2025), 50 mg × 4 (Lægehåndbogen 2024), 50–100 mg × 4 (Region Hovedstadens forløbsbeskrivelse om recidiverende cystitis 2025).",
        kilder: ["rh-antibiotika-uvi", "lh-cystitis", "rh-cystitis-recidiv"]
      }
    },
    {
      id: "beh-sikkerhedsnet",
      tekst: "Kontakt ved feber eller flankesmerter, og ved symptomer 1 uge efter endt behandling. Ingen kontroldyrkning uden symptomer.",
      notat: "Kontakt ved feber, flankesmerter eller symptomer 1 uge efter endt behandling.",
      gaelderFor: ["diff-cystitis", "diff-cystitis-kompliceret"],
      forslagVed: ["diff-cystitis", "diff-cystitis-kompliceret"],
      kilder: ["lh-cystitis", "lh-uvi-maend"],
      status: "UDKAST"
    },
    // Kompliceret cystitis (mænd, gravide, børn, komorbiditet, recidiv, institution).
    {
      id: "beh-komp-dr",
      tekst: "D+R før behandling. Gravide: også ved positiv stix uden symptomer. Kateter > 7 dage: skift det før prøven.",
      notat: "Urin sendt til D+R før behandling.",
      gaelderFor: ["diff-cystitis-kompliceret"],
      forslagVed: ["diff-cystitis-kompliceret"],
      kilder: ["rh-antibiotika-uvi", "lh-uvi-maend", "lh-uvi-gravide"],
      status: "UDKAST"
    },
    {
      id: "beh-komp-pivm",
      tekst: "Voksne og gravide: pivmecillinam 400 mg × 3 i 5 dage.",
      notat: "Pivmecillinam 400 mg × 3 i 5 dage.",
      gaelderFor: ["diff-cystitis-kompliceret"],
      forslagVed: ["diff-cystitis-kompliceret"],
      // Kateterbærere er bevidst udeladt: de behandles kun ved pyelonefritis/urosepsis.
      foreslaaHvis: [
        [{ felt: "patient", er: "mand" }, { felt: "allergi", er: "nej" }],
        [{ felt: "patient", er: "gravid" }, { felt: "allergi", er: "nej" }],
        [{ felt: "patient", er: "kvinde" }, { felt: "komplicerende", er: "recidiv" }, { felt: "allergi", er: "nej" }],
        [{ felt: "patient", er: "kvinde" }, { felt: "komplicerende", er: "komorbiditet" }, { felt: "allergi", er: "nej" }],
        [{ felt: "patient", er: "kvinde" }, { felt: "komplicerende", er: "patologi" }, { felt: "allergi", er: "nej" }],
        [{ felt: "patient", er: "kvinde" }, { felt: "komplicerende", er: "institution" }, { felt: "allergi", er: "nej" }]
      ],
      kilder: ["rh-antibiotika-uvi", "lh-cystitis", "lh-uvi-maend", "lh-uvi-gravide"],
      status: "UDKAST"
    },
    {
      // Foreslås ikke automatisk: kilderne er uenige om nitrofurantoin-dosis.
      id: "beh-komp-allergi",
      tekst:
        "Penicillinallergi (ikke gravid): nitrofurantoin × 4 i 5 dage, hvis eGFR ≥ 45 (dosis: se konflikten). eGFR < 45: se konflikten.",
      notat: "Penicillinallergi: nitrofurantoin × 4 i 5 dage.",
      gaelderFor: ["diff-cystitis-kompliceret"],
      kilder: ["rh-antibiotika-uvi", "lh-cystitis", "lh-uvi-maend"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Dosis: 100 mg × 4 (Region Hovedstaden 2025), 50 mg × 4 (Lægehåndbogen 2024). eGFR < 45: konferér med klinisk mikrobiolog (Region H 2025); afvent resistens eller konferér med mikrobiolog (Lægehåndbogen, cystitis 2024); ciprofloxacin 500 mg × 2 efter resistensbestemmelse (Lægehåndbogen, mænd 2024).",
        kilder: ["rh-antibiotika-uvi", "lh-cystitis", "lh-uvi-maend"]
      }
    },
    {
      id: "beh-barn",
      tekst: "Børn ≥ 2 år: pivmecillinam 20 mg/kg/døgn fordelt på 3 doser i 5 dage. LH: 7 dage ved misdannelser eller andre risikofaktorer.",
      notat: "Pivmecillinam 20 mg/kg/døgn fordelt på 3 doser i 5 dage.",
      gaelderFor: ["diff-cystitis-kompliceret"],
      forslagVed: ["diff-cystitis-kompliceret"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "nej" }
        ]
      ],
      kilder: ["rh-antibiotika-uvi", "lh-uvi-boern", "rh-uvi-boern"],
      status: "UDKAST"
    },
    {
      id: "beh-barn-allergi",
      tekst:
        "Børn ≥ 2 år med penicillinallergi eller behov for mikstur: trimethoprim 6 mg/kg/døgn fordelt på 2 doser i 5 dage. Region H: også nitrofurantoin 5 mg/kg/døgn ÷ 3.",
      notat: "Trimethoprim 6 mg/kg/døgn fordelt på 2 doser i 5 dage.",
      gaelderFor: ["diff-cystitis-kompliceret"],
      forslagVed: ["diff-cystitis-kompliceret"],
      foreslaaHvis: [
        [
          { felt: "patient", er: "barn" },
          { felt: "allergi", er: "ja" }
        ]
      ],
      kilder: ["rh-antibiotika-uvi", "lh-uvi-boern", "rh-uvi-boern"],
      status: "UDKAST"
    },
    {
      // Foreslås ikke automatisk: kilderne er uenige.
      id: "beh-gravid-allergi",
      tekst: "Gravid med penicillinallergi: se konflikten. Trimethoprim og ciprofloxacin må ikke bruges i graviditeten (LH).",
      notat: "Gravid med penicillinallergi: behandling efter D+R.",
      gaelderFor: ["diff-cystitis-kompliceret"],
      kilder: ["rh-antibiotika-uvi", "lh-uvi-gravide"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Region Hovedstaden 2025: konferér med klinisk mikrobiolog. Lægehåndbogen 2024: nitrofurantoin 50 mg × 3 i 7 dage, ikke i de sidste uger af graviditeten.",
        kilder: ["rh-antibiotika-uvi", "lh-uvi-gravide"]
      }
    },
    {
      id: "beh-gbs",
      tekst: "GBS i urinen hos gravid: penicillin V (dosis og varighed: se konflikten). Notér i vandrejournalen; fødestedet skal vide det.",
      notat: "GBS i urinen: penicillin V; noteret i vandrejournalen.",
      gaelderFor: ["diff-cystitis-kompliceret", "diff-asb"],
      kilder: ["rh-antibiotika-uvi", "lh-uvi-gravide"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Region Hovedstaden 2025: 1 mio. IE eller 800 mg × 4 i 7 dage. Lægehåndbogen 2024: 1 mio. IE × 3 i 5–7 døgn; asymptomatisk GBS behandles kun ved > 10⁴ CFU/ml to gange (uanset mængde ved tidligere abort eller præterm fødsel).",
        kilder: ["rh-antibiotika-uvi", "lh-uvi-gravide"]
      }
    },
    {
      id: "beh-kateter",
      tekst: "Kateterbærer: behandl kun ved mistanke om pyelonefritis eller urosepsis. Kateter > 7 dage skiftes før urinprøve og behandling.",
      notat: "Kateterbærer: antibiotika kun ved tegn på pyelonefritis eller urosepsis.",
      gaelderFor: ["diff-cystitis-kompliceret", "diff-asb"],
      forslagVed: ["diff-cystitis-kompliceret", "diff-asb"],
      foreslaaHvis: [[{ felt: "komplicerende", er: "kateter" }]],
      kilder: ["rh-antibiotika-uvi"],
      status: "UDKAST"
    },
    {
      id: "beh-recidiv",
      tekst:
        "Recidiv: forebyg først uden antibiotika (vaginalt østrogen efter menopausen, methenamin, tranebær). Antibiotisk profylakse kun ved hyppige, svært generende recidiver: se konflikten. Samlejeudløst: enkeltdosis pivmecillinam. Evt. antibiotika til selvbehandling.",
      notat: "Recidiverende cystitis: forebyggelse uden antibiotika drøftet.",
      gaelderFor: ["diff-cystitis", "diff-cystitis-kompliceret"],
      forslagVed: ["diff-cystitis-kompliceret"],
      foreslaaHvis: [[{ felt: "komplicerende", er: "recidiv" }]],
      kilder: ["rh-cystitis-recidiv", "lh-cystitis", "rh-antibiotika-uvi"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Profylakse: 2–3 præparater (trimethoprim 100 mg, pivmecillinam 200 mg, nitrofurantoin 50 mg) skiftes hver 6. uge efter seneste D+R, pause efter 6 måneder; nitrofurantoin højst 6 måneder med lungefunktionskontrol (Region H antibiotikavejledning 2025). Pivmecillinam 200 mg i 6 uger, derefter trimethoprim 100 mg og nitrofurantoin 50 mg, hver i 6 uger (Lægehåndbogen 2024). Pivmecillinam 200 mg eller trimethoprim 100 mg nocte, skift hver 3. måned, pause efter 6 måneder (Region H forløbsbeskrivelse 2025).",
        kilder: ["rh-antibiotika-uvi", "lh-cystitis", "rh-cystitis-recidiv"]
      }
    },
    // Pyelonefritis (ambulant, voksne, ikke gravide).
    {
      id: "beh-pyelo-dr",
      tekst: "D+R og CRP. Start antibiotika samme dag uden at vente på svar; justér efter resistens.",
      notat: "Urin til D+R og CRP. Antibiotika startet samme dag.",
      gaelderFor: ["diff-pyelonefritis"],
      forslagVed: ["diff-pyelonefritis"],
      kilder: ["lh-pyelonefritis", "rh-antibiotika-uvi"],
      status: "UDKAST"
    },
    {
      id: "beh-pyelo-pivm",
      tekst: "Voksne (ikke gravide): pivmecillinam 400 mg × 3 (varighed: se konflikten). Paracetamol, rigeligt væske.",
      notat: "Pivmecillinam 400 mg × 3 i 7 dage.",
      gaelderFor: ["diff-pyelonefritis"],
      forslagVed: ["diff-pyelonefritis"],
      foreslaaHvis: [
        [{ felt: "patient", er: "kvinde" }, { felt: "allergi", er: "nej" }],
        [{ felt: "patient", er: "mand" }, { felt: "allergi", er: "nej" }]
      ],
      kilder: ["rh-antibiotika-uvi", "lh-pyelonefritis"],
      status: "UDKAST",
      konflikt: {
        beskrivelse: "Varighed: 7 dage (Region Hovedstaden 2025), 7–10 dage (Lægehåndbogen 2024). Det gælder også ciprofloxacin.",
        kilder: ["rh-antibiotika-uvi", "lh-pyelonefritis"]
      }
    },
    {
      id: "beh-pyelo-cipro",
      tekst: "Penicillinallergi: ciprofloxacin 500 mg × 2 (varighed som ovenfor). Ikke til gravide.",
      notat: "Penicillinallergi: ciprofloxacin 500 mg × 2 i 7 dage.",
      gaelderFor: ["diff-pyelonefritis"],
      forslagVed: ["diff-pyelonefritis"],
      foreslaaHvis: [
        [{ felt: "patient", er: "kvinde" }, { felt: "allergi", er: "ja" }],
        [{ felt: "patient", er: "mand" }, { felt: "allergi", er: "ja" }]
      ],
      kilder: ["rh-antibiotika-uvi", "lh-pyelonefritis"],
      status: "UDKAST"
    },
    {
      id: "beh-pyelo-kontrol",
      tekst:
        "Klinisk kontrol efter 3–4 dage; forværring trods antibiotika: indlæggelse. Ingen kontroldyrkning uden symptomer. Gravide: kontroldyrkning ca. 1 uge efter endt behandling.",
      notat: "Kontrol om 3–4 dage; kontakt straks ved forværring.",
      gaelderFor: ["diff-pyelonefritis"],
      forslagVed: ["diff-pyelonefritis"],
      kilder: ["lh-pyelonefritis", "lh-uvi-gravide"],
      status: "UDKAST"
    },
    // Akut prostatitis, uretritis og asymptomatisk bakteriuri.
    {
      id: "beh-prostatitis-prover",
      tekst: "CRP, stix, D+R og test for klamydia (evt. gonoré). Smertestillende. Ingen prostatamassage.",
      notat: "CRP, urin til D+R og test for klamydia/gonoré.",
      gaelderFor: ["diff-prostatitis"],
      forslagVed: ["diff-prostatitis"],
      kilder: ["lh-prostatitis"],
      status: "UDKAST"
    },
    {
      // Foreslås ikke automatisk: varigheden er uenig mellem kilderne.
      id: "beh-prostatitis-ab",
      tekst: "Ikke medtaget: antibiotika ambulant (præparat og varighed: se konflikten).",
      notat: "Akut prostatitis: antibiotika ambulant.",
      gaelderFor: ["diff-prostatitis"],
      kilder: ["lh-prostatitis", "eau-uvi"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Lægehåndbogen 2024: ikke medtagne trimethoprim 200 mg × 2 i 3 dage; medtagne 4–6 uger. EAU 2026 (ikke-dansk): mænd med febril UVI, pyelonefritis eller mistanke om prostatainvolvering mindst 2 uger, helst fluorokinolon; nitrofurantoin kun, hvis prostatainvolvering er udelukket.",
        kilder: ["lh-prostatitis", "eau-uvi"]
      }
    },
    {
      id: "beh-uretritis",
      tekst: "Urin-PCR eller podning fra urethra for klamydia og gonoré; behandl efter fund.",
      notat: "Urin-PCR for klamydia og gonoré.",
      gaelderFor: ["diff-uretritis"],
      forslagVed: ["diff-uretritis"],
      kilder: ["rh-cystitis-recidiv", "lh-prostatitis"],
      status: "UDKAST"
    },
    {
      id: "beh-asb",
      tekst:
        "Ældre: anamnesen vægtes højere end urinfundet. Kateterbærere: antibiotika kun ved pyelonefritis/urosepsis. Børn: behandles ikke. Gravide: behandles som cystitis efter dyrkningssvar.",
      notat: "Asymptomatisk bakteriuri: ingen antibiotika.",
      gaelderFor: ["diff-asb"],
      forslagVed: ["diff-asb"],
      kilder: ["lh-cystitis", "rh-antibiotika-uvi", "rh-uvi-boern", "lh-uvi-gravide"],
      status: "UDKAST"
    }
  ],

  henvisning: [
    {
      id: "hen-indlaeggelse",
      til: "Akut indlæggelse",
      kriterier:
        "Påvirket almentilstand ud over feberreaktion; mistanke om urosepsis; pyelonefritis hos gravid (hovedregel), skrøbelig ældre eller immunsupprimeret; forværring trods antibiotika.",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-pyelonefritis"],
      forslagVed: ["diff-pyelonefritis"],
      foreslaaHvis: [[{ felt: "almen", er: "paavirket" }], [{ felt: "roedeflag", er: "konfusion" }], [{ felt: "patient", er: "gravid" }]],
      notat: "Indlagt akut mhp. pyelonefritis/urosepsis.",
      kilder: ["lh-pyelonefritis", "lh-uvi-gravide"],
      status: "UDKAST"
    },
    {
      id: "hen-boern-akut",
      til: "Børneafdeling (akut)",
      kriterier: "Barn under 2 år med kliniske tegn på UVI; barn med tegn på øvre UVI (feber, mavesmerter, påvirket almentilstand).",
      hast: "akut",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-cystitis-kompliceret", "diff-pyelonefritis"],
      forslagVed: ["diff-cystitis-kompliceret", "diff-pyelonefritis"],
      foreslaaHvis: [
        [{ felt: "patient", er: "barnU2" }],
        [{ felt: "patient", er: "barn" }, { felt: "feber", er: "ja" }],
        [{ felt: "patient", er: "barn" }, { felt: "almen", er: "paavirket" }]
      ],
      notat: "Henvist akut til børneafdeling mhp. UVI.",
      kilder: ["rh-uvi-boern", "lh-uvi-boern"],
      status: "UDKAST"
    },
    {
      id: "hen-prostatitis",
      til: "Akut indlæggelse (prostatitis)",
      kriterier: "Urinretention, påvirket almentilstand, mistanke om sepsis eller udeblivende effekt af behandling.",
      hast: "akut",
      gyldighed: "national",
      gaelderFor: ["diff-prostatitis"],
      forslagVed: ["diff-prostatitis"],
      foreslaaHvis: [[{ felt: "roedeflag", er: "retention" }], [{ felt: "almen", er: "paavirket" }]],
      notat: "Indlagt akut mhp. akut prostatitis.",
      kilder: ["lh-prostatitis"],
      status: "UDKAST"
    },
    {
      id: "hen-pakkeforloeb",
      til: "Pakkeforløb kræft i urinvejene",
      kriterier:
        "Synligt blod uden anden åbenbar årsag; over 60 år usynligt blod med symptomer (se Obs diagnoser). Herlev (planlægningsområde Nord, Midt, Syd) eller Rigshospitalet (Byen, Amager, Tårnby, Dragør, Bornholm). Rådgivning 3869 7751.",
      hast: "subakut",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-kraeft"],
      forslagVed: ["diff-kraeft"],
      foreslaaHvis: [
        [{ felt: "roedeflag", er: "haematuri" }, { felt: "patient", er: "mand" }],
        [{ felt: "roedeflag", er: "haematuri" }, { felt: "komplicerende", er: "recidiv" }]
      ],
      notat: "Henvist i pakkeforløb for kræft i urinvejene.",
      kilder: ["rh-kraeft-urinveje", "rh-haematuri"],
      status: "UDKAST"
    },
    {
      id: "hen-boern-ambulant",
      til: "Pædiatrisk ambulatorium",
      kriterier: "Udredning efter UVI: se konflikten. Alle børn med dyrkningsverificeret øvre UVI får ultralyd af urinvejene.",
      hast: "elektiv",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-cystitis-kompliceret", "diff-pyelonefritis"],
      notat: "Henvist til pædiatrisk ambulatorium mhp. udredning efter UVI.",
      kilder: ["rh-uvi-boern", "lh-uvi-boern"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Region Hovedstaden 2025: drenge efter første cystitis; piger med mere end 2 cystitter (piger med 2 ukomplicerede kan få UL uden at blive set). Lægehåndbogen 2025: alle under 4 år efter 1. UVI; piger over 4 år efter 2. UVI.",
        kilder: ["rh-uvi-boern", "lh-uvi-boern"]
      }
    },
    {
      id: "hen-urologi",
      til: "Urologisk afdeling",
      kriterier:
        "Recidiv uden åbenbar årsag; atypisk forløb (mistanke om anatomiske eller funktionelle forhold); påvirket nyrefunktion; sten, multiresistente eller urease-dannende bakterier. Unge mænd; yngre mænd efter pyelonefritis. Gravide efter 2 pyelonefritter (helst efter fødslen). Henvisning til CVI.",
      hast: "elektiv",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-cystitis-kompliceret", "diff-pyelonefritis"],
      notat: "Henvist til urologisk udredning.",
      kilder: ["rh-cystitis-recidiv", "lh-cystitis", "lh-uvi-maend", "lh-pyelonefritis", "lh-uvi-gravide"],
      status: "UDKAST"
    },
    {
      id: "hen-privat-urolog",
      til: "Privatpraktiserende speciallæge i urologi",
      kriterier:
        "Primær diagnostik af hæmaturi og vandladningsforstyrrelser, fx usynligt blod med symptomer under 60 år (uden for pakkeforløb).",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-cystitis-kompliceret", "diff-kraeft"],
      notat: "Henvist til speciallæge i urologi.",
      kilder: ["sst-urologi", "rh-haematuri"],
      status: "UDKAST"
    }
  ]
};
