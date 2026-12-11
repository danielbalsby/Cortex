import { RH_MONOARTRIT, RH_VISITATION_REUMATOLOGI } from "./faelles";
import type { Region } from "./typer";

// KNÆ
//
// Sådan retter du:
// - "label" er teksten på knappen. "notat" er sætningen, der havner i notatet.
// - Rækkefølgen af felter her er rækkefølgen på skærmen.
// - "notat" nederst bestemmer rækkefølgen i selve notatet.
// - normal: true markerer et fund, N-genvejen må sætte; kun inspektions-/palpationsfund uden for flagbetingelser (se indhold.test.ts).
//
// Felter og fraser er overført fra den tidligere knæ-formular og er ikke
// gennemgået af dig endnu.
//
// Beslutningsstøtten nederst er UDKAST skrevet 2026-11-14 ud fra de anførte
// sider i Lægehåndbogen og Region Hovedstadens forløbsbeskrivelser, som alle
// er læst den dag. Teksten ligger tæt på kildens ordlyd. Kun du sætter
// status: "GODKENDT" (og godkendtDato).
//
// SST's nationale kliniske retningslinjer (knæartrose 2012, meniskpatologi
// 2016) kunne ikke åbnes 2026-11-14 (sst.dk afviste automatisk adgang). De er
// derfor ikke anført som kilde, selvom Lægehåndbogen og regionen henviser til dem.

export const knae: Region = {
  id: "knae",
  navn: "Knæ",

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
            { id: "hoejre", label: "Højre", notat: "Højresidige knæsmerter." },
            { id: "venstre", label: "Venstre", notat: "Venstresidige knæsmerter." },
            { id: "begge", label: "Begge", notat: "Bilaterale knæsmerter." }
          ]
        },
        {
          id: "debut",
          label: "Debut",
          type: "enkelt",
          valg: [
            { id: "akut", label: "Akut", notat: "Akut debut." },
            { id: "gradvis", label: "Gradvis", notat: "Gradvist indsættende." },
            { id: "recidiv", label: "Recidiv", notat: "Recidiverende gener." }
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
          // 2026-11-17 (lægens valg A): smertested, så diagnoser, LH Knæsmerter sorterer efter lokalisation
          // ("Forreste knæsmerter" / "Laterale, mediale og bagerste knæsmerter"), kan fremhæves.
          id: "smertested",
          label: "Smertested",
          type: "flere",
          valg: [
            { id: "fortil", label: "Fortil/patella", notat: "Smerter fortil i knæet." },
            { id: "medialt", label: "Medialt", notat: "Smerter medialt i knæet." },
            { id: "lateralt", label: "Lateralt", notat: "Smerter lateralt i knæet." },
            { id: "bagtil", label: "Knæhase", notat: "Smerter i knæhasen." }
          ]
        },
        {
          id: "traume",
          label: "Traume",
          type: "enkelt",
          valg: [
            { id: "nej", label: "Nej", notat: "Intet traume." },
            { id: "ja", label: "Ja", notat: "Forudgående traume." }
          ]
        },
        {
          id: "traumemekanisme",
          label: "Mekanisme",
          type: "enkelt",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "vrid", label: "Vrid", notat: "Traume ved vrid." },
            { id: "fald", label: "Fald", notat: "Traume ved fald." },
            { id: "slag", label: "Direkte slag", notat: "Direkte traume mod knæ." },
            { id: "andet", label: "Andet", notat: "Anden traumemekanisme." }
          ]
        },
        {
          id: "haevelse-straks",
          label: "Hævelse straks",
          type: "enkelt",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen umiddelbar hævelse efter traumet." },
            { id: "ja", label: "Ja", notat: "Hævelse opstod umiddelbart efter traumet." }
          ]
        },
        {
          id: "knaek",
          label: "Hørt/følt knæk",
          type: "enkelt",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen knæklyd eller -følelse ved traumet." },
            { id: "ja", label: "Ja", notat: "Hørt eller følt et knæk ved traumet." }
          ]
        },
        {
          // Aldersgrupper valgt, så både Ottawa (over 55 år) og Pittsburgh (under 12 eller
          // over 50 år) kan aflæses. Grænsen ved præcis 55 år er en navngiven konflikt.
          id: "alder",
          label: "Alder",
          type: "enkelt",
          kunTilFlag: true, // bruges til røde flag; alderen står i journalen (review/GODKEND.md D)
          // Vises altid (review/GODKEND.md C3): bruges også til flaget om børn.
          valg: [
            { id: "under12", label: "Under 12", notat: "Alder under 12 år." },
            // 2026-11-16: 12–50 delt i 12–17 og 18–50, så "under 18" kan skelnes (børneflaget).
            // Pittsburgh-grænserne (under 12, over 50) er uændrede.
            { id: "12til17", label: "12–17", notat: "Alder 12–17 år." },
            { id: "18til50", label: "18–50", notat: "Alder 18–50 år." },
            { id: "51til55", label: "51–55", notat: "Alder 51–55 år." },
            { id: "over55", label: "Over 55", notat: "Alder over 55 år." }
          ]
        },
        {
          id: "belastning",
          label: "Belastning",
          type: "enkelt",
          valg: [
            { id: "normal", label: "Normal", notat: "Kan belaste." },
            { id: "reduceret", label: "Reduceret", notat: "Reduceret belastningsevne." },
            { id: "ingen", label: "Kan ikke støtte", notat: "Kan ikke støtte på benet." }
          ]
        },
        {
          id: "laasning",
          label: "Låsning",
          type: "enkelt",
          valg: [
            { id: "nej", label: "Nej", notat: "Ingen låsning." },
            { id: "ja", label: "Ja", notat: "Oplever aflåsning." }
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
          id: "haevelse",
          label: "Hævelse",
          type: "enkelt",
          valg: [
            { id: "ingen", label: "Ingen", notat: "Ingen hævelse." },
            { id: "let", label: "Let", notat: "Let hævelse." },
            { id: "moderat", label: "Moderat", notat: "Moderat hævelse." },
            { id: "udtalt", label: "Udtalt", notat: "Udtalt hævelse." }
          ]
        },
        {
          id: "roedme",
          label: "Rødme",
          type: "enkelt",
          valg: [
            { id: "ingen", label: "Ingen", notat: "Ingen rødme." },
            { id: "ja", label: "Ja", notat: "Rødme." }
          ]
        },
        {
          id: "varme",
          label: "Varme",
          type: "enkelt",
          valg: [
            { id: "ingen", label: "Ingen", notat: "Ingen varmeøgning." },
            { id: "ja", label: "Ja", notat: "Varmeøgning." }
          ]
        },
        {
          id: "ledlinje",
          label: "Ledlinjeømhed",
          type: "enkelt",
          valg: [
            { id: "ingen", label: "Ingen", notat: "Ingen ledlinjeømhed.", normal: true },
            { id: "medial", label: "Medial", notat: "Medial ledlinjeømhed." },
            { id: "lateral", label: "Lateral", notat: "Lateral ledlinjeømhed." }
          ]
        },
        // Menisktests (2026-11-24, til rangering efter likelihood ratio).
        {
          id: "mcmurray",
          label: "McMurray",
          hjaelp: "Rygleje, knæet maksimalt flekteret. Palpér ledspalten og ekstendér passivt med roteret fod. Medial menisk: udadrotation + abduktion; lateral: indadrotation + adduktion. Positiv: smerte, afværgen eller klik (Lægehåndbogen 2026: Menisktest)",
          type: "enkelt",
          valg: [
            { id: "neg", label: "Negativ", notat: "McMurrays test negativ." },
            { id: "pos", label: "Positiv", notat: "McMurrays test positiv." }
          ]
        },
        {
          id: "thessaly",
          label: "Thessaly",
          hjaelp: "Patienten står på ét ben med knæet i 20° fleksion, støttet i hænderne, og roterer indad og udad 3 gange. Smerte tyder på menisklæsion (Lægehåndbogen 2026: Menisktest)",
          type: "enkelt",
          valg: [
            { id: "neg", label: "Negativ", notat: "Thessalys test negativ." },
            { id: "pos", label: "Positiv", notat: "Thessalys test positiv." }
          ]
        },
        {
          id: "bevaegelighed",
          label: "Bevægelighed",
          type: "enkelt",
          valg: [
            { id: "fuld", label: "Fuld", notat: "Fuld bevægelighed." },
            { id: "let", label: "Let nedsat", notat: "Let nedsat bevægelighed." },
            { id: "svaert", label: "Svært nedsat", notat: "Svært nedsat bevægelighed." }
          ]
        },
        {
          id: "stabilitet",
          label: "Stabilitet",
          type: "enkelt",
          valg: [
            { id: "stabil", label: "Stabil ved ligamenttest", notat: "Stabilt ved klinisk ligamenttest." },
            { id: "instabil", label: "Instabilitet", notat: "Klinisk mistanke om instabilitet." }
          ]
        },
        // Ligamenttests (2026-11-24, til rangering efter likelihood ratio). Vises ved traume som de øvrige traumefelter.
        {
          id: "lachman",
          label: "Lachman",
          hjaelp: "Knæet i 20° fleksion. Én hånd om låret lige over knæet, den anden om proksimale tibia; træk underbenet frem. Positiv: større forskydning end i det raske knæ; vurdér fast stop (Lægehåndbogen 2026: Test for korsbåndskade i knæet)",
          type: "enkelt",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "neg", label: "Negativ", notat: "Lachmans test negativ." },
            { id: "pos", label: "Positiv", notat: "Lachmans test positiv." }
          ]
        },
        {
          id: "skuffe",
          label: "Forreste skuffe",
          type: "enkelt",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "neg", label: "Negativ", notat: "Forreste skuffetest negativ." },
            { id: "pos", label: "Positiv", notat: "Forreste skuffetest positiv." }
          ]
        },
        {
          id: "pivotshift",
          label: "Pivot shift",
          type: "enkelt",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "neg", label: "Negativ", notat: "Pivot shift negativ." },
            { id: "pos", label: "Positiv", notat: "Pivot shift positiv." }
          ]
        },
        {
          id: "valgus30",
          label: "Valgusstress 30°",
          type: "flere",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "neg", label: "Negativ", notat: "Valgusstress i 30 graders fleksion uden smerte og løshed." },
            { id: "smerte", label: "Smerte", notat: "Smerte ved valgusstress i 30 graders fleksion." },
            { id: "loeshed", label: "Løshed", notat: "Løshed ved valgusstress i 30 graders fleksion." }
          ]
        },
        {
          id: "patellaoemhed",
          label: "Ømhed patella",
          type: "enkelt",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "nej", label: "Ingen", notat: "Ingen direkte ømhed på patella." },
            { id: "ja", label: "Øm", notat: "Direkte ømhed på patella." }
          ]
        },
        {
          id: "fibulaoemhed",
          label: "Ømhed caput fibulae",
          type: "enkelt",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "nej", label: "Ingen", notat: "Ingen ømhed på caput fibulae." },
            { id: "ja", label: "Øm", notat: "Ømhed på caput fibulae." }
          ]
        },
        {
          id: "fleksion90",
          label: "Fleksion til 90°",
          type: "enkelt",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "ja", label: "Kan", notat: "Kan flektere knæet til 90 grader." },
            { id: "nej", label: "Kan ikke", notat: "Kan ikke flektere knæet til 90 grader." }
          ]
        },
        {
          id: "skridt",
          label: "4 skridt nu",
          type: "enkelt",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "ja", label: "Går", notat: "Går fire vægtbærende skridt ved undersøgelsen." },
            { id: "nej", label: "Kan ikke", notat: "Kan ikke gå fire vægtbærende skridt ved undersøgelsen." }
          ]
        },
        {
          id: "benloeft",
          label: "Strakt benløft",
          type: "enkelt",
          visHvis: [{ felt: "traume", er: "ja" }],
          valg: [
            { id: "ja", label: "Kan", notat: "Kan løfte strakt ben mod tyngdekraften." },
            { id: "nej", label: "Kan ikke", notat: "Kan ikke løfte strakt ben mod tyngdekraften." }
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
      felter: [
        "side",
        "debut",
        "varighed",
        "smertested",
        "traume",
        "traumemekanisme",
        "haevelse-straks",
        "knaek",
        "belastning",
        "laasning",
        "feber",
        "anamnese-tekst"
      ]
    },
    {
      overskrift: "O",
      felter: [
        "haevelse",
        "roedme",
        "varme",
        "ledlinje",
        "mcmurray",
        "thessaly",
        "bevaegelighed",
        "stabilitet",
        "lachman",
        "skuffe",
        "pivotshift",
        "valgus30",
        "patellaoemhed",
        "fibulaoemhed",
        "fleksion90",
        "skridt",
        "benloeft",
        "objektivt-tekst"
      ]
    }
  ],

  kilder: [
    // Kilder til likelihood ratios (rangering). Alle ikke-danske; Lægehåndbogen og NKR angiver ingen LR-tal
    // (LH Meniskskade, opd. 14.08.2026, læst 2026-11-24: "Deres diagnostiske kvaliteter er ikke optimale").
    {
      id: "huang-2022-acl",
      udgiver: "Medicine (Baltimore)",
      dansk: false,
      titel: "Huang Z m.fl. Value of clinical tests in diagnosing anterior cruciate ligament injuries: systematic review and meta-analysis (fuldtekst læst)",
      aar: 2022,
      url: "https://doi.org/10.1097/MD.0000000000029263",
      sidstTjekket: "2026-11-24"
    },
    {
      id: "decary-2018-acl",
      udgiver: "PLoS One",
      dansk: false,
      titel: "Décary S m.fl. Clinical diagnosis of partial or complete ACL tears using patients' history elements and physical examination tests (fuldtekst læst)",
      aar: 2018,
      url: "https://doi.org/10.1371/journal.pone.0198797",
      sidstTjekket: "2026-11-24"
    },
    {
      id: "wagemakers-2010-acl",
      udgiver: "Arch Phys Med Rehabil",
      dansk: false,
      titel: "Wagemakers HP m.fl. Diagnostic accuracy of history taking and physical examination for assessing ACL lesions of the knee in primary care (kun resumé læst)",
      aar: 2010,
      url: "https://doi.org/10.1016/j.apmr.2010.06.012",
      sidstTjekket: "2026-11-24"
    },
    {
      id: "wagemakers-2008-mcl",
      udgiver: "Am J Med",
      dansk: false,
      titel: "Wagemakers HP m.fl. Assessing medial collateral ligament knee lesions in general practice (kun resumé læst)",
      aar: 2008,
      url: "https://doi.org/10.1016/j.amjmed.2008.05.041",
      sidstTjekket: "2026-11-24"
    },
    {
      id: "smith-2015-menisk",
      udgiver: "Evid Based Med (BMJ)",
      dansk: false,
      titel: "Smith BE m.fl. Special tests for assessing meniscal tears within the knee: a systematic review and meta-analysis (kun resumé læst)",
      aar: 2015,
      url: "https://doi.org/10.1136/ebmed-2014-110160",
      sidstTjekket: "2026-11-24"
    },
    {
      id: "blyth-2015-menisk",
      udgiver: "Health Technol Assess (NIHR)",
      dansk: false,
      titel: "Blyth M m.fl. Diagnostic accuracy of the Thessaly test, standardised clinical history and other clinical examination tests for meniscal tears (kun resumé læst)",
      aar: 2015,
      url: "https://doi.org/10.3310/hta19620",
      sidstTjekket: "2026-11-24"
    },
    {
      id: "decary-2018-menisk",
      udgiver: "PM&R",
      dansk: false,
      titel: "Décary S m.fl. Diagnostic validity of combining history elements and physical examination tests for traumatic and degenerative symptomatic meniscal tears (kun resumé læst)",
      aar: 2018,
      url: "https://doi.org/10.1016/j.pmrj.2017.10.009",
      sidstTjekket: "2026-11-24"
    },
    {
      id: "lh-knaesmerter",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Knæsmerter (symptomer og tegn)",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/fysmed-og-rehab/symptomer-og-tegn/knaesmerter/",
      sidstTjekket: "2026-11-24"
    },
    {
      id: "lh-artrit-bakteriel",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Artrit, bakteriel",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/oevrige-sygdomme/artrit-bakteriel/",
      sidstTjekket: "2026-11-14"
    },
    {
      id: "lh-meniskskade",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Meniskskade i knæet",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/knae/meniskskade-i-knaeet/",
      sidstTjekket: "2026-12-11"
    },
    {
      id: "lh-korsbaand-forreste",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Korsbåndskade, forreste",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/knae/korsbaandskade-forreste/",
      sidstTjekket: "2026-12-11"
    },
    {
      id: "lh-mcl",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Kollateralligamentskade, medial",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/knae/kollateralligamentskade-medial/",
      sidstTjekket: "2026-11-14"
    },
    {
      id: "lh-artrose-knae",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Artrose, knæ",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/knae/artrose-knae/",
      sidstTjekket: "2026-11-24"
    },
    {
      id: "lh-patellofemoralt",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Patellofemoralt syndrom",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/fysmed-og-rehab/tilstande-og-sygdomme/knae/patellofemoralt-syndrom/",
      sidstTjekket: "2026-11-14"
    },
    {
      id: "lh-patellaluksation",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Patellaluksation",
      aar: 2025,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/knae/patellaluksation/",
      sidstTjekket: "2026-11-14"
    },
    {
      id: "lh-bursit",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Bursit, præpatellar",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/ortopaedi/tilstande-og-sygdomme/knae/bursit-praepatellar/",
      sidstTjekket: "2026-11-14"
    },
    {
      id: "lh-patellar-tendinopati",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Patellar tendinopati",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/fysmed-og-rehab/tilstande-og-sygdomme/knae/patellar-tendinopati/",
      sidstTjekket: "2026-11-14"
    },
    {
      id: "rh-traumatisk",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Forløbsbeskrivelse: Idrætsrelaterede traumatiske knæskader hos voksne",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/hovedstaden/almen-praksis/patientbehandling/patientforloeb/forloebsbeskrivelser-icpc/l-muskel-skelet-system/idraetsrel-traumatiske-knaeskader-voksne/",
      sidstTjekket: "2026-11-14"
    },
    {
      id: "rh-non-traumatisk",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Forløbsbeskrivelse: Idrætsrelaterede non-traumatiske knæskader hos voksne",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/hovedstaden/almen-praksis/patientbehandling/patientforloeb/forloebsbeskrivelser-icpc/l-muskel-skelet-system/idraetsrel-non-traumatiske-knaelidelser-voksne/",
      sidstTjekket: "2026-11-14"
    },
    {
      id: "rh-knaeartrose",
      udgiver: "Region Hovedstaden",
      dansk: true,
      titel: "Forløbsbeskrivelse: Knæartrose",
      aar: 2024,
      url: "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/hovedstaden/almen-praksis/patientbehandling/patientforloeb/forloebsbeskrivelser-icpc/l-muskel-skelet-system/knaeartrose/",
      sidstTjekket: "2026-11-14"
    },
    RH_MONOARTRIT,
    RH_VISITATION_REUMATOLOGI,
    {
      id: "lh-baker",
      udgiver: "Lægehåndbogen",
      dansk: true,
      titel: "Bakers cyste",
      aar: 2026,
      url: "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/fysmed-og-rehab/tilstande-og-sygdomme/knae/bakers-cyste/",
      sidstTjekket: "2026-11-14"
    }
  ],

  roedeFlag: [
    {
      id: "flag-bakteriel-artrit",
      tekst:
        "Bakteriel artrit: akut monoartrit med hævelse, varme, rødme, smerte og bevægeindskrænkning. Feber og kulderystelser er almindelige, men ikke nødvendigvis til stede. Risikofaktorer: høj alder, hudinfektion, leddestruktion (fx reumatoid artrit), ledalloplastik, nylig ledkirurgi eller ledinjektion, immunsuppression, diabetes, alkoholmisbrug.",
      handling: "Indlægges akut ved mistanke (Region Hovedstaden: i ortopædkirurgisk regi via CVI).",
      fremhaevHvis: [
        [{ felt: "varme", er: "ja" }],
        [{ felt: "roedme", er: "ja" }],
        [{ felt: "feber", er: "ja" }]
      ],
      kilder: ["lh-artrit-bakteriel", "rh-monoartrit"],
      status: "GODKENDT",
      godkendtDato: "2026-11-15"
    },
    {
      id: "flag-fraktur",
      tekst:
        "Akut knæskade: udeluk fraktur, før stabiliteten testes. Lægehåndbogen (knee rules): røntgen ved direkte ømhed på patella, ømhed på caput fibulae, kan ikke gå 4 skridt, alder over 55 år, kan ikke flektere over 90 grader. Region Hovedstaden (Pittsburgh): akut røntgen ved alder under 12 eller over 50 år, eller kan ikke gå 4 vægtbelastede skridt.",
      handling:
        "Lægehåndbogen: røntgen ved ét af knee rules-kriterierne. Region Hovedstaden: akut røntgen ved ét af Pittsburgh-kriterierne. Akut henvisning ved mistanke om brud (Region Hovedstaden: CVI).",
      // Fremhæves, hvis blot ét kriterie fra Ottawa (Lægehåndbogen) ELLER Pittsburgh
      // (Region Hovedstaden) er registreret. Det afgør ikke konflikten mellem reglerne.
      fremhaevHvis: [
        [
          { felt: "traume", er: "ja" },
          { felt: "belastning", er: "ingen" }
        ],
        [{ felt: "skridt", er: "nej" }],
        [{ felt: "patellaoemhed", er: "ja" }],
        [{ felt: "fibulaoemhed", er: "ja" }],
        [{ felt: "fleksion90", er: "nej" }],
        [
          { felt: "traume", er: "ja" },
          { felt: "alder", er: "under12" }
        ],
        [
          { felt: "traume", er: "ja" },
          { felt: "alder", er: "51til55" }
        ],
        [
          { felt: "traume", er: "ja" },
          { felt: "alder", er: "over55" }
        ]
      ],
      kilder: ["lh-knaesmerter", "rh-traumatisk"],
      // 2026-11-16: handlingen omformuleret efter kilderne (review/GODKEND.md A2) og godkendt af lægen samme dag.
      status: "GODKENDT",
      godkendtDato: "2026-11-16",
      konflikt: {
        beskrivelse:
          "Lægehåndbogen bruger \"Knee-rules\" (at kriterierne svarer til Ottawa Knee Rule, er Claudes identifikation); Region Hovedstadens forløbsbeskrivelse for traumatiske knæskader bruger Pittsburgh Knee Rules. Begge er danske kilder, og begge regler vises. Ingen af kilderne kombinerer reglerne. Fremhævningen sker, hvis ét kriterie fra én af reglerne er registreret. Originalstudierne bag reglerne er ikke læst.",
        kilder: ["lh-knaesmerter", "rh-traumatisk"]
      }
    },
    {
      id: "flag-aflaast-knae",
      tekst:
        "Aflåst knæ: vridtraume med efterfølgende udtalt nedsat bevægelighed, typisk låst mellem ca. 30 og 70 graders fleksion (indeklemt menisklæsion).",
      handling: "Region Hovedstaden: subakut henvisning til CVI snarest muligt (< 1 uge) ved aflåst knæ med strækkemangel og mistanke om indeklemt ledpatologi, fx menisk. Lægehåndbogen angiver akut vurdering – se konflikt.",
      fremhaevHvis: [
        [
          { felt: "laasning", er: "ja" },
          { felt: "bevaegelighed", er: "svaert" }
        ]
      ],
      kilder: ["lh-meniskskade", "lh-knaesmerter", "rh-traumatisk"],
      // 2026-11-16: handlingen følger Region Hovedstaden efter lægens afgørelse. Godkendt af lægen enkeltvis 2026-11-16.
      status: "GODKENDT",
      godkendtDato: "2026-11-16",
      konflikt: {
        beskrivelse:
          "Lægehåndbogens side om meniskskade skriver \"henvises til akut ortopædkirurgisk vurdering\" ved aflåst knæ. Lægehåndbogens side om knæsmerter skriver \"subakut henvisning ... ved aflåsning\". Region Hovedstaden angiver \"subakut henvisning til CVI snarest muligt < 1 uge\" ved aflåst knæ med strækkemangel.",
        kilder: ["lh-meniskskade", "lh-knaesmerter", "rh-traumatisk"]
      }
    },
    {
      id: "flag-akut-ligamentskade",
      tekst:
        "Akut ligamentskade eller stor ledansamling: vridtraume, hvor knæet knækker sammen, evt. med \"pop\" og hæmartron i løbet af få timer (forreste korsbånd), valgustraume med akut løshed (mediale kollaterale ligament), eller akut stor ledansamling efter traume.",
      handling: "Henvises akut (Lægehåndbogen: skadestue; Region Hovedstaden: CVI).",
      fremhaevHvis: [
        [
          { felt: "traume", er: "ja" },
          { felt: "haevelse-straks", er: "ja" }
        ],
        [
          { felt: "traume", er: "ja" },
          { felt: "knaek", er: "ja" }
        ],
        [
          { felt: "traume", er: "ja" },
          { felt: "haevelse", er: "udtalt" }
        ],
        [
          { felt: "traume", er: "ja" },
          { felt: "stabilitet", er: "instabil" }
        ]
      ],
      kilder: ["lh-korsbaand-forreste", "lh-mcl", "rh-traumatisk"],
      status: "GODKENDT",
      godkendtDato: "2026-11-15"
    },
    {
      id: "flag-straekkeapparat",
      tekst:
        "Strækkeapparat: efter traume kan benet ikke løftes mod tyngdekraften (strakt benløft) – mistanke om ruptur af strækkeapparatet.",
      handling: "Akut henvisning til CVI.",
      fremhaevHvis: [[{ felt: "benloeft", er: "nej" }]],
      kilder: ["rh-traumatisk"],
      status: "GODKENDT",
      godkendtDato: "2026-11-15"
    },
    {
      id: "flag-patellaluksation",
      tekst:
        "Akut patellaluksation: knæet \"gik af led\", ofte efter rotation på let flekteret knæ. Patella er som regel reponeret, når patienten ses; da ømhed medialt for patella og oftest hæmartron.",
      handling: "Henvises akut mhp. røntgen og bandagering (Lægehåndbogen: skadestue; Region Hovedstaden: CVI ved førstegangsluksation).",
      kilder: ["lh-patellaluksation", "rh-traumatisk"],
      status: "GODKENDT",
      godkendtDato: "2026-11-15"
    },
    {
      id: "flag-stor-akut-skade",
      tekst: "Store og akutte knæskader: neurologisk og vaskulær status skal indgå i vurderingen.",
      handling: "Undersøg og notér neurologisk og vaskulær status. Ved den akutte vurdering kan smerter og hævelse vanskeliggøre undersøgelsen; revurdering efter ca. 2 uger.",
      kilder: ["lh-meniskskade"],
      status: "GODKENDT",
      godkendtDato: "2026-11-15"
    },
    {
      id: "flag-septisk-bursit",
      tekst:
        "Bursit med stærke smerter, varme, rødme, kraftig hævelse og feber indikerer septisk bursit. Den vigtigste differentialdiagnose til knæbursit er ansamling og infektion i selve knæleddet.",
      handling:
        "Henvises ved mistanke om septisk bursit. Akut henvisning ved tegn på involvering af hele knæleddet.",
      fremhaevHvis: [[{ felt: "feber", er: "ja" }]],
      kilder: ["lh-bursit", "lh-knaesmerter"],
      status: "GODKENDT",
      godkendtDato: "2026-11-15"
    },
    {
      id: "flag-laeg-haevelse",
      tekst:
        "Akut indsættende hævelse og evt. rødme i øvre læg kan være en bristet Bakers cyste. Er cysten ikke tidligere erkendt, omfatter differentialdiagnoserne DVT og infektion.",
      handling: "Ultralyd kan i tvivlstilfælde stille diagnosen og afkræfte differentialdiagnoser.",
      kilder: ["lh-baker"],
      status: "GODKENDT",
      godkendtDato: "2026-11-15"
    },
    {
      id: "flag-boern",
      tekst:
        "Barn med knæsmerter – diagnostiske faldgruber: hoftelidelse (projicerede smerter), osteosarkom og Ewings sarkom, artralgi pga. leukæmi.",
      handling:
        "Røntgen af hofter bør også rekvireres ved knæsmerter hos børn. MR-scanning ved længerevarende knæsmerter på mistanke om osteochondritis dissecans.",
      // 2026-11-16 (lægens rettelse): under 12 år eller 12–17 år. Godkendt af lægen enkeltvis 2026-11-16.
      fremhaevHvis: [[{ felt: "alder", er: "under12" }], [{ felt: "alder", er: "12til17" }]],
      kilder: ["lh-knaesmerter"],
      status: "GODKENDT",
      godkendtDato: "2026-11-16"
    }
  ],

  differentialdiagnoser: [
    {
      id: "diff-artrose",
      navn: "Gonartrose",
      kendetegn: [
        "Belastningsrelaterede smerter, igangsætningssmerter",
        "Stivhed efter hvile; morgenstivhed sjældent over ½ time",
        "Krepitation, bevægeindskrænkning, knoglefortykkelse, ømme ledspalter",
        "Hvile- og natlige smerter ved udtalt artrose",
        "Klinisk diagnose; kan stilles uden røntgen"
      ],
      notat: "Foreneligt med gonartrose.",
      // Forenelig med (læst 2026-11-17):
      // LH Knæsmerter (opd. 12.08.2026), "Sygehistorie": intet traume → "tænk … Artrose"; "Knæsmerter hos ældre kan ofte være på degenerativ/artrose baggrund"; "Mediale ledlinje: … Medial artrose".
      // LH Artrose, knæ (opd. 31.01.2025), Resumé: "objektive fund med hævelse, nedsat bevægelighed og ledlinje ømhed".
      // Aldersgrænsen "ældre" er ikke angivet i kilden; kun "Over 55" er brugt (51–55 er udeladt).
      foreneligHvis: [
        [{ felt: "traume", er: "nej" }, { felt: "alder", er: "over55" }],
        [{ felt: "ledlinje", er: "medial" }],
        [{ felt: "ledlinje", er: "lateral" }]
      ],
      kilder: ["lh-artrose-knae", "lh-knaesmerter"],
      status: "UDKAST"
    },
    {
      id: "diff-menisk",
      navn: "Meniskskade / meniskdegeneration",
      kendetegn: [
        "Ledlinjerelaterede smerter, ofte efter vridtraume; hos 30–50-årige også ved mindre traume",
        "Klik, aflåsninger, knæsvigt",
        "Ledlinjeømhed (hyppigt, men uspecifikt) sammen med rotationssmerter",
        "Hydartron ofte først efter 12–24 timer; recidiverende",
        "Ingen enkelt test stiller diagnosen"
      ],
      notat: "Foreneligt med meniskrelaterede gener.",
      // Forenelig med (læst 2026-11-17):
      // LH Meniskskade i knæet (opd. 14.08.2026), Resumé: "ledlinjerelaterede smerter … mekaniske symptomer som klik og aflåsninger. Objektivt: Ledlinjeømhed".
      // LH Knæsmerter (opd. 12.08.2026): "Mediale ledlinje: Skade af mediale menisk"; "Laterale ledlinje: Lateral meniskskade"; "Låser knæet sig? … Meniskskader".
      foreneligHvis: [
        [{ felt: "ledlinje", er: "medial" }],
        [{ felt: "ledlinje", er: "lateral" }],
        [{ felt: "laasning", er: "ja" }]
      ],
      kilder: ["lh-meniskskade", "lh-knaesmerter"],
      // Likelihood ratio (læst 2026-11-24, kun resumé): klyngen vridtraume + mediale smerter + medial ledlinjeømhed.
      fund: [
        {
          hvis: [
            { felt: "traumemekanisme", er: "vrid" },
            { felt: "smertested", er: "medialt" },
            { felt: "ledlinje", er: "medial" }
          ],
          lr: 8.9,
          kilder: ["decary-2018-menisk"],
          klynge: "menisk",
          population: "ortopædklinikker og almen praksis, Canada: 279 med knælidelse; traumatisk menisklæsion mod andre knælidelser; undersøgt af fysioterapeut"
        },
        // Enkelttests (lægens beslutning 2026-11-24: LR må beregnes fra kildens sens./spec. og mærkes).
        // Smith 2015: McMurray sens. 0,61 / spec. 0,84; ledlinjeømhed 0,83 / 0,83; Thessaly 20° 0,75 / 0,87.
        // Blyth 2015 (almen praksis-klinikere): Thessaly sens. 0,66 / spec. 0,39. Se konflikt.
        // Alle menisk-fund er i samme klynge: testene måler det samme, så kun det stærkeste tæller.
        { hvis: [{ felt: "ledlinje", er: "medial" }], lr: 4.9, kilder: ["smith-2015-menisk"], klynge: "menisk", population: "metaanalyse, 9 studier (n=1234), voksne, overvejende dårlig metodisk kvalitet; setting ikke angivet i resuméet. LR beregnet af Claude fra kildens sens./spec." },
        { hvis: [{ felt: "ledlinje", er: "lateral" }], lr: 4.9, kilder: ["smith-2015-menisk"], klynge: "menisk", population: "metaanalyse, 9 studier (n=1234), voksne, overvejende dårlig metodisk kvalitet; setting ikke angivet i resuméet. LR beregnet af Claude fra kildens sens./spec." },
        { hvis: [{ felt: "ledlinje", er: "ingen" }], lr: 0.2, kilder: ["smith-2015-menisk"], klynge: "menisk", population: "metaanalyse, 9 studier (n=1234), voksne, overvejende dårlig metodisk kvalitet; setting ikke angivet i resuméet. LR beregnet af Claude fra kildens sens./spec." },
        { hvis: [{ felt: "mcmurray", er: "pos" }], lr: 3.8, kilder: ["smith-2015-menisk"], klynge: "menisk", population: "metaanalyse, 9 studier (n=1234), voksne, overvejende dårlig metodisk kvalitet; setting ikke angivet i resuméet. LR beregnet af Claude fra kildens sens./spec." },
        { hvis: [{ felt: "mcmurray", er: "neg" }], lr: 0.46, kilder: ["smith-2015-menisk"], klynge: "menisk", population: "metaanalyse, 9 studier (n=1234), voksne, overvejende dårlig metodisk kvalitet; setting ikke angivet i resuméet. LR beregnet af Claude fra kildens sens./spec." },
        { hvis: [{ felt: "thessaly", er: "pos" }], lr: 1.1, kilder: ["blyth-2015-menisk"], klynge: "menisk", population: "sekundærsektor (Glasgow), designet til at efterligne almen praksis; testet af almen praksis-kliniker. LR beregnet af Claude fra kildens sens./spec." },
        { hvis: [{ felt: "thessaly", er: "neg" }], lr: 0.87, kilder: ["blyth-2015-menisk"], klynge: "menisk", population: "sekundærsektor (Glasgow), designet til at efterligne almen praksis; testet af almen praksis-kliniker. LR beregnet af Claude fra kildens sens./spec." }
      ],
      konflikt: {
        beskrivelse:
          "Thessaly: Smith 2015 (metaanalyse) angiver sens. 0,75 / spec. 0,87 (beregnet LR+ 5,8 / LR− 0,29); Blyth 2015 (almen praksis-klinikere) sens. 0,66 / spec. 0,39 (beregnet LR+ 1,1 / LR− 0,87) og konkluderer, at ingen af testene er gode nok til rutinebrug. Rangeringen bruger Blyth, fordi populationen ligger tættest på almen praksis. Lægehåndbogen (Meniskskade, opd. 14.08.2026, efter NKR menisk) anbefaler Thessaly som supplement og fraråder McMurray eller Apley som eneste test; den angiver ingen tal.",
        kilder: ["smith-2015-menisk", "blyth-2015-menisk", "lh-meniskskade"]
      },
      status: "UDKAST"
    },
    {
      id: "diff-acl",
      navn: "Forreste korsbåndsskade",
      kendetegn: [
        "Vridtraume, hvor knæet knækker sammen; evt. \"pop\"",
        "Hæmartron i løbet af få timer",
        "Ekstensionsdefekt på 10–15 grader ses ofte tidligt",
        "Positiv Lachmans test; stabilitetstest må ofte gentages efter 10–14 døgn",
        "Kronisk skade: knæet \"giver efter\""
      ],
      notat: "Foreneligt med skade på forreste korsbånd.",
      // Forenelig med (læst 2026-11-17):
      // LH Knæsmerter (opd. 12.08.2026): "Følte eller hørte du et smæld? Forekommer ofte ved forreste korsbåndskade"; "Ved forreste korsbåndskade sker det [hævelsen] indenfor få timer"; ligamentskader: "Instabilitet kan ofte påvises".
      // LH Korsbåndskade, forreste (opd. 14.08.2026): "der fornemmes et \"pop\" fra knæet"; "Moderat hæmartron udviklet i løbet af få timer".
      foreneligHvis: [
        [{ felt: "knaek", er: "ja" }],
        [{ felt: "haevelse-straks", er: "ja" }],
        [{ felt: "traume", er: "ja" }, { felt: "stabilitet", er: "instabil" }]
      ],
      kilder: ["lh-korsbaand-forreste", "lh-knaesmerter"],
      // Likelihood ratios (læst 2026-11-24). Tests i klyngen "acl-test" måler det samme: kun den stærkeste tæller.
      fund: [
        {
          hvis: [{ felt: "knaek", er: "ja" }],
          lr: 2.3,
          kilder: ["wagemakers-2010-acl"],
          klynge: "acl-anamnese",
          population: "almen praksis, Holland: 134 voksne med knætraume inden for 5 uger (\"popping sensation\")"
        },
        { hvis: [{ felt: "lachman", er: "pos" }], lr: 5.65, kilder: ["huang-2022-acl"], klynge: "acl-test", population: "sekundærsektor: overvejende hospitals- og ortopædpatienter (metaanalyse, 18 studier)" },
        { hvis: [{ felt: "lachman", er: "neg" }], lr: 0.28, kilder: ["huang-2022-acl"], klynge: "acl-test", population: "sekundærsektor: overvejende hospitals- og ortopædpatienter (metaanalyse, 18 studier)" },
        { hvis: [{ felt: "skuffe", er: "pos" }], lr: 3.57, kilder: ["huang-2022-acl"], klynge: "acl-test", population: "sekundærsektor: overvejende hospitals- og ortopædpatienter (metaanalyse, 18 studier)" },
        { hvis: [{ felt: "skuffe", er: "neg" }], lr: 0.44, kilder: ["huang-2022-acl"], klynge: "acl-test", population: "sekundærsektor: overvejende hospitals- og ortopædpatienter (metaanalyse, 18 studier)" },
        { hvis: [{ felt: "pivotshift", er: "pos" }], lr: 13.99, kilder: ["huang-2022-acl"], klynge: "acl-test", population: "sekundærsektor: overvejende hospitals- og ortopædpatienter (metaanalyse, 18 studier)" },
        { hvis: [{ felt: "pivotshift", er: "neg" }], lr: 0.44, kilder: ["huang-2022-acl"], klynge: "acl-test", population: "sekundærsektor: overvejende hospitals- og ortopædpatienter (metaanalyse, 18 studier)" }
      ],
      konflikt: {
        beskrivelse:
          "Kilderne er uenige om testenes styrke. Huang 2022 (metaanalyse): Lachman LR+ 5,65 / LR− 0,28, pivot shift LR+ 13,99 / LR− 0,44. Décary 2018 (ortopædklinikker og almen praksis, Canada; 95 % af korsbåndsskaderne fra ortopædklinik, de fleste > 3 mdr. efter traumet): Lachman LR+ 38,4 / LR− 0,19, pivot shift LR+ 37,5 / LR− 0,24, og \"popping\" LR+ 7,6 mod Wagemakers 2010 (almen praksis, akut traume) LR+ 2,3. Rangeringen bruger Huang for tests og Wagemakers for knæk; Décarys tal er ikke brugt, fordi sammenligningsgruppen også rummer knæ uden traume.",
        kilder: ["huang-2022-acl", "decary-2018-acl", "wagemakers-2010-acl"]
      },
      status: "UDKAST"
    },
    {
      id: "diff-mcl",
      navn: "Skade på mediale kollaterale ligament",
      kendetegn: [
        "Smerter og instabilitetsfølelse efter valgustraume",
        "Ømhed langs ligamentet; ofte ikke hæmartron",
        "Valgusløshed ved test på strakt og 20–30 grader flekteret knæ",
        "Løshed i strakt stilling tyder på kombineret skade (korsbånd, kapsel)"
      ],
      notat: "Foreneligt med skade på mediale kollaterale ligament.",
      // Forenelig med (læst 2026-11-17):
      // LH Kollateralligamentskade, medial (opd. 12.08.2026), Diagnostiske kriterier: "Relevant traume og objektiv sideinstabilitet på medialsiden af knæet". Feltet Stabilitet skelner ikke side.
      foreneligHvis: [
        [{ felt: "traume", er: "ja" }, { felt: "stabilitet", er: "instabil" }]
      ],
      kilder: ["lh-mcl"],
      // Likelihood ratios (læst 2026-11-24, kun resumé). "Trauma by external force to leg" er af Claude oversat til "Direkte slag".
      fund: [
        {
          hvis: [{ felt: "traumemekanisme", er: "slag" }],
          lr: 2.0,
          kilder: ["wagemakers-2008-mcl"],
          klynge: "mcl-anamnese",
          population: "almen praksis, Holland: 134 voksne med knætraume inden for 5 uger"
        },
        {
          hvis: [{ felt: "valgus30", er: "smerte" }],
          lr: 2.3,
          kilder: ["wagemakers-2008-mcl"],
          klynge: "mcl-test",
          population: "almen praksis, Holland: 134 voksne med knætraume inden for 5 uger"
        }
      ],
      status: "UDKAST"
    },
    {
      id: "diff-patellofemoralt",
      navn: "Patellofemoralt smertesyndrom",
      kendetegn: [
        "Gradvis udvikling; smerter bag, omkring eller under patella",
        "Værst ved trapper og bakker, hugsiddende og ved rejsning efter langvarig sidden",
        "Pseudolåsninger og følelse af knæsvigt",
        "Få eller ingen specifikke objektive fund; eksklusionsdiagnose"
      ],
      notat: "Foreneligt med patellofemoralt smertesyndrom.",
      // Forenelig med (læst 2026-11-17):
      // LH Knæsmerter (opd. 12.08.2026), "Forreste knæsmerter": "Patellofemoralt smertesyndrom … Forreste knæsmerter, stivhed, låsningstendens".
      // LH Patellofemoralt syndrom (opd. 17.08.2026): "Lokalisation I reglen bagved, rundt om eller under patella".
      foreneligHvis: [
        [{ felt: "smertested", er: "fortil" }]
      ],
      kilder: ["lh-patellofemoralt", "lh-knaesmerter"],
      status: "UDKAST"
    },
    {
      id: "diff-patellaluksation",
      navn: "Patellaluksation (akut eller recidiverende)",
      kendetegn: [
        "Opstår ofte efter rotation på let flekteret knæ; \"knæet gik af led\"",
        "Efter reponering: ømhed medialt for patella, oftest hæmartron, normal stabilitet",
        "Recidiverende: positiv apprehension-test"
      ],
      notat: "Foreneligt med patellaluksation.",
      kilder: ["lh-patellaluksation"],
      status: "UDKAST"
    },
    {
      id: "diff-tendinopati",
      navn: "Tendinopati / overbelastning",
      kendetegn: [
        "Patellatendinit: smerter og ømhed ved patellas nedre pol; hop- og springidræt",
        "Løberknæ (tractus iliotibialis): laterale knæsmerter efter kort tids løb, lokaliseret ømhed",
        "Anserinustendinit: smerter medialt, lokaliseret ømhed over sene og bursa",
        "Popliteustendinit: bageste knæsmerter, ømhed over popliteussenen"
      ],
      notat: "Foreneligt med overbelastningsbetinget tendinopati.",
      // Forenelig med (læst 2026-11-17):
      // LH Knæsmerter (opd. 12.08.2026): "Laterale ledlinje: … Langdistanceknæ, Popliteustendinit". Anserinustendinit (medialt) er ikke koblet: kilden nævner både traume og uvant belastning.
      // Smertested (læst 2026-11-17):
      // LH Knæsmerter (opd. 12.08.2026): patellatendinit under "Forreste knæsmerter" ("smerter lokaliseret til patellas nedre pol"); "Tractus iliotibialis friktionssyndrom … laterale knæsmerter"; "Popliteustendinit … bagerste knæsmerter"; ved intet traume "tænk … Tendinit".
      foreneligHvis: [
        [{ felt: "ledlinje", er: "lateral" }],
        [{ felt: "smertested", er: "fortil" }, { felt: "traume", er: "nej" }],
        [{ felt: "smertested", er: "lateralt" }, { felt: "traume", er: "nej" }],
        [{ felt: "smertested", er: "bagtil" }, { felt: "traume", er: "nej" }]
      ],
      kilder: ["lh-knaesmerter"],
      status: "UDKAST"
    },
    {
      id: "diff-bursit",
      navn: "Knæbursit (præpatellar / infrapatellar)",
      kendetegn: [
        "Ofte langvarigt knæliggende arbejde eller enkelttraume",
        "Hævelse, ømhed, varme og rødme foran eller neden for patella",
        "Nedsat fleksion ved akut bursit; generaliseret hydartron er sjældent",
        "Svært at skelne septisk fra aseptisk; aspiration og blodprøver kan hjælpe"
      ],
      notat: "Foreneligt med bursit.",
      // Forenelig med (læst 2026-11-17):
      // LH Knæsmerter (opd. 12.08.2026), Knæbursit: "Hævelse, ømhed, varme og rødme foran eller nedenfor patella". Lokalisationen kan ikke registreres; "Den vigtigste differentialdiagnose er ansamling og infektion i selve knæleddet".
      // Smertested (læst 2026-11-17): LH Knæsmerter: "Hævelse, ømhed, varme og rødme foran eller nedenfor patella".
      foreneligHvis: [
        [{ felt: "roedme", er: "ja" }, { felt: "varme", er: "ja" }],
        [{ felt: "smertested", er: "fortil" }, { felt: "roedme", er: "ja" }],
        [{ felt: "smertested", er: "fortil" }, { felt: "varme", er: "ja" }]
      ],
      kilder: ["lh-bursit", "lh-knaesmerter"],
      status: "UDKAST"
    },
    {
      id: "diff-baker",
      navn: "Bakers cyste",
      kendetegn: [
        "Stramning og evt. smerter i knæhasen; evt. smerter i læggen",
        "Blød, fluktuerende udfyldning i fossa poplitea; ses bedst med strakt knæ",
        "Associeret med inflammatoriske knælidelser, menisklæsioner og artrose"
      ],
      notat: "Foreneligt med Bakers cyste.",
      // Forenelig med (læst 2026-11-17):
      // LH Bakers cyste (opd. 17.08.2026): "Stramning og evt. smerter i knæhasen".
      // LH Knæsmerter (opd. 12.08.2026): "Ruptur af cysten kan give pludselige stærke smerter i knæhasen, som kan minde om DVT".
      foreneligHvis: [
        [{ felt: "smertested", er: "bagtil" }]
      ],
      kilder: ["lh-baker"],
      status: "UDKAST"
    },
    {
      id: "diff-bakteriel-artrit",
      navn: "Bakteriel artrit",
      kendetegn: [
        "Akut hævelse, varme, rødme, smerter og bevægeindskrænkning i ét led",
        "Feber og kulderystelser almindelige, men kan mangle",
        "Infektion et andet sted øger sandsynligheden",
        "Region Hovedstaden: mistanken svækkes ved normal CRP (<10 mg/l), faldende CRP uden antibiotika/glukokortikoid, tidligere lignende anfald (fx kendt urinsyregigt) eller lokalisation til små led"
      ],
      notat: "Bakteriel artrit mistænkes.",
      // Forenelig med (læst 2026-11-17):
      // Region Hovedstaden, Akut monoartritis (opd. 10.04.2025): "Mistanke bestyrkes klinisk ved varmt, rødt, betydeligt hævet led eller ved feber og medtaget almen tilstand". "Betydeligt hævet" er oversat til Moderat/Udtalt.
      // LH Artrit, bakteriel (opd. 29.01.2024): "akut hævelse, varme, rødme, smerter og bevægeindskrænkning i et led. Feber og/eller kulderystelser er almindelige".
      foreneligHvis: [
        [{ felt: "feber", er: "ja" }],
        [{ felt: "varme", er: "ja" }, { felt: "roedme", er: "ja" }, { felt: "haevelse", er: "moderat" }],
        [{ felt: "varme", er: "ja" }, { felt: "roedme", er: "ja" }, { felt: "haevelse", er: "udtalt" }]
      ],
      kilder: ["lh-artrit-bakteriel", "rh-monoartrit"],
      status: "UDKAST"
    },
    {
      id: "diff-artrit",
      navn: "Artrit (krystalartrit, reaktiv, reumatisk)",
      kendetegn: [
        "Smerter i andre led; reumatisk sygdom hos patienten eller i slægten",
        "Reaktiv artrit: forudgående uretrit, vaginit, halsinfektion og/eller konjunktivit",
        "Blodprøver: SR, CRP, leukocyt- og differentialtælling, reumaserologi",
        "Ledpunktur ved hydartron: bakterier, leukocytter, krystaller"
      ],
      notat: "Inflammatorisk ledlidelse overvejes.",
      kilder: ["lh-knaesmerter", "lh-artrit-bakteriel"],
      status: "UDKAST"
    },
    {
      id: "diff-henfoert",
      navn: "Henført smerte fra hofte eller ryg",
      kendetegn: [
        "Hofte: overført smerte til forreste mediale del af låret ned mod knæet",
        "Iskias: L4-affektion giver forreste, L5–S1-affektion bageste knæsmerter",
        "Hos børn kan knæsmerter være projicerede fra hoften"
      ],
      notat: "Henført smerte fra hofte eller ryg overvejes.",
      // Forenelig med (læst 2026-11-17):
      // LH Knæsmerter (opd. 12.08.2026): "Knæsmerter hos børn kan være projicerede smerter fra hoften". "Børn" = under 18 som i børneflaget (lægens valg).
      foreneligHvis: [
        [{ felt: "alder", er: "under12" }],
        [{ felt: "alder", er: "12til17" }]
      ],
      kilder: ["lh-knaesmerter"],
      status: "UDKAST"
    },
    {
      id: "diff-ocd",
      navn: "Osteochondritis dissecans",
      kendetegn: [
        "Som regel 12–20 år, ofte meget idrætsaktive",
        "Aflåsningstilfælde, knæsmerter, følelse af knæsvigt, hævelse",
        "Diagnosen stilles ved MR-scanning"
      ],
      notat: "Osteochondritis dissecans overvejes.",
      // Forenelig med (læst 2026-11-17):
      // LH Knæsmerter (opd. 12.08.2026), Osteochondritis dissecans: "Patienterne er som regel mellem 12 og 20 år"; "Patienten oplever aflåsningstilfælde". 18–20 år kan ikke skilles ud (feltet har 18–50) og er udeladt.
      foreneligHvis: [
        [{ felt: "alder", er: "12til17" }, { felt: "laasning", er: "ja" }]
      ],
      kilder: ["lh-knaesmerter"],
      status: "UDKAST"
    },
    {
      id: "diff-apofysit",
      navn: "Osgood-Schlatter / Sinding-Larsen",
      kendetegn: [
        "Osgood-Schlatter i 10–15-årsalderen, Sinding-Larsen nogle år tidligere",
        "Aktivitetsrelaterede smerter; palpationsømhed og ofte hævelse ved tuberositas tibiae eller apex patellae"
      ],
      notat: "Foreneligt med traktionsapofysit.",
      // Forenelig med (læst 2026-11-17):
      // LH Knæsmerter (opd. 12.08.2026), "Forreste knæsmerter": "Osgood-Schlatters sygdom optræder i 10-15 års alderen, Sinding-Larsens sygdom nogle år tidligere"; "Aktivitetsrelaterede smerter i de angivne områder" (tuberositas tibiae / apex patellae).
      // Aldersfelterne passer ikke præcist: 16–17 år kommer med i 12–17, og under 10 år i under 12.
      foreneligHvis: [
        [{ felt: "smertested", er: "fortil" }, { felt: "alder", er: "under12" }],
        [{ felt: "smertested", er: "fortil" }, { felt: "alder", er: "12til17" }]
      ],
      kilder: ["lh-knaesmerter"],
      status: "UDKAST"
    },
    // 2026-11-16: manglende indhold fra review (UDKAST til lægens godkendelse).
    {
      id: "diff-ikke-artikulaer",
      navn: "Ikke-artikulær hævelse (erysipelas, dyb venetrombose, senelidelse)",
      kendetegn: [
        "Region Hovedstaden: de vigtigste ikke-artikulære differentialdiagnoser til akut monoartrit er erysipelas, dyb venetrombose og senelidelser",
        "Akut hævelse og evt. rødme i øvre læg uden kendt Bakers cyste: overvej DVT og infektion"
      ],
      notat: "Ikke-artikulær årsag (erysipelas, dyb venetrombose, senelidelse) overvejes.",
      kilder: ["rh-monoartrit", "lh-baker"],
      status: "UDKAST"
    }
  ],

  behandling: [
    {
      id: "beh-aflastning",
      tekst: "Aflastning fra uhensigtsmæssige arbejds- og sportsbelastninger. Instruktion i quadricepsøvelser.",
      notat: "Rådgivet om aflastning og instrueret i quadricepsøvelser.",
      kilder: ["lh-knaesmerter"],
      status: "UDKAST"
    },
    {
      id: "beh-analgetika",
      tekst: "Smertestillende: paracetamol er oftest førstevalg, evt. NSAID.",
      notat: "Paracetamol, evt. NSAID, efter behov.",
      kilder: ["lh-knaesmerter"],
      status: "UDKAST"
    },
    {
      id: "beh-akut-traume",
      tekst:
        "Akut knæskade: hvile, afkøling, kompression og elevation (RICE). NSAID kan give smertelindring i akutfasen. Kontrol efter 1–2 uger mhp. ny vurdering af ligamenter og menisker.",
      gaelderFor: ["diff-acl", "diff-mcl", "diff-menisk", "diff-patellaluksation"],
      notat: "RICE og evt. NSAID. Kontrol om 1–2 uger mhp. fornyet vurdering af ligamenter og menisker.",
      kilder: ["lh-knaesmerter", "lh-korsbaand-forreste", "lh-mcl", "lh-meniskskade"],
      status: "UDKAST"
    },
    {
      id: "beh-lettere-skade",
      tekst:
        "Lettere knæskade (fx forstuvning af MCL): afventende holdning i ca. 6 uger, mobilisering efter evne, evt. henvisning til fysioterapeut.",
      gaelderFor: ["diff-mcl", "diff-menisk"],
      notat: "Afventende holdning ca. 6 uger med mobilisering efter evne.",
      kilder: ["rh-traumatisk"],
      status: "UDKAST"
    },
    {
      id: "beh-artrose-basis",
      tekst:
        "Knæartrose: skriftlig og mundtlig information og undervisning. Superviseret træning og patientuddannelse i 8–12 uger hos praktiserende fysioterapeut eller kiropraktor eller i kommunalt tilbud (fx GLA:D). Vægttab: mindst 5 % ved BMI over 25.",
      gaelderFor: ["diff-artrose"],
      forslagVed: ["diff-artrose"],
      notat: "Informeret om knæartrose. Henvist til superviseret træning og patientuddannelse. Vægttab drøftet.",
      kilder: ["lh-artrose-knae", "rh-knaeartrose"],
      status: "UDKAST"
    },
    {
      id: "beh-artrose-medicin",
      tekst:
        "Knæartrose, medicin: paracetamol som førstevalg i perioder med smerter. NSAID giver lidt bedre smertelindring, men er dårligt egnet som langtidsbehandling; stop efter 1 uge uden væsentlig effekt. Opioider så vidt muligt undgås. Glukosamin er ikke effektivt.",
      gaelderFor: ["diff-artrose"],
      forslagVed: ["diff-artrose"],
      notat: "Smertestillende efter behov; paracetamol som førstevalg, evt. NSAID i kortere perioder.",
      kilder: ["lh-artrose-knae", "rh-knaeartrose"],
      status: "UDKAST"
    },
    {
      id: "beh-artrose-steroid",
      tekst:
        "Intraartikulær glukokortikoid giver kortvarig lindring (få uger) ved opblussen med inflammatorisk præg. Afstå fra blokade umiddelbart før henvisning mhp. protese (øget infektionsrisiko kan udskyde operation).",
      gaelderFor: ["diff-artrose"],
      notat: "Intraartikulær glukokortikoid.",
      kilder: ["lh-artrose-knae", "rh-knaeartrose"],
      status: "UDKAST"
    },
    {
      id: "beh-artrose-roentgen",
      tekst:
        "Røntgen ved mistanke om artrose: stående optagelse med let flekteret knæ. Lægehåndbogen (artrose): kun ved manglende effekt af behandling mhp. operationsvurdering eller ved mistanke om anden sygdom. Diagnosen kan stilles klinisk.",
      gaelderFor: ["diff-artrose", "diff-menisk"],
      notat: "Stående røntgen af knæ bestilt.",
      // 2026-11-16: "let flekteret knæ" står i Region Hovedstadens forløb (review/KILDEKONTROL.md).
      kilder: ["lh-artrose-knae", "rh-non-traumatisk"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Lægehåndbogens artroseside siger både \"Sikre diagnostik ved klinisk undersøgelse og røntgen\" og \"Røntgen foretages kun ved manglende effekt af behandling ... eller ved mistanke om anden sygdom\". Lægehåndbogens menisk-side: god praksis at tilbyde stående røntgen til patienter over 40 år med mistanke om både artrose og meniskpatologi. Region Hovedstaden (non-traumatiske knælidelser): artrose bør indtænkes hos alle over 35 år, og røntgen er her indiceret som primært udredningsværktøj, ikke MR eller artroskopi.",
        kilder: ["lh-artrose-knae", "lh-meniskskade", "rh-non-traumatisk"]
      }
    },
    {
      id: "beh-ingen-mr-artroskopi",
      tekst:
        "MR af knæ ordineres ikke fra almen praksis i Region Hovedstaden. Artroskopi har ingen plads ved knæartrose, og patienter med smerter relateret til artrose eller degenerative menisklæsioner skal generelt ikke artroskoperes.",
      gaelderFor: ["diff-artrose", "diff-menisk"],
      notat: "Ikke indikation for MR eller artroskopi aktuelt.",
      kilder: ["rh-non-traumatisk", "lh-artrose-knae"],
      status: "UDKAST"
    },
    {
      id: "beh-menisk-fys",
      tekst:
        "Menisklæsion uden traume (degenerativ) og traumatisk menisklæsion uden aflåsning eller væsentlige mekaniske symptomer: fysioterapi som initial behandling. Over 40 år: sundhedsfagligt vejledt træning, ofte længere end 3 måneder.",
      gaelderFor: ["diff-menisk"],
      forslagVed: ["diff-menisk"],
      notat: "Henvist til fysioterapi som initial behandling.",
      kilder: ["lh-meniskskade", "rh-non-traumatisk"],
      status: "UDKAST"
    },
    {
      id: "beh-acl",
      tekst: "Forreste korsbåndsskade: fysioterapeutisk vejledt træningsforløb; rekonstruktion vurderes i ortopædkirurgisk regi.",
      gaelderFor: ["diff-acl"],
      forslagVed: ["diff-acl"],
      notat: "Fysioterapeutisk vejledt træning.",
      kilder: ["lh-korsbaand-forreste"],
      status: "UDKAST"
    },
    {
      id: "beh-mcl",
      tekst:
        "MCL-læsion uden løshed: aflastning og smertebehandling. Med løshed: hængslet bandage i 5–6 uger. Træning kan startes 1–2 uger efter skaden, når de akutte smerter er aftaget.",
      gaelderFor: ["diff-mcl"],
      forslagVed: ["diff-mcl"],
      notat: "Aflastning og smertebehandling. Træning når de akutte smerter er aftaget.",
      kilder: ["lh-mcl"],
      status: "UDKAST"
    },
    {
      id: "beh-pfs",
      tekst:
        "Patellofemoralt smertesyndrom: aflastning og aktivitetsmodifikation (undgå hugsiddende, spring, løb på hårdt underlag), træning af hofte- og knæmuskulatur, evt. fodindlæg. Paracetamol eller NSAID kan være til nogen nytte tidligt. Kirurgi kun ved påvist korrigerbar årsag.",
      gaelderFor: ["diff-patellofemoralt"],
      forslagVed: ["diff-patellofemoralt"],
      notat: "Rådgivet om aktivitetsmodifikation og træning af hofte- og knæmuskulatur.",
      kilder: ["lh-patellofemoralt"],
      status: "UDKAST"
    },
    {
      id: "beh-patellaluksation",
      tekst:
        "Akut patellaluksation: reponeres, hvis den ikke er gået på plads; stabiliseres med ortose, elastisk bandage eller tape i 2 uger. Medial quadricepstræning. Råd om forsigtighed ved sport med vridbelastning.",
      gaelderFor: ["diff-patellaluksation"],
      forslagVed: ["diff-patellaluksation"],
      notat: "Stabiliserende bandage. Rådgivet om quadricepstræning og forsigtighed ved vridbelastning.",
      kilder: ["lh-patellaluksation"],
      status: "UDKAST"
    },
    {
      id: "beh-patellatendinopati",
      tekst:
        "Patellar tendinopati: afstå fra smerteprovokerende aktivitet; langsom, tung styrketræning (fysioterapeutvejledt 3 gange om ugen i 3 måneder, mindst 12 uger). NSAID kun i akut fase i 7–10 dage; langtidsbehandling anbefales ikke.",
      gaelderFor: ["diff-tendinopati"],
      forslagVed: ["diff-tendinopati"],
      notat: "Rådgivet om aflastning og tung, langsom styrketræning.",
      kilder: ["lh-patellar-tendinopati"],
      status: "UDKAST"
    },
    {
      id: "beh-bursit",
      tekst:
        "Bursit: minimér knæliggende aktivitet, brug knæbeskytter; evt. is og kompression. NSAID i akutfasen. Steroidinjektion efter aspiration kan forsøges – ikke ved mistanke om infektion, og nålen må ikke nå knæleddet.",
      gaelderFor: ["diff-bursit"],
      forslagVed: ["diff-bursit"],
      notat: "Rådgivet om aflastning og knæbeskyttelse. NSAID efter behov.",
      kilder: ["lh-bursit"],
      status: "UDKAST"
    },
    {
      id: "beh-baker",
      tekst:
        "Bakers cyste: ved mistanke om DVT eller anden alvorlig lidelse iværksættes relevante undersøgelser. Ved vedvarende gener udredes bagvedliggende årsag. NSAID kan måske dæmpe inflammation og ledvæskeproduktion.",
      gaelderFor: ["diff-baker"],
      forslagVed: ["diff-baker"],
      notat: "Bakers cyste; udredning af bagvedliggende årsag ved vedvarende gener.",
      kilder: ["lh-baker"],
      status: "UDKAST"
    }
  ],

  henvisning: [
    {
      // Fysioterapi står først i alle regioner: den hyppigste MSK-henvisning (lægens ønske 2026-11-24).
      id: "hen-fys",
      til: "Fysioterapi",
      kriterier:
        "Menisklæsion uden aflåsning eller væsentlige mekaniske symptomer (traumatisk eller degenerativ): fysioterapi som initial behandling; revurdér effekten efter 3–4 måneder. Knæartrose: hjemme- og selvtræning bør starte med et superviseret forløb; træning vejledt af fysioterapeut kan øge effekten.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-menisk", "diff-artrose"],
      notat: "Henvist til fysioterapi.",
      kilder: ["lh-meniskskade", "lh-artrose-knae"],
      status: "UDKAST"
    },
    {
      id: "hen-septisk",
      til: "Akut indlæggelse (ortopædkirurgi via CVI)",
      kriterier: "Mistanke om bakteriel (septisk) artrit.",
      hast: "akut",
      gyldighed: "Region Hovedstaden",
      // Forslag (læst 2026-11-17): LH Artrit, bakteriel (2024): "Ved mistanke om bakteriel artritis skal patienten indlægges akut"; betingelsen er Region Hovedstadens (Akut monoartritis 2025).
      forslagVed: ["diff-bakteriel-artrit"],
      foreslaaHvis: [
        [{ felt: "feber", er: "ja" }],
        [{ felt: "varme", er: "ja" }, { felt: "roedme", er: "ja" }, { felt: "haevelse", er: "moderat" }],
        [{ felt: "varme", er: "ja" }, { felt: "roedme", er: "ja" }, { felt: "haevelse", er: "udtalt" }]
      ],
      notat: "Henvist akut til CVI mhp. septisk artrit.",
      kilder: ["rh-monoartrit", "lh-artrit-bakteriel"],
      status: "UDKAST"
    },
    {
      id: "hen-akut-traume",
      til: "CVI, akut",
      kriterier:
        "Efter knætraume: akut stor ledansamling; akut førstegangs patellaluksation; kan ikke løfte benet mod tyngdekraften (strækkeapparat); mistanke om fraktur eller løshed (side- eller skuffeløshed).",
      hast: "akut",
      gyldighed: "Region Hovedstaden",
      // Forslag (læst 2026-11-17): Region Hovedstaden, Idrætsrelaterede traumatiske knæskader (opd. 10.03.2026), "1. Akut henvisning til CVI": "akut stor ledansamling" (= Udtalt hævelse), "benet ikke kan løftes mod tyngdekraften", "løshed (sideløshed / skuffeløshed)".
      forslagVed: ["diff-acl", "diff-mcl", "diff-menisk", "diff-patellaluksation"],
      foreslaaHvis: [
        [{ felt: "traume", er: "ja" }, { felt: "haevelse", er: "udtalt" }],
        [{ felt: "traume", er: "ja" }, { felt: "benloeft", er: "nej" }],
        [{ felt: "traume", er: "ja" }, { felt: "stabilitet", er: "instabil" }]
      ],
      notat: "Henvist akut til CVI.",
      kilder: ["rh-traumatisk"],
      status: "UDKAST"
    },
    {
      id: "hen-akut-roentgen",
      til: "Akut røntgen af knæ",
      kriterier:
        "Region Hovedstaden (Pittsburgh Knee Rules): alder under 12 eller over 50 år, eller kan ikke gå 4 vægtbelastede skridt.",
      hast: "akut",
      gyldighed: "Region Hovedstaden",
      notat: "Akut røntgen af knæ.",
      kilder: ["rh-traumatisk"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Lægehåndbogen bruger i stedet \"Knee-rules\" (svarer til Ottawa Knee Rule): direkte patellaømhed, ømhed på caput fibulae, kan ikke gå 4 skridt, alder over 55 år, kan ikke flektere over 90 grader. Begge regler vises i det røde flag om fraktur.",
        kilder: ["rh-traumatisk", "lh-knaesmerter"]
      }
    },
    {
      id: "hen-aflaast",
      til: "CVI, subakut (snarest, < 1 uge)",
      kriterier: "Aflåst knæ med strækkemangel og mistanke om indeklemt ledpatologi, fx menisk.",
      hast: "subakut",
      gyldighed: "Region Hovedstaden",
      // Forslag (læst 2026-11-17): Region Hovedstaden (2026), "2. Subakut henvisning": "Aflåst knæ med strækkemangel". Samme betingelse som det godkendte flag om aflåst knæ.
      forslagVed: ["diff-menisk"],
      foreslaaHvis: [
        [{ felt: "laasning", er: "ja" }, { felt: "bevaegelighed", er: "svaert" }]
      ],
      notat: "Henvist subakut til CVI mhp. aflåst knæ.",
      kilder: ["rh-traumatisk", "lh-meniskskade"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Lægehåndbogens side om meniskskade angiver akut ortopædkirurgisk vurdering ved aflåst knæ; Region Hovedstaden angiver subakut (< 1 uge).",
        kilder: ["lh-meniskskade", "rh-traumatisk"]
      }
    },
    {
      id: "hen-lettere-traume",
      til: "CVI, elektiv",
      kriterier:
        "Lettere knæskade med vedvarende symptomer over ca. 6 uger. Henvisningen bør indeholde skadetidspunkt, mekanisme, subjektive klager, side, lokaliseret ømhed, ledhævelse, strakt benløft, strækkemangel og side-/skuffeløshed.",
      hast: "elektiv",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-mcl", "diff-menisk"],
      notat: "Henvist elektivt til CVI pga. vedvarende symptomer efter knæskade.",
      kilder: ["rh-traumatisk"],
      status: "UDKAST"
    },
    {
      id: "hen-non-traumatisk",
      til: "CVI eller praktiserende ortopædkirurg, elektiv",
      kriterier:
        "Non-traumatisk: pludselig opstået strækkedefekt over 1 uge, eller vedvarende/tiltagende uacceptable smerter trods ADL-ændringer, vægttab og superviseret træning i mindst 3–6 måneder. Over 35 år og efter tidligere knætraume skal stående røntgen (let bøjet knæ) foreligge. MR ordineres ikke fra almen praksis.",
      hast: "elektiv",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-artrose", "diff-menisk"],
      notat: "Henvist elektivt til ortopædkirurgisk vurdering efter gennemført ikke-operativt forløb.",
      kilder: ["rh-non-traumatisk"],
      status: "UDKAST"
    },
    {
      id: "hen-artrose",
      til: "Ortopædkirurgisk afdeling (knæartrose)",
      kriterier:
        "Symptomer i mindst 3–6 måneder, gennemført ikke-operativt behandlingsprogram, og røntgen inden for 12 måneder med påvist artrose. Undgå blokade umiddelbart før henvisning. Hospitalerne tilbyder et 3-måneders non-operativt program (holdtræning; vægttabsforløb ved BMI over 30).",
      hast: "elektiv",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-artrose"],
      notat: "Henvist til ortopædkirurgisk afdeling mhp. knæartrose.",
      kilder: ["rh-knaeartrose", "lh-artrose-knae"],
      status: "UDKAST"
    },
    {
      id: "hen-menisk",
      til: "Ortopædkirurgisk vurdering (menisk)",
      kriterier:
        "Traumatisk menisklæsion med vedvarende generende klik og aflåsninger, eller degenerativ læsion efter svigt af fysioterapi. Over 40 år: fortsatte svært generende symptomer efter mere end 3 måneders træning. MR-fund af menisklæsion er ikke i sig selv grund til henvisning uden aflåsning og/eller invaliderende smerter.",
      hast: "elektiv",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-menisk"],
      notat: "Henvist til ortopædkirurgisk vurdering mhp. menisklæsion.",
      kilder: ["lh-meniskskade", "rh-non-traumatisk"],
      status: "UDKAST",
      konflikt: {
        beskrivelse:
          "Lægehåndbogen: henvisning efter svigt af fysioterapi i mindst 3–4 måneder. Region Hovedstaden (over 40 år): træning ofte længere end 3 måneder; henvis ved fortsatte svært generende symptomer efter mere end 3 måneder.",
        kilder: ["lh-meniskskade", "rh-non-traumatisk"]
      }
    },
    {
      id: "hen-ligament-kronisk",
      til: "Ortopædkirurgisk vurdering (kronisk instabilitet)",
      kriterier:
        "Objektiv løshed af forreste korsbånd ved kronisk skade, eller valgusløshed efter ældre traume (kronisk valgusinstabilitet).",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-acl", "diff-mcl"],
      notat: "Henvist til ortopædkirurgisk vurdering mhp. kronisk instabilitet.",
      kilder: ["lh-korsbaand-forreste", "lh-mcl"],
      status: "UDKAST"
    },
    {
      id: "hen-patellaluksation-recidiv",
      til: "Ortopædkirurgisk vurdering",
      kriterier: "Gentagen (recidiverende) patellaluksation.",
      hast: "elektiv",
      gyldighed: "national",
      gaelderFor: ["diff-patellaluksation"],
      notat: "Henvist til ortopædkirurgisk vurdering mhp. recidiverende patellaluksation.",
      kilder: ["lh-patellaluksation"],
      status: "UDKAST"
    },
    {
      id: "hen-bursit",
      til: "Ortopædkirurgi",
      kriterier:
        "Bursit med manglende effekt af konservativ behandling eller mistanke om septisk bursit. Akut ved tegn på involvering af hele knæleddet.",
      hast: "subakut",
      gyldighed: "national",
      gaelderFor: ["diff-bursit"],
      notat: "Henvist mhp. bursit.",
      kilder: ["lh-bursit"],
      status: "UDKAST"
    },
    {
      id: "hen-reumatolog",
      til: "Reumatologisk hotline / reumatolog",
      kriterier:
        "Akut monoartrit (ikke septisk mistanke) med betydelige smerter eller funktionsbegrænsning: konference mhp. akut/subakut vurdering, ledpunktur og krystalmikroskopi, evt. glukokortikoidinjektion. Hotline kl. 08–15: Bispebjerg/Frederiksberg Hospital 38 16 41 90 (planområde Midt, Byen, Bornholm); Rigshospitalet, Valdemar Hansens Vej 38 63 42 47 (Nord og Syd).",
      hast: "subakut",
      gyldighed: "Region Hovedstaden",
      gaelderFor: ["diff-artrit"],
      notat: "Konfereret med reumatologisk hotline.",
      kilder: ["rh-monoartrit", "rh-visitation-reumatologi"],
      status: "UDKAST"
    }
  ]
};
