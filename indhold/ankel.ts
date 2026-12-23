import { RH_MONOARTRIT } from "./faelles";
import type { Betingelse, Region } from "./typer";

// ANKEL
//
// Sådan retter du: se vejledningen øverst i knae.ts – opbygningen er den samme.
//
// Felterne er nye (ikke overført fra den gamle app) og ikke gennemgået af dig.
// De er valgt, så Ottawa-reglerne for ankel og fod kan registreres: knogleømhed
// på malleoler, os naviculare og basis af 5. metatars, samt evnen til at gå fire
// vægtbærende skridt umiddelbart efter skaden og ved undersøgelsen.
//
// Beslutningsstøtten nederst er UDKAST skrevet 2026-11-14 ud fra de anførte
// sider i Lægehåndbogen, som alle er læst den dag. Region Hovedstaden har ingen
// forløbsbeskrivelse for akutte ankelskader hos voksne (kun "Smertefuld fod",
// som handler om børn og unge, 2022). Kun du sætter status: "GODKENDT".

// Forslag til diagnose og plan (2026-12-23, UDKAST): foreneligHvis, forslagVed, foreslaaHvis og medmindre.
// De alvorlige diagnoser foreslås ved de samme fund, som fremhæver de røde flag, du har godkendt
// (test i lib/forslag-ankel.test.ts). Kriterier, som felterne ikke kan afgøre ("normal røntgen",
// "over 3 måneder", "usikker diagnose"), foreslås aldrig automatisk; punkterne vises med kriterierne.

// Som flag-straks: akut vej straks, så intet andet end stabilisering foreslås ved siden af.
const STRAKS: Betingelse[][] = [[{ felt: "inspektion", er: "fejlstilling" }], [{ felt: "neurovaskulaer", er: "paavirket" }]];

// Som flag-fraktur (Ottawa for ankel og fod).
const OTTAWA: Betingelse[][] = [
  [{ felt: "knogleoemhed", er: "lat-malleol" }],
  [{ felt: "knogleoemhed", er: "med-malleol" }],
  [{ felt: "knogleoemhed", er: "naviculare" }],
  [{ felt: "knogleoemhed", er: "mt5" }],
  [
    { felt: "skridt-straks", er: "nej" },
    { felt: "skridt-nu", er: "nej" }
  ]
];

// Vurdering samme dag (Lægehåndbogen, Ankelsmerter 2026): frakturmistanke inkl. fald på hælen, akillesseneruptur,
// Maisonneuve, og syndesmoseskade med udtalte belastningsproblemer ("4 skridt nu: Kan ikke") eller medial skade.
const SAMME_DAG: Betingelse[][] = [
  ...OTTAWA,
  [{ felt: "mekanisme", er: "hael" }],
  [{ felt: "mekanisme", er: "smaeld" }],
  [{ felt: "akilles", er: "positiv" }],
  [{ felt: "fibula", er: "oem" }],
  [{ felt: "syndesmose", er: "oem" }, { felt: "skridt-nu", er: "nej" }],
  [{ felt: "syndesmose", er: "oem" }, { felt: "haevelse", er: "medial" }],
  [{ felt: "mekanisme", er: "udadrotation" }, { felt: "skridt-nu", er: "nej" }],
  [{ felt: "mekanisme", er: "udadrotation" }, { felt: "haevelse", er: "medial" }]
];

// Gener i flere måneder efter et traume (mulig bruskskade).
const MAANEDER_EFTER_TRAUME: Betingelse[][] = [
  [{ felt: "mekanisme", er: "inversion" }, { felt: "varighed", er: "maaneder" }],
  [{ felt: "mekanisme", er: "udadrotation" }, { felt: "varighed", er: "maaneder" }],
  [{ felt: "mekanisme", er: "hael" }, { felt: "varighed", er: "maaneder" }]
];

const EFTER_AKUT_FASE: Betingelse[][] = [[{ felt: "varighed", er: "uger" }], [{ felt: "varighed", er: "maaneder" }]];

export const ankel: Region = {
  id: "ankel",
  navn: "Ankel",

  grupper: [
    {
      id: "anamnese",
      titel: "Anamnese",
      felter: [
        {
          id: "side",
          label: "Side",
          type: "enkelt",
          valg: [
            { id: "hoejre", label: "Højre", notat: "Højresidige ankelsmerter." },
            { id: "venstre", label: "Venstre", notat: "Venstresidige ankelsmerter." },
            { id: "begge", label: "Begge", notat: "Bilaterale ankelsmerter." }
          ]
        },
        {
          id: "mekanisme",
          label: "Mekanisme",
          type: "enkelt",
          valg: [
            { id: "inversion", label: "Indadvrid", notat: "Indadvridningstraume (inversion)." },
            { id: "udadrotation", label: "Udadrotation", notat: "Udadrotations- eller eversionstraume." },
            { id: "hael", label: "Fald på hæl", notat: "Fald med landing på hælen." },
            { id: "smaeld", label: "Smæld i læg", notat: "Smæld eller følelse af spark bag på læggen ved afsæt." },
            { id: "overbelastning", label: "Overbelastning", notat: "Gener efter øget eller gentagen belastning uden enkeltstående traume." },
            { id: "andet", label: "Andet", notat: "Anden skademekanisme." }
          ]
        },
        {
          id: "varighed",
          label: "Varighed",
          type: "enkelt",
          valg: [
            { id: "timer", label: "Timer", notat: "Varighed timer." },
            { id: "dage", label: "Dage", notat: "Varighed få dage." },
            { id: "uger", label: "Uger", notat: "Varighed flere uger." },
            { id: "maaneder", label: "Måneder", notat: "Varighed flere måneder." }
          ]
        },
        {
          id: "skridt-straks",
          label: "4 skridt straks",
          type: "enkelt",
          valg: [
            { id: "ja", label: "Kunne", notat: "Kunne gå fire vægtbærende skridt umiddelbart efter skaden." },
            { id: "nej", label: "Kunne ikke", notat: "Kunne ikke gå fire vægtbærende skridt umiddelbart efter skaden." }
          ]
        },
        {
          id: "tidligere",
          label: "Tidligere vrid",
          type: "enkelt",
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen tidligere ankelskader." },
            { id: "ja", label: "Ja", notat: "Tidligere ankelforstuvning." },
            { id: "giveway", label: "Gentagne/giv-way", notat: "Gentagne forstuvninger og giv-way-episoder." }
          ]
        },
        {
          id: "disposition",
          label: "Disposition",
          type: "flere",
          valg: [
            { id: "diabetes", label: "Diabetes", notat: "Diabetes." },
            { id: "foelesans", label: "Nedsat følesans", notat: "Nedsat følesans i foden." },
            { id: "osteoporose", label: "Osteoporose", notat: "Osteoporose." }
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
          id: "skridt-nu",
          label: "4 skridt nu",
          type: "enkelt",
          valg: [
            { id: "ja", label: "Går", notat: "Går fire vægtbærende skridt ved undersøgelsen." },
            { id: "nej", label: "Kan ikke", notat: "Kan ikke gå fire vægtbærende skridt ved undersøgelsen." }
          ]
        },
        // 2026-12-14 (Daniels ønske): fejlstilling, rødme og varme er én flervalgslinje; "Ingen" udelukker de andre.
        {
          id: "inspektion",
          label: "Inspektion",
          type: "flere",
          valg: [
            { id: "ingen", label: "Ingen", alene: true, notat: "Ingen fejlstilling, rødme eller varmeøgning." },
            { id: "fejlstilling", label: "Fejlstilling", notat: "Fejlstilling." },
            { id: "roedme", label: "Rødme", notat: "Rødme." },
            { id: "varme", label: "Varme", notat: "Varmeøgning." }
          ]
        },
        {
          id: "neurovaskulaer",
          label: "Cirk./sens. distalt",
          type: "enkelt",
          valg: [
            { id: "normal", label: "Normal cirk. + sens.", notat: "Normal distal cirkulation og sensibilitet." },
            { id: "paavirket", label: "Påvirket", notat: "Påvirket distal cirkulation eller sensibilitet." }
          ]
        },
        {
          id: "haevelse",
          label: "Hævelse",
          type: "enkelt",
          valg: [
            { id: "ingen", label: "Ingen", notat: "Ingen hævelse.", normal: true },
            { id: "lateral", label: "Lateral", notat: "Hævelse lateralt." },
            { id: "medial", label: "Medial", notat: "Hævelse medialt." },
            { id: "udtalt", label: "Udtalt", notat: "Udtalt hævelse." }
          ]
        },
        // 2026-12-14 (Daniels ønske): Ottawa-punkterne for ankel og fod er én flervalgslinje; "Ingen" udelukker de andre.
        {
          id: "knogleoemhed",
          label: "Knogleømhed",
          hjaelp: "Ottawa: røntgen ved knogleømhed på nederste 6 cm af bagkant/spids af en malleol eller over os naviculare/basis af 5. mt., eller kan ikke gå 4 skridt både straks og nu. Fra 5 år; ikke ved overbelastning/neuropati (Lægehåndbogen 2026: Ankelsmerter)",
          type: "flere",
          valg: [
            { id: "ingen", label: "Ingen", alene: true, notat: "Ingen knogleømhed over malleolernes bagkant/spids (nederste 6 cm), os naviculare eller basis af 5. metatars." },
            { id: "lat-malleol", label: "Lat. mall.", notat: "Knogleømhed over laterale malleol (bagkant/spids, nederste 6 cm)." },
            { id: "med-malleol", label: "Med. mall.", notat: "Knogleømhed over mediale malleol (bagkant/spids, nederste 6 cm)." },
            { id: "naviculare", label: "Navic.", notat: "Knogleømhed over os naviculare." },
            { id: "mt5", label: "5. mt.", notat: "Knogleømhed over basis af 5. metatars." }
          ]
        },
        {
          id: "fibula",
          label: "Proksimal fibula",
          type: "enkelt",
          valg: [
            { id: "uoem", label: "Uøm", notat: "Proksimale fibula uøm." },
            { id: "oem", label: "Øm", notat: "Ømhed over proksimale fibula." }
          ]
        },
        {
          id: "ledbaand",
          label: "Laterale ledbånd",
          type: "enkelt",
          valg: [
            { id: "uoem", label: "Uømme", notat: "Laterale ledbånd uømme.", normal: true },
            { id: "oem", label: "Ømme", notat: "Ømhed over laterale ledbånd." }
          ]
        },
        // 2026-11-28: forreste skuffe tilføjet til rangering efter likelihood ratio (Netterström-Wedin 2022). Vises ved indadvrid.
        {
          id: "forskuffe",
          label: "Forreste skuffe",
          type: "enkelt",
          visHvis: [{ felt: "mekanisme", er: "inversion" }],
          valg: [
            { id: "neg", label: "Negativ", notat: "Forreste skuffetest negativ (ingen øget laksitet sammenlignet med raske side)." },
            { id: "pos", label: "Positiv", notat: "Forreste skuffetest positiv (øget laksitet sammenlignet med raske side)." }
          ]
        },
        {
          id: "syndesmose",
          label: "Syndesmose",
          type: "enkelt",
          valg: [
            { id: "uoem", label: "Uøm, squeeze neg.", notat: "Syndesmosen uøm ved palpation og squeeze-test." },
            { id: "oem", label: "Øm/squeeze +", notat: "Ømhed over syndesmosen eller positiv squeeze-test." }
          ]
        },
        {
          id: "akilles",
          label: "Akillessene",
          type: "enkelt",
          valg: [
            { id: "normal", label: "Intakt, Thompson neg.", notat: "Akillessenen uden defekt; negativ Simmonds-Thompson-test." },
            { id: "positiv", label: "Thompson +/defekt", notat: "Positiv Simmonds-Thompson-test eller palpabel defekt i akillessenen." },
            // 2026-12-23: tilføjet til akillestendinopati. De to øvrige valg og flag-akilles er uændrede.
            { id: "oem", label: "Øm/fortykket, Thompson neg.", notat: "Akillessenen øm eller fortykket, uden defekt; negativ Simmonds-Thompson-test." }
          ]
        },
        {
          id: "objektivt-tekst",
          label: "Supplerende",
          type: "tekst",
          pladsholder: "Kort supplerende objektive fund"
        }
      ]
    }
  ],

  notat: [
    {
      overskrift: "S",
      felter: ["side", "mekanisme", "varighed", "skridt-straks", "tidligere", "disposition", "feber", "anamnese-tekst"]
    },
    {
      overskrift: "O",
      felter: [
        "skridt-nu",
        "inspektion",
        "neurovaskulaer",
        "haevelse",
        "knogleoemhed",
        "fibula",
        "ledbaand",
        "forskuffe",
        "syndesmose",
        "akilles",
        "objektivt-tekst"
      ]
    }
  ],

  kilder: [
    {
      id: "lh-ankelsmerter",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Ankelsmerter (symptomer og tegn)",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/symptomer-og-tegn/ankelsmerter/",
      sidstTjekket: "2026-12-23"
    },
    {
      id: "lh-ankelskade-akut",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Ankelskade, akut",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/laeg-ankel-og-fod/ankelskade-akut/",
      sidstTjekket: "2026-12-23"
    },
    {
      id: "lh-ankelfraktur",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Ankel, frakturer",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/knoglebrud/ankel/",
      sidstTjekket: "2026-12-21"
    },
    {
      id: "lh-akillesseneruptur",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Akillesseneruptur",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/laeg-ankel-og-fod/akillesseneruptur/",
      sidstTjekket: "2026-12-23"
    },
    {
      id: "lh-akillestendinose",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Akillestendinose",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/fysmed-og-rehab/tilstande-og-sygdomme/laeg-ankel-og-fod/akillestendinose/",
      sidstTjekket: "2026-12-23"
    },
    {
      id: "lh-tendinopatier-ankel",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Tendinopatier, ankel og læg",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/fysmed-og-rehab/tilstande-og-sygdomme/laeg-ankel-og-fod/tendinopatier-ankel-og-laeg/",
      sidstTjekket: "2026-12-23"
    },
    {
      id: "lh-ankel-ustabil",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Kronisk lateral ankelinstabilitet",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/laeg-ankel-og-fod/ankel-ustabil/",
      sidstTjekket: "2026-12-09"
    },
    {
      id: "lh-ankel-brusk",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Ankel, bruskskader",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/laeg-ankel-og-fod/ankel-bruskskader/",
      sidstTjekket: "2026-11-26"
    },
    RH_MONOARTRIT,
    // Likelihood ratio til rangering (læst 2026-11-28). Ikke-dansk; ikke fra almen praksis.
    {
      id: "netterstrom-wedin-2022-ankel",
      udgiver: "Sports Health",
      dansk: false,
      titel: "Netterström-Wedin F m.fl. Diagnostic Accuracy of Clinical Tests Assessing Ligamentous Injury of the Talocrural and Subtalar Joints: A Systematic Review With Meta-Analysis (fuld tekst læst)",
      aar: 2022,
      url: "https://doi.org/10.1177/19417381211029953",
      sidstTjekket: "2026-11-28"
    }
  ],

  roedeFlag: [
    {
      id: "flag-straks",
      tekst:
        "Truet ben: åben skade med mistanke om dyb skade, fejlstilling med truet hud, kredsløbs- eller nervepåvirkning, eller hurtigt tiltagende, uforholdsmæssigt stærke smerter (mistanke om kompartmentsyndrom).",
      handling:
        "Straks til akut vurdering. Ved åbent brud dækkes såret sterilt, og patienten indlægges akut. Røntgen må ikke forsinke reponering, hvis hud eller kredsløb er truet.",
      // 2026-12-14: kun feltnavnet i betingelsen er ændret (fejlstilling er nu et valg i "Inspektion"); tekst og
      // handling er uændrede. Godkendt igen af lægen 2026-12-14 (beslutningskort, der nævner flaget).
      fremhaevHvis: [[{ felt: "inspektion", er: "fejlstilling" }], [{ felt: "neurovaskulaer", er: "paavirket" }]],
      kilder: ["lh-ankelsmerter", "lh-ankelfraktur"],
      status: "GODKENDT",
      godkendtDato: "2026-12-14"
    },
    {
      id: "flag-fraktur",
      tekst:
        "Fraktur (Ottawa-reglerne): røntgen af anklen ved smerter i malleolområdet og knogleømhed over de nederste 6 cm af bagkanten eller spidsen af en malleol, eller manglende evne til at gå fire vægtbærende skridt både umiddelbart efter skaden og ved undersøgelsen. Røntgen af foden ved smerter i mellemfoden og knogleømhed over os naviculare eller basis af 5. metatars, eller samme manglende gangevne. Reglerne gælder voksne og børn fra 5 år, som var normalt gående før skaden og kan undersøges pålideligt.",
      handling:
        "Samme dag til røntgen eller akutmodtagelse. Ved anden klinisk frakturmistanke målrettet røntgen uanset Ottawa-reglerne. Reglerne udelukker ikke alle bagfodsfrakturer, syndesmose- eller seneskader.",
      // 2026-12-14: de fire Ottawa-punkter er nu ét flervalgsfelt; samme punkter fremhæver som før (test i
      // lib/ankel-felter.test.ts). Tekst og handling er uændrede. Godkendt igen af lægen 2026-12-14 (beslutningskort).
      fremhaevHvis: [
        [{ felt: "knogleoemhed", er: "lat-malleol" }],
        [{ felt: "knogleoemhed", er: "med-malleol" }],
        [{ felt: "knogleoemhed", er: "naviculare" }],
        [{ felt: "knogleoemhed", er: "mt5" }],
        [
          { felt: "skridt-straks", er: "nej" },
          { felt: "skridt-nu", er: "nej" }
        ]
      ],
      kilder: ["lh-ankelsmerter", "lh-ankelfraktur"],
      status: "GODKENDT",
      godkendtDato: "2026-12-14",
      konflikt: {
        beskrivelse:
          "Ordlyden af Ottawa-reglerne er forskellig i to sider i Lægehåndbogen. \"Ankelsmerter\" (2026): knogleømhed over de nederste 6 cm af bagkanten eller spidsen af malleolen, og manglende evne til at gå fire vægtbærende skridt både umiddelbart og ved undersøgelsen. \"Ankelskade, akut\" (2025): knogleømhed ved palpation af malleol, og patienten kan ikke støtte på foden hverken umiddelbart eller ved senere undersøgelse. Teksten her følger den nyeste side.",
        kilder: ["lh-ankelsmerter", "lh-ankelskade-akut"]
      }
    },
    {
      id: "flag-akilles",
      tekst:
        "Akillesseneruptur: smæld eller følelse af spark bag på læggen ved afsæt, svækket afsæt, ofte palpabel defekt; positiv Simmonds-Thompson-test. Smerterne kan hurtigt aftage trods komplet ruptur, og bevaret aktiv plantarfleksion eller gangevne udelukker ikke ruptur.",
      handling:
        "Samme dag til skadestue/ortopædkirurgisk afdeling. Anklen holdes plantarflekteret i en egnet skinne; undgå dorsalfleksion og belastning indtil vurderingen. Ultralyd må ikke forsinke henvisning.",
      fremhaevHvis: [[{ felt: "mekanisme", er: "smaeld" }], [{ felt: "akilles", er: "positiv" }]],
      kilder: ["lh-ankelsmerter", "lh-akillesseneruptur"],
      status: "GODKENDT",
      godkendtDato: "2026-11-15"
    },
    {
      id: "flag-syndesmose",
      tekst:
        "Syndesmose- eller Maisonneuve-skade: smerter mellem distale tibia og fibula, ofte efter udadrotation. Samtidig medial ankelømhed eller ømhed over proksimale fibula skærper mistanken om en ustabil skade. Negative tests udelukker ikke skaden.",
      handling:
        "Samme dag ved mistanke om Maisonneuve-skade eller syndesmoseskade med udtalte belastningsproblemer eller samtidig medial skade. Ved mistanke om Maisonneuve-skade røntgen af hele underbenet.",
      fremhaevHvis: [
        [{ felt: "syndesmose", er: "oem" }],
        [{ felt: "fibula", er: "oem" }],
        [{ felt: "mekanisme", er: "udadrotation" }]
      ],
      kilder: ["lh-ankelsmerter", "lh-ankelskade-akut"],
      status: "GODKENDT",
      godkendtDato: "2026-11-15"
    },
    {
      id: "flag-artrit",
      tekst:
        "Akut artrit, herunder infektion: rødme, varme og udtalt bevægeømhed uden en passende skademekanisme. Region Hovedstaden: mistanke om septisk artrit bestyrkes ved varmt, rødt, betydeligt hævet led eller ved feber og medtaget almentilstand.",
      handling: "Samme dag ved mistanke om ledinfektion (Region Hovedstaden: akut indlæggelse i ortopædkirurgisk regi via CVI).",
      // 2026-11-16 (lægens afgørelse 3): feber er en ekstra mulighed (ELLER), aldrig et krav.
      // 2026-12-14: rødme og varme er nu valg i "Inspektion"; tekst og handling er uændrede. Godkendt igen af lægen 2026-12-14.
      fremhaevHvis: [[{ felt: "inspektion", er: "roedme" }], [{ felt: "inspektion", er: "varme" }], [{ felt: "feber", er: "ja" }]],
      kilder: ["lh-ankelsmerter", "rh-monoartrit"],
      // 2026-11-16: betingelsen blev ændret på generel tilladelse → UDKAST. Godkendt af lægen enkeltvis 2026-11-16.
      status: "GODKENDT",
      godkendtDato: "2026-12-14"
    },
    {
      id: "flag-neuropati",
      tekst:
        "Diabetes eller nedsat følesans: Ottawa-reglerne gælder ikke ved upålidelig undersøgelse, fx ved neuropati. Vær tilbageholdende med kulde og kompression ved nedsat cirkulation eller sensibilitet.",
      handling: "Vurder røntgen på klinisk mistanke uanset Ottawa-reglerne.",
      fremhaevHvis: [[{ felt: "disposition", er: "diabetes" }], [{ felt: "disposition", er: "foelesans" }]],
      kilder: ["lh-ankelsmerter"],
      status: "GODKENDT",
      godkendtDato: "2026-11-15"
    },
    {
      id: "flag-stressfraktur",
      tekst:
        "Stressfraktur: belastningssmerter og fokal knogleømhed, ofte efter øget aktivitet; kan opleves som akut opstået. Tidlige røntgenoptagelser kan være normale. Ottawa-reglerne gælder ikke ved overbelastningsskader.",
      handling:
        "Aflast; røntgen som første undersøgelse. Hurtig videre vurdering ved fortsat mistanke trods normal røntgen. Ved mistanke om stressfraktur i os naviculare må afklaringen ikke udskydes til et senere kontrolrøntgen.",
      fremhaevHvis: [[{ felt: "mekanisme", er: "overbelastning" }]],
      kilder: ["lh-ankelsmerter"],
      status: "GODKENDT",
      godkendtDato: "2026-11-15"
    }
  ],

  differentialdiagnoser: [
    {
      id: "diff-distorsion",
      navn: "Lateral ankeldistorsion",
      kendetegn: [
        "Typisk inversionstraume; ømhed foran og under laterale malleol",
        "Lig. talofibulare anterius rumperer oftest først, derefter lig. calcaneofibulare",
        "Grad I: partiel ruptur · Grad II: total ruptur af ATFL · Grad III: total ruptur af ATFL og CFL",
        "Hævelsens størrelse afgør ikke sværhedsgraden; skuffetest og talar tilt har begrænset værdi akut",
        "Ny undersøgelse efter 3–5 dage giver mere korrekt vurdering"
      ],
      notat: "Foreneligt med lateral ankeldistorsion.",
      // Først når Ottawa er besvaret negativt: ingen knogleømhed, og kunne gå straks eller nu.
      foreneligHvis: [
        [
          { felt: "mekanisme", er: "inversion" },
          { felt: "ledbaand", er: "oem" },
          { felt: "knogleoemhed", er: "ingen" },
          { felt: "skridt-straks", er: "ja" }
        ],
        [
          { felt: "mekanisme", er: "inversion" },
          { felt: "ledbaand", er: "oem" },
          { felt: "knogleoemhed", er: "ingen" },
          { felt: "skridt-nu", er: "ja" }
        ]
      ],
      kilder: ["lh-ankelsmerter", "lh-ankelskade-akut"],
      // Likelihood ratio (læst 2026-11-28, Netterström-Wedin 2022, puljet bivariat metaanalyse). Ligamentpalpation har kun spændvidder (sens. 95–100 %, spec. 0–32 %) og ingen LR.
      fund: [
        { hvis: [{ felt: "forskuffe", er: "pos" }], lr: 3.97, kilder: ["netterstrom-wedin-2022-ankel"], klynge: "lateral-ligament", population: "akutmodtagelser og ortopædiske/idrætsmedicinske ambulatorier, overvejende sportsaktive, ikke almen praksis (metaanalyse, 6 studier, 885 observationer; referencestandard artrografi eller ultralyd; stor heterogenitet); målsygdom: enhver lateral ligamentskade" },
        { hvis: [{ felt: "forskuffe", er: "neg" }], lr: 0.54, kilder: ["netterstrom-wedin-2022-ankel"], klynge: "lateral-ligament", population: "akutmodtagelser og ortopædiske/idrætsmedicinske ambulatorier, overvejende sportsaktive, ikke almen praksis (metaanalyse, 6 studier, 885 observationer; referencestandard artrografi eller ultralyd; stor heterogenitet); målsygdom: enhver lateral ligamentskade" }
      ],
      konflikt: {
        beskrivelse:
          "Lægehåndbogen (Akutte ankelsmerter, 2026; Ankelskade, akut, 2025): skuffetest og talar tilt har begrænset værdi i den helt akutte fase og kan som regel vente; ny undersøgelse efter 3–5 dage giver en mere korrekt vurdering. Netterström-Wedin 2022 (metaanalyse, ikke almen praksis) finder for forreste skuffe LR+ 3,97 (95 % KI 1,50–10,47) / LR− 0,54 og anfører, at undersøgelsen er mest præcis efter 2–7 dage frem for < 48 timer. Kilderne er enige om timingen; LR'en er puljet på tværs af tidspunkter og er mest pålidelig ved den forsinkede undersøgelse. En negativ test udelukker ikke ligamentskade.",
        kilder: ["lh-ankelsmerter", "lh-ankelskade-akut", "netterstrom-wedin-2022-ankel"]
      },
      status: "UDKAST"
    },
    {
      id: "diff-fraktur",
      navn: "Fraktur (malleol, fod eller bagfod)",
      kendetegn: [
        "Fokal knogleømhed og belastningsbesvær",
        "Tænk ud over malleolerne: talus og calcaneus ved bagfodssmerter, basis af 5. metatars, proksimale fibula",
        "Fald på hælen giver mistanke om fraktur i calcaneus eller talus",
        "Frakturer er hyppigere hos ældre; nogle kan ligne en distorsion og være svære at se på første røntgen"
      ],
      notat: "Fraktur mistænkes.",
      foreneligHvis: [...OTTAWA, [{ felt: "mekanisme", er: "hael" }], [{ felt: "inspektion", er: "fejlstilling" }]],
      kilder: ["lh-ankelsmerter", "lh-ankelfraktur", "lh-ankelskade-akut"],
      status: "UDKAST"
    },
    {
      id: "diff-syndesmose",
      navn: "Syndesmoseskade / Maisonneuve-skade",
      kendetegn: [
        "Ofte udadrotation (evt. kombineret med dorsalfleksion)",
        "Smerter mellem distale tibia og fibula; positiv squeeze-test eller smerter ved udadrotation",
        "Maisonneuve: proksimal fibulafraktur og skade på syndesmosen"
      ],
      notat: "Syndesmoseskade mistænkes.",
      foreneligHvis: [
        [{ felt: "syndesmose", er: "oem" }],
        [{ felt: "fibula", er: "oem" }],
        [{ felt: "mekanisme", er: "udadrotation" }]
      ],
      kilder: ["lh-ankelsmerter", "lh-ankelskade-akut"],
      status: "UDKAST"
    },
    {
      id: "diff-medial",
      navn: "Medial ligamentskade (lig. deltoideum)",
      kendetegn: [
        "Eversionstraume, ofte med samtidig syndesmoseskade eller fraktur",
        "Isolerede mediale ligamentskader er sjældne (1–2 % af ligamentskaderne i anklen)"
      ],
      notat: "Medial ligamentskade overvejes.",
      foreneligHvis: [[{ felt: "mekanisme", er: "udadrotation" }, { felt: "haevelse", er: "medial" }]],
      kilder: ["lh-ankelskade-akut"],
      status: "UDKAST"
    },
    {
      id: "diff-akilles",
      navn: "Akillesseneruptur",
      kendetegn: [
        "Pludselige smerter og nedsat kraft ved forceret belastning; smæld",
        "Kan ikke stå på tæer; positiv Thompsons test; ofte palpabel defekt",
        "Aktiv plantarfleksion kan være mulig liggende uden modstand trods ruptur"
      ],
      notat: "Akillesseneruptur mistænkes.",
      foreneligHvis: [[{ felt: "mekanisme", er: "smaeld" }], [{ felt: "akilles", er: "positiv" }]],
      kilder: ["lh-akillesseneruptur", "lh-ankelsmerter"],
      status: "UDKAST"
    },
    {
      id: "diff-akillestendinopati",
      navn: "Akillestendinopati",
      kendetegn: [
        "Smerter og hævelse bag hælen og op over senen ved gang eller løb",
        "Smerter ved start af aktivitet, som aftager undervejs og forværres efterfølgende; morgenstivhed",
        "Senen øm og evt. fortykket, især ved fæstet på calcaneus; smerter ved isometrisk plantarfleksion (stå på tæer)",
        "Udløsende årsag: ændret træning, uvant belastning eller fodtøj",
        "Differentialdiagnose: akillesseneruptur"
      ],
      notat: "Foreneligt med akillestendinopati.",
      foreneligHvis: [[{ felt: "akilles", er: "oem" }]],
      kilder: ["lh-akillestendinose", "lh-tendinopatier-ankel"],
      status: "UDKAST"
    },
    {
      id: "diff-sene",
      navn: "Anden seneskade / peroneusluksation",
      kendetegn: [
        "Smerter og hævelse langs en sene",
        "Smerter bag laterale malleol med klik eller sene, der springer frem over malleolen: peroneal seneluksation",
        "Mekanisme: supination i dorsalfleksion mod kontraheret peroneusmuskulatur"
      ],
      notat: "Seneskade overvejes.",
      kilder: ["lh-ankelsmerter", "lh-ankelskade-akut"],
      status: "UDKAST"
    },
    {
      id: "diff-stressfraktur",
      navn: "Stressfraktur",
      kendetegn: [
        "Belastningssmerter og fokal knogleømhed efter øget aktivitet",
        "Tidlige røntgenoptagelser kan være normale"
      ],
      notat: "Stressfraktur mistænkes.",
      foreneligHvis: [[{ felt: "mekanisme", er: "overbelastning" }]],
      kilder: ["lh-ankelsmerter"],
      status: "UDKAST"
    },
    {
      id: "diff-brusk",
      navn: "Osteokondral skade (bruskskade i anklen)",
      kendetegn: [
        "Efter ankeltraume: vedvarende dybe ledsmerter, stivhed, hævelse eller aflåsning",
        "Røntgen viser ofte et lille knoglefragment; ellers MR ved fortsat mistanke"
      ],
      notat: "Osteokondral skade overvejes.",
      foreneligHvis: MAANEDER_EFTER_TRAUME,
      kilder: ["lh-ankel-brusk", "lh-ankelsmerter"],
      status: "UDKAST"
    },
    {
      id: "diff-instabilitet",
      navn: "Kronisk lateral ankelinstabilitet",
      kendetegn: [
        "Tidligere distorsion; gentagne giv-way-episoder og usikkerhed på ujævnt underlag",
        "Omkring 20 % med lateral forstuvning udvikler kronisk instabilitet",
        "Mekanisk: positiv anterior drawer eller talar tilt (sideforskel > 5° eller tilt > 10°)",
        "Funktionel (proprioceptiv): negativ løshedsundersøgelse"
      ],
      notat: "Foreneligt med kronisk lateral ankelinstabilitet.",
      foreneligHvis: [[{ felt: "tidligere", er: "giveway" }]],
      kilder: ["lh-ankel-ustabil"],
      status: "UDKAST"
    },
    {
      id: "diff-artrit",
      navn: "Akut artrit, herunder septisk",
      kendetegn: [
        "Rødme, varme og udtalt bevægeømhed uden passende skademekanisme",
        "Region Hovedstaden: hyppige differentialdiagnoser er urinsyregigt, pyrofosfatartrit, reaktiv artrit og sarkoidose (ofte ankelled og erythema nodosum)"
      ],
      notat: "Akut artrit overvejes.",
      foreneligHvis: [[{ felt: "inspektion", er: "roedme" }], [{ felt: "inspektion", er: "varme" }], [{ felt: "feber", er: "ja" }]],
      kilder: ["lh-ankelsmerter", "rh-monoartrit"],
      status: "UDKAST"
    },
    // 2026-11-16: manglende indhold fra review (UDKAST til lægens godkendelse).
    {
      id: "diff-ikke-artikulaer",
      navn: "Ikke-artikulær hævelse (erysipelas, dyb venetrombose, senelidelse)",
      kendetegn: ["Region Hovedstaden: de vigtigste ikke-artikulære differentialdiagnoser til akut monoartrit er erysipelas, dyb venetrombose og senelidelser"],
      notat: "Ikke-artikulær årsag (erysipelas, dyb venetrombose, senelidelse) overvejes.",
      foreneligHvis: [[{ felt: "inspektion", er: "roedme" }], [{ felt: "inspektion", er: "varme" }]],
      kilder: ["rh-monoartrit"],
      status: "UDKAST"
    }
  ],

  behandling: [
    {
      id: "beh-initial",
      tekst:
        "Første smertefulde fase: ro, aflastning, beskyttelse og elevation. RICE kan anvendes: kulde 10–15 minutter ad gangen med klæde mellem hud og kuldepakning, elastisk bind ved hævelse (må ikke kompromittere cirkulation eller følesans), elevation over hjertehøjde. Paracetamol efter behov. RICE må ikke forsinke akut henvisning.",
      gaelderFor: ["diff-distorsion", "diff-fraktur", "diff-syndesmose", "diff-medial", "diff-akilles", "diff-sene"],
      forslagVed: ["diff-distorsion", "diff-syndesmose", "diff-medial"],
      // Kulde og kompression: tilbageholdenhed ved nedsat følesans eller cirkulation (Lægehåndbogen, Ankelsmerter 2026).
      medmindre: [...STRAKS, ...SAMME_DAG, ...EFTER_AKUT_FASE, [{ felt: "disposition", er: "foelesans" }]],
      notat: "Rådgivet om ro, aflastning, elevation og kulde. Paracetamol efter behov.",
      kilder: ["lh-ankelsmerter"],
      status: "UDKAST"
    },
    {
      id: "beh-fraktur-mistanke",
      tekst:
        "Ved mistanke om fraktur eller ustabil skade: aflast og immobiliser indtil akut vurdering; undgå unødig belastning, indtil røntgen og behandlingsplan foreligger.",
      gaelderFor: ["diff-fraktur", "diff-syndesmose"],
      forslagVed: ["diff-fraktur", "diff-syndesmose"],
      foreslaaHvis: [...STRAKS, ...SAMME_DAG],
      notat: "Aflastet og immobiliseret indtil akut vurdering.",
      kilder: ["lh-ankelsmerter", "lh-ankelfraktur"],
      status: "UDKAST"
    },
    {
      id: "beh-akilles-skinne",
      tekst: "Ved mistanke om akillesseneruptur: anklen plantarflekteret i egnet skinne; undgå dorsalfleksion og belastning indtil vurderingen.",
      gaelderFor: ["diff-akilles"],
      forslagVed: ["diff-akilles"],
      notat: "Anklen plantarflekteret i skinne indtil vurdering.",
      kilder: ["lh-ankelsmerter"],
      status: "UDKAST"
    },
    {
      id: "beh-distorsion",
      tekst:
        "Ukompliceret lateral distorsion: behovet for ro er størst de første 1–2 døgn; derefter gradvis beskyttet belastning og bevægelse. Ved svær distorsion kan kortvarig immobilisering være nødvendig, typisk op til 10 dage. En stabiliserende ankelortose begrænser ny inversion; et elastisk bind giver ikke samme beskyttelse. Rutinemæssig tidlig henvisning til fysioterapeut anbefales ikke.",
      gaelderFor: ["diff-distorsion"],
      forslagVed: ["diff-distorsion"],
      medmindre: [...STRAKS, ...SAMME_DAG, ...EFTER_AKUT_FASE],
      notat: "Gradvis beskyttet belastning og bevægelse. Stabiliserende ankelortose.",
      kilder: ["lh-ankelsmerter"],
      status: "UDKAST"
    },
    {
      id: "beh-distorsion-medicin",
      tekst:
        "Akut ankelskade: NSAID, evt. suppleret med paracetamol, de første dage – fx paracetamol 0,5 g 2 tabletter × 4 i 2–4 dage og NSAID i 5–7 dage.",
      gaelderFor: ["diff-distorsion"],
      notat: "NSAID og paracetamol de første dage.",
      kilder: ["lh-ankelskade-akut"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "\"Ankelskade, akut\" (2025) anbefaler NSAID evt. suppleret med paracetamol de første dage. Den nyere \"Ankelsmerter\" (2026) nævner kun paracetamol efter behov i den initiale behandling.",
        kilder: ["lh-ankelskade-akut", "lh-ankelsmerter"]
      }
    },
    {
      id: "beh-proprioceptiv",
      tekst:
        "Efter den akutte fase: mobilisering, ankeløvelser og proprioceptiv træning. Tape eller ortose anbefales i 6–12 måneder efter akut ankelskade som sekundær profylakse. Ultralydsbehandling anbefales ikke.",
      gaelderFor: ["diff-distorsion", "diff-instabilitet"],
      forslagVed: ["diff-distorsion"],
      foreslaaHvis: EFTER_AKUT_FASE,
      medmindre: [...STRAKS, ...SAMME_DAG],
      notat: "Instrueret i ankeløvelser og balancetræning. Tape eller ortose ved sport i 6–12 måneder.",
      kilder: ["lh-ankelskade-akut"],
      status: "UDKAST"
    },
    {
      id: "beh-instabilitet",
      tekst:
        "Kronisk lateral instabilitet: balance-, proprioceptions- og styrketræning af peronealmuskulaturen; velstøttende fodtøj eller ankelstøtte; undgå aktiviteter, der udløser nye distorsioner. Kirurgi ved mekanisk instabilitet trods 3–6 måneders struktureret fysioterapi.",
      gaelderFor: ["diff-instabilitet"],
      notat: "Henvist til struktureret balance- og peronealtræning.",
      kilder: ["lh-ankel-ustabil"],
      status: "UDKAST"
    },
    {
      id: "beh-overbelastning",
      tekst:
        "Overbelastning: den udløsende aktivitet standses eller reduceres. Ved mistanke om stressfraktur aflastes, og diagnosen afklares, før belastningen øges. Smerter efter overbelastning skal ikke automatisk behandles som en forstuvning.",
      gaelderFor: ["diff-stressfraktur", "diff-sene"],
      forslagVed: ["diff-stressfraktur"],
      notat: "Udløsende aktivitet reduceret; aflastning indtil afklaring.",
      kilder: ["lh-ankelsmerter"],
      status: "UDKAST"
    },
    {
      id: "beh-akillestendinopati",
      tekst:
        "Akillestendinopati: reduceret aktivitet kombineret med excentrisk træning er basisbehandlingen; ofte er 3 måneders træningsprogram nødvendigt, med gradvis øget belastning. Skoindlæg på 0,5–2 cm under hælen. NSAID ved behov, fx ibuprofen 400 mg × 3 dagligt, evt. som gel. Glukokortikoidinjektion: dokumentation for effekt mangler, og intratendinøs injektion er associeret med seneruptur.",
      gaelderFor: ["diff-akillestendinopati"],
      forslagVed: ["diff-akillestendinopati"],
      medmindre: [...STRAKS, ...SAMME_DAG],
      notat: "Rådgivet om reduceret belastning og excentrisk træning i 3 måneder. Hælindlæg.",
      kilder: ["lh-akillestendinose", "lh-tendinopatier-ankel"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "\"Akillestendinose\" (2026): excentrisk træning og reduceret aktivitet er basisbehandlingen, og hælindlæg bruges, til smerterne er væsentligt bedre, hvilket kan tage 3–12 måneder. \"Tendinopatier, ankel og læg\" (2025): aflastning til symptomfrihed, og hælindlæg i nogle uger. Teksten her følger den nyeste side.",
        kilder: ["lh-akillestendinose", "lh-tendinopatier-ankel"]
      }
    },
    {
      id: "beh-brusk",
      tekst: "Mistanke om bruskskade: undgå kraftig belastning, indtil diagnosen er afklaret.",
      gaelderFor: ["diff-brusk"],
      forslagVed: ["diff-brusk"],
      notat: "Rådgivet om at undgå kraftig belastning indtil afklaring.",
      kilder: ["lh-ankel-brusk"],
      status: "UDKAST"
    },
    {
      id: "beh-vte",
      tekst:
        "Voksne med immobiliserende bandage eller markant nedsat mobilitet bør have en individuel vurdering af risikoen for venøs tromboemboli og blødning; farmakologisk profylakse efter lokal behandlingsplan.",
      gaelderFor: ["diff-fraktur", "diff-akilles"],
      notat: "VTE-risiko vurderet.",
      kilder: ["lh-ankelfraktur"],
      status: "UDKAST"
    },
    {
      id: "beh-opfoelgning",
      tekst:
        "Ny klinisk vurdering efter 3–5 dage ved usikker diagnose eller smertebegrænset første undersøgelse. Genvurder ved manglende tydelig bedring inden for 5–7 dage, fortsat manglende evne til at støtte, fokal knogleømhed, dybe ledsmerter eller aflåsning. Et normalt første røntgenbillede afslutter ikke udredningen ved fortsat klinisk mistanke.",
      notat: "Kontrol om 3–5 dage; tidligere ved forværring.",
      kilder: ["lh-ankelsmerter", "lh-ankelskade-akut"],
      status: "UDKAST"
    }
  ],

  henvisning: [
    {
      // Fysioterapi står først i alle regioner: den hyppigste MSK-henvisning (lægens ønske 2026-11-24).
      id: "hen-fys",
      til: "Fysioterapi",
      kriterier:
        "Kronisk lateral ankelinstabilitet: struktureret genoptræningsforløb med balance- og proprioceptionsøvelser, styrketræning af peronealmuskulaturen og neuromuskulær kontrol- og reaktionstræning. Kirurgi først ved persisterende instabilitet trods 3–6 måneders struktureret fysioterapi. Akillestendinopati: tilpasset øvelsesprogram.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-instabilitet", "diff-akillestendinopati"],
      forslagVed: ["diff-instabilitet"],
      foreslaaHvis: [[{ felt: "tidligere", er: "giveway" }]],
      medmindre: [...STRAKS, ...SAMME_DAG],
      notat: "Henvist til fysioterapi mhp. struktureret genoptræning af anklen.",
      kilder: ["lh-ankel-ustabil", "lh-tendinopatier-ankel"],
      status: "UDKAST"
    },
    {
      id: "hen-straks",
      til: "Akut vurdering / indlæggelse straks",
      kriterier:
        "Åben skade med mistanke om dyb skade, fejlstilling med truet hud, kredsløbs- eller nervepåvirkning, mistanke om kompartmentsyndrom.",
      hast: "akut",
      gyldighed: "national",
      forslagVed: ["diff-distorsion", "diff-fraktur", "diff-syndesmose", "diff-medial", "diff-akilles"],
      foreslaaHvis: STRAKS,
      notat: "Henvist straks til akut vurdering.",
      kilder: ["lh-ankelsmerter", "lh-ankelfraktur"],
      status: "UDKAST"
    },
    {
      id: "hen-samme-dag",
      til: "Røntgen eller akutmodtagelse samme dag",
      kriterier:
        "Mistanke om akut fraktur (Ottawa-reglerne eller anden klinisk mistanke), luksation, akillesseneruptur eller ledinfektion; mistanke om Maisonneuve-skade eller syndesmoseskade med udtalte belastningsproblemer eller samtidig medial skade.",
      hast: "akut",
      gyldighed: "national",
      forslagVed: ["diff-distorsion", "diff-fraktur", "diff-syndesmose", "diff-medial", "diff-akilles", "diff-akillestendinopati"],
      foreslaaHvis: SAMME_DAG,
      medmindre: STRAKS,
      notat: "Henvist samme dag til akut vurdering.",
      kilder: ["lh-ankelsmerter", "lh-ankelfraktur", "lh-akillesseneruptur"],
      status: "UDKAST"
    },
    {
      id: "hen-roentgen",
      til: "Røntgen (stressfraktur eller bruskskade)",
      kriterier:
        "Mistanke om stressfraktur: røntgen er første undersøgelse, men tidlige optagelser kan være normale; ved mistanke om stressfraktur i os naviculare bør afklaringen ikke udskydes til et senere kontrolrøntgen. Mistanke om bruskskade: røntgen er første valg; MR ved negativ røntgen og fortsat klinisk mistanke.",
      gyldighed: "national",
      forslagVed: ["diff-stressfraktur", "diff-brusk"],
      foreslaaHvis: [[{ felt: "mekanisme", er: "overbelastning" }], ...MAANEDER_EFTER_TRAUME],
      medmindre: STRAKS,
      notat: "Henvist til røntgen.",
      kilder: ["lh-ankelsmerter", "lh-ankel-brusk"],
      status: "UDKAST"
    },
    {
      id: "hen-hurtig",
      til: "Billeddiagnostik eller ortopædkirurgisk vurdering (hurtigt)",
      kriterier:
        "Fortsat mistanke om syndesmoseskade, seneluksation eller stressfraktur trods normal røntgen. Aflast og beskyt skaden imens. CT eller MR kan være relevant ved fortsat mistanke om strukturel skade.",
      hast: "subakut",
      gyldighed: "national",
      gaelderFor: ["diff-syndesmose", "diff-sene", "diff-stressfraktur"],
      notat: "Henvist til hurtig videre vurdering trods normal røntgen.",
      kilder: ["lh-ankelsmerter"],
      status: "UDKAST"
    },
    {
      id: "hen-langvarig",
      til: "Ortopædkirurg",
      kriterier:
        "Ankelskade, hvor patienten ikke er symptomfri efter 3 måneder (revurder om fraktur er overset), eller længerevarende ankelsmerter uden sikker årsag. Røntgen bør gentages efter 1 måned, hvis der fortsat er smerter ved almindelig gang.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-distorsion", "diff-brusk"],
      notat: "Henvist til ortopædkirurg pga. vedvarende gener efter ankelskade.",
      kilder: ["lh-ankelskade-akut", "lh-ankel-brusk"],
      status: "UDKAST"
    },
    {
      id: "hen-brusk",
      til: "Ortopædkirurg (bruskskade)",
      kriterier: "Klinisk mistanke om bruskskade og knogleavulsion, eller røntgenfund med mistanke om osteokondral fraktur.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-brusk"],
      notat: "Henvist til ortopædkirurg mhp. osteokondral skade.",
      kilder: ["lh-ankel-brusk"],
      status: "UDKAST"
    },
    {
      id: "hen-instabilitet",
      til: "Ortopædkirurg (instabilitet)",
      kriterier:
        "Manglende bedring efter målrettet konservativ behandling; klinisk eller radiologisk påvist mekanisk løshed; ledsagende deformitet, bruskskade eller seneskade.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-instabilitet"],
      notat: "Henvist til ortopædkirurg mhp. kronisk ankelinstabilitet.",
      kilder: ["lh-ankel-ustabil"],
      status: "UDKAST"
    },
    {
      id: "hen-tendinopati",
      til: "Idrætsklinik eller ortopædkirurgisk afdeling (akillestendinopati)",
      kriterier:
        "Symptomer i mere end 3 måneder: idrætsklinik eller ortopædkirurgisk afdeling med idrætstraumatologisk sektor. Vedvarende gener og manglende effekt af excentriske øvelser: højvolumeninjektion (HVI) eller operation kan undtagelsesvist være aktuel.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-akillestendinopati"],
      notat: "Henvist pga. akillestendinopati uden tilstrækkelig effekt af træning.",
      kilder: ["lh-tendinopatier-ankel", "lh-akillestendinose"],
      status: "UDKAST"
    },
    {
      id: "hen-septisk",
      til: "Akut indlæggelse (ortopædkirurgi via CVI)",
      kriterier: "Mistanke om septisk artrit.",
      hast: "akut",
      gyldighed: "Region Hovedstaden",
      forslagVed: ["diff-artrit"],
      foreslaaHvis: [
        [{ felt: "feber", er: "ja" }],
        [{ felt: "inspektion", er: "varme" }, { felt: "inspektion", er: "roedme" }, { felt: "haevelse", er: "udtalt" }]
      ],
      notat: "Henvist akut til CVI mhp. septisk artrit.",
      kilder: ["rh-monoartrit"],
      status: "UDKAST"
    },
    {
      id: "hen-reumatolog",
      til: "Reumatologisk hotline / praktiserende reumatolog",
      kriterier:
        "Akut monoartrit uden mistanke om septisk artrit: ved betydelige smerter og/eller funktionsbegrænsning kan patienten konfereres med reumatologisk hotline mhp. akut eller subakut vurdering, ledpunktur og krystalmikroskopi. Både praktiserende speciallæger i reumatologi og reumatologiske afdelinger varetager udredning og behandling.",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-artrit"],
      notat: "Konfereret med reumatolog.",
      kilder: ["rh-monoartrit"],
      status: "UDKAST"
    }
  ]
};
