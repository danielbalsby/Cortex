# Cortex MSK – plan

Dato: 2026-11-13 · Forudsætter `docs/review.md` · Status: **godkendt 2026-11-14**, opdateret 2026-11-16.

**Status 2026-11-16 (virkeligheden):** Alle fem regioner er bygget. Alle 37 røde flag er GODKENDT af lægen (knæets fraktur-flag genbekræftet 2026-11-16 efter ny ordlyd). De 163 differentialdiagnoser, behandlinger og henvisninger er UDKAST; kildekontrollen er i `review/KILDEKONTROL.md` (159 stemmer, 4 afviger). Køreplanen fra UX-gennemgangen (`docs/ux-review/rapport.md`) er gennemført til og med trin 3 og den kompakte højre side; næste skridt afhænger af lægens test "frase mod Cortex" (`docs/ux-review/test-frase-mod-cortex.md`). Åbne spørgsmål til lægen samles i `docs/TIL-DANIEL.md`. Tast G på startskærmen viser alle røde flag og konflikter samlet til gennemgang.

Afsnit 1–4 nedenfor er den oprindelige plan; hvor virkeligheden afviger, står det i afsnit 5–8.

## 1. Målbillede

Én side. Fem regioner. Venstre side er indtastning, højre side er notat øverst og beslutningsstøtte nederst. Alt kan betjenes fra tastaturet.

### Brugerflow
1. Åbn Cortex. Fokus står på regionsvalget.
2. Tryk `1`–`5` (skulder, albue, ryg, knæ, ankel). Regionens felter, tomme notat og beslutningsstøtte vises med det samme. Beslutningsstøtten er brugbar allerede her – den kræver ingen indtastning.
3. Første felt er aktivt. Tryk et tal for at vælge en mulighed; fokus hopper selv til næste felt. `Tab`/`↓` springer over, `↑` går tilbage, samme tal igen fravælger.
4. Ved objektiv undersøgelse: `N` udfylder kun de få inspektions- og palpationsfund, der er låst i `indhold/indhold.test.ts` (knæ: ledlinje; albue: epikondyl; ankel: hævelse og ledbånd; skulder og ryg: ingen). Det er en aktiv handling, og notatet skriver de konkrete fund ud – aldrig "intet abnormt".
5. Notatet til højre opdateres ved hvert valg. Kun det, du har valgt, står der.
6. Valgfrit: markér en differentialdiagnose som arbejdsdiagnose og kryds behandlingspunkter af; så skrives Vurdering og Plan ind i notatet med punkternes egne formuleringer.
7. `Ctrl/⌘+Enter` kopierer notatet. Indsæt i journalsystemet.
8. `Esc` to gange nulstiller. `Ctrl+Z` fortryder sidste ændring – også en nulstilling eller et regionsskift. Genindlæsning nulstiller endeligt. Intet gemmes.

Hastighedsmål: regionsvalg → røde flag og henvisningskriterier på skærmen: 1 tastetryk. Regionsvalg → kopieret notat for en ukompliceret patient: ca. 8–12 tastetryk. *Målt 2026-11-16: 16–19 tastetryk + 4–5 museklik for V/P (nu også med V/P-tasten); hvert besvaret felt koster ét tryk (`review/REVIEW.md` §6).* "Under 10 sekunder" forstår jeg som tid til første brugbare output, ikke til et færdigt notat i en kompliceret sag.

### Skærmskitse (oprindelig – højre side er siden gjort kompakt: flag som én linje, øvrige sektioner sammenfoldet; i vinduer ≤ 800 px står flagene som stribe øverst og notatet fast nederst)
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ CORTEX   [1 Skulder] [2 Albue] [3 Ryg] [4 KNÆ] [5 Ankel]      Esc Esc = ryd  │
├───────────────────────────────────┬──────────────────────────────────────────┤
│ ANAMNESE                          │ NOTAT                 [Kopiér  Ctrl+⏎]   │
│ ▸ Side      1 Højre 2 Venstre 3 B │ ┌──────────────────────────────────────┐ │
│   Debut     1 Akut 2 Gradvis 3 Re │ │ S: Højresidige knæsmerter. Gradvis   │ │
│   Varighed  1 Dage 2 Uger 3 Mdr   │ │ debut, varighed uger. Intet traume.  │ │
│   Traume    1 Nej 2 Ja            │ │ O: Ingen hævelse. Medial ledlinje-   │ │
│   Låsning   1 Nej 2 Ja            │ │ ømhed. Fuld bevægelighed.            │ │
│   Suppl.    [fritekst__________]  │ │ V: …                                 │ │
│                                   │ │ P: …                                 │ │
│ OBJEKTIVT            N = normal   │ └──────────────────────────────────────┘ │
│   Hævelse   1 Ingen 2 Let 3 Mod.. ├──────────────────────────────────────────┤
│   Ledlinje  1 Ingen 2 Med. 3 Lat. │ RØDE FLAG                                │
│   Bevægel.  1 Fuld 2 Let ↓ 3 Svær │ ! <tekst> → <handling>                   │
│   Stabil.   1 Stabil 2 Instabil   │   Lægehåndbogen 2024 · UDKAST            │
│   Suppl.    [fritekst__________]  │ ! <tekst>          KILDE MANGLER · UDKAST│
│                                   │ DIFFERENTIALDIAGNOSER      [ ] = til V   │
│                                   │ [ ] <navn> – <kendetegn>   SST 20xx ✓    │
│                                   │ BEHANDLING                 [ ] = til P   │
│                                   │ [ ] <tekst>   DSAM 20xx ⚠ konflikt       │
│                                   │ HENVISNING                               │
│                                   │ → <til>: <kriterier>  Region H 20xx      │
├───────────────────────────────────┴──────────────────────────────────────────┤
│ Knæ: 14 punkter · 9 UDKAST · 2 kilde mangler · ældste kildetjek 2026-11      │
└──────────────────────────────────────────────────────────────────────────────┘
```
- `✓` = GODKENDT. UDKAST vises tydeligt afvigende (stiplet/grå), så du i konsultationen aldrig er i tvivl om, hvad du selv har godkendt.
- Kildenavnet er et link til kilden. `⚠ konflikt` folder den navngivne uenighed ud.
- Et rødt flag fremhæves, hvis dine valg matcher dets betingelse. Fravær af fremhævning betyder ingenting, og der står aldrig "ingen røde flag udløst".

## 2. Datamodel

Én indholdsfil pr. region i `indhold/` (`knae.ts`, `skulder.ts`, `albue.ts`, `ryg.ts`, `ankel.ts`). Filerne indeholder kun data, ingen logik. Jeg anbefaler TypeScript-datafiler frem for JSON, fordi en tastefejl eller et manglende felt så fanges af `npm run typecheck` med linjenummer, og fordi du kan skrive kommentarer i filen.

```ts
// indhold/typer.ts  (skitse)

type Status = "UDKAST" | "GODKENDT";

type Kilde = {
  id: string;              // "lh-artrit-bakteriel"
  udgiver: string;         // "DSAM", "Lægehåndbogen", "SST", "pro.medicin.dk", "Region Hovedstaden", "NICE" …
  dansk: boolean;          // false vises som "ikke-dansk kilde" i panelet
  titel: string;
  aar: number;             // årstal for den version, der er læst
  url: string;
  sidstTjekket: string;    // dato, hvor kilden sidst er åbnet og sammenholdt
};

// Fælles for ethvert klinisk punkt
type Kildebelagt = {
  kilder: string[];        // kilde-id'er. Tom liste vises som "KILDE MANGLER"
  status: Status;          // fødes altid som UDKAST
  godkendtDato?: string;   // sættes kun af dig, sammen med GODKENDT
  konflikt?: { beskrivelse: string; kilder: string[] };  // navngiven uenighed
};

type Betingelse = { felt: string; er: string };          // alle i en liste skal passe

type Felt = {
  id: string;
  label: string;
  sektion: "anamnese" | "objektivt";
  type: "enkelt" | "flere" | "tekst";
  valg?: { id: string; label: string; notat: string; normal?: true }[];
  visHvis?: Betingelse[];  // fx traumemekanisme kun ved traume
};

type RoedtFlag = Kildebelagt & {
  id: string; tekst: string; handling: string;
  fremhaevHvis?: Betingelse[];   // må kun fremhæve, aldrig skjule eller afkræfte
};

type Differentialdiagnose = Kildebelagt & {
  id: string; navn: string; kendetegn: string[];
  notat: string;                 // sætning til Vurdering, hvis du vælger den
};

type Behandling = Kildebelagt & {
  id: string; tekst: string;
  gaelderFor?: string[];         // differentialdiagnose-id'er; tom = generelt
  notat: string;                 // sætning til Plan, hvis du krydser den af
};

type Henvisning = Kildebelagt & {
  id: string;
  til: string;                   // "Røntgen", "Fysioterapi", "Ortopædkirurgi", "Akut"
  kriterier: string;
  hast?: "akut" | "subakut" | "elektiv";
  gyldighed: "national" | "Region Hovedstaden";
};

type Region = {
  id: "skulder" | "albue" | "ryg" | "knae" | "ankel";
  navn: string;
  felter: Felt[];
  notat: { overskrift: string; felter: string[] }[];   // skabelon: rækkefølge og overskrifter
  kilder: Kilde[];
  roedeFlag: RoedtFlag[];
  differentialdiagnoser: Differentialdiagnose[];
  behandling: Behandling[];
  henvisning: Henvisning[];
};
```

Regler, som håndhæves af en test (ikke af kode, der kører i konsultationen):
- Hvert klinisk punkt har `status`. GODKENDT kræver mindst én kilde og en `godkendtDato`.
- Alle kilde-id'er og felt-id'er, der refereres til, findes.
- Felter og notatfraser (ordlyden af det, *du* har observeret) er ikke kliniske anbefalinger og bærer derfor ikke kilde/status. Alt i de fire beslutningsstøtte-lister gør.

Regler for mig, skrevet ind i `CLAUDE.md`:
- Jeg sætter aldrig `status: "GODKENDT"` – heller ikke når jeg flytter eller omformulerer et punkt. En ændring af et godkendt punkts kliniske tekst sætter det tilbage til UDKAST.
- Ingen kilde: `kilder: []`, som vises "KILDE MANGLER". Aldrig et gæt.
- Uenige kilder: begge anføres, og uenigheden beskrives i `konflikt`. Ingen harmonisering. Danske retningslinjer vejer tungest; udenlandske kilder mærkes som ikke-danske.
- En kilde må kun anføres, hvis den er åbnet i sessionen og `sidstTjekket` er sat.

### Mappestruktur efter omlægning
```
src/            appen: App, regioner, komponenter, CSS
indhold/        typer.ts, knae.ts, skulder.ts, albue.ts, ryg.ts, ankel.ts
lib/            små hjælpefunktioner (notat, betingelser, kopiér) + tests
docs/           review.md, plan.md, TIL-DANIEL.md (spørgsmål til lægen), ux-review/ (UX-gennemgang og testark)
review/         gennemgang 2026-11-16: REVIEW.md, TJEKLISTE.md, KILDEKONTROL.md, MANGLER.md, GODKEND.md, cases/ (regressionstest), kildetjek/
public/         robots.txt (Vercel-udgaven må ikke indekseres)
arkiv/          alt det gamle (se trin 1)
cortex.html     den byggede app – den fil, du åbner på klinik-pc'en
CLAUDE.md
```

## 3. Byggerækkefølge

Hvert trin er højst ca. 2 timer, ender med en commit og en 1-minuts-test. Knæ bygges helt færdigt først.

| # | Trin | Resultat |
|---|---|---|
| 1 | **Oprydning og tom skal.** Flyt det gamle til `arkiv/` (liste nedenfor). Ny forside med regionsvælger (tast 1–5). Skift byggeværktøj til Vite med enkeltfil-output og afprøv dobbeltklik + kopiér (se afsnit 5). Skriv `CLAUDE.md`, og lad `AGENTS.md` pege på den. | Én HTML-fil, der åbner ved dobbeltklik og viser fem regioner |
| 2 | **Datamodel + knæ-felter → notat.** `typer.ts`, `knae.ts` med felter og notatskabelon (fra den gamle knæ-fil), `lib/notat.ts` med tests, herunder "tomt input giver tomt notat". | Klik chips, se notat |
| 3 | **Tastaturflow.** Talvalg med auto-fremrykning, `N` = normal, kopiér, nulstil. Ingen autofuldførelse i fritekst. | Hele knæ-notatet uden mus |
| 4 | **Beslutningsstøtte-panel.** Visning af røde flag, differentialdiagnoser, behandling og henvisning med kilde, årstal, status, "KILDE MANGLER" og konflikt. Statuslinje med optælling. Valideringstest af indholdsfiler. Fyldes med 2–3 tydeligt mærkede pladsholdere. | Panelet virker; indhold mangler |
| 5 | **Knæ-indhold A (UDKAST): røde flag og differentialdiagnoser.** Jeg åbner hver kilde, noterer årstal og dato, og skriver punkterne. Det, jeg ikke kan belægge, står som "KILDE MANGLER". | Du kan læse og rette i `knae.ts` |
| 6 | **Knæ-indhold B (UDKAST): behandling og henvisning**, inkl. Region Hovedstadens visitation, hvis den kan findes offentligt. Vurdering/Plan-afkrydsning kobles til notatet. | Knæ komplet som udkast |
| 7 | **Din gennemgang af knæ.** Du retter og siger punkt for punkt, hvad der er GODKENDT; jeg fører det ind. Justering af felter og fraser efter dine første rigtige konsultationer. | Knæ færdig = skabelon |
| — | **Pause: brug knæ i 1–2 uger**, før de næste regioner bygges. Det, du retter her, er billigt nu og dyrt ×5 senere. | |
| 8–9 | **Ankel**: felter + notat (8), indhold UDKAST + din gennemgang (9). | |
| 10–11 | **Skulder** (samme to trin). | |
| 12–13 | **Ryg** (samme to trin). | |
| 14–15 | **Albue** (samme to trin). | |

Rækkefølgen ankel → skulder → ryg → albue er mit forslag ud fra, at ankel ligner knæ mest (traume + billeddiagnostisk beslutningsregel), og at albue formentlig er sjældnest. Det er et gæt om din hverdag – byt gerne om.

Tidsestimat: knæ færdig efter 7 sessioner. Hver efterfølgende region 2 sessioner plus din review-tid. Jeg kan ikke estimere din review-tid; den er den reelle flaskehals.

### Trin 1 – flytteliste (intet slettes)
Alt flyttes til `arkiv/2026-11-foer-msk/` med uændret understruktur:

- Kode: `engine/`, `encounter/`, `clinical/`, `components/encounter/`, `components/prototype/`, `app/prototype/`, `data/`, `e2e/`, `playwright.config.ts`
- Dokumenter: `docs/vision/`, `docs/governance/`, `docs/architecture/`, `docs/design/`, `docs/design-review/`, `docs/product/`, `docs/clinical/`, `docs/archive/`, `docs/README.md`
- Rodfiler: `FIX-NOTE.md`, `FIRST-COMMIT.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, samt en kopi af den nuværende `AGENTS.md` og `README.md`

Udført som beskrevet, med én afvigelse: også `app/`, `next-env.d.ts` og `vitest.config.mts` er arkiveret, fordi skiftet til Vite gjorde dem overflødige. `README.md`, `AGENTS.md`, `package.json` og `tsconfig.json` er skrevet om; de gamle udgaver ligger som kopier i arkivet.

`arkiv/` udelukkes fra typecheck, tests og build, så det ikke koster noget at have liggende.

## 4. Bevidste fravalg

| Fravalg | Hvorfor |
|---|---|
| Backend, database, login, lagring | Løser intet problem her og ville bryde "intet gemmes" |
| AI/LLM-kald i selve appen | Ville sende data ud og give ræsonnement uden kilde. AI bruges kun til at udkaste indhold i udviklingen |
| Automatisk diagnoseforslag og score ("2 af 3 fund") | Ukildebelagt ræsonnement. Differentialdiagnoser vises som kildebelagt liste; du vælger. *Ændret 2026-11-24 (§10): rangering efter kildebelagte likelihood ratios – stadig ingen egne vægte og ingen procenter. Ændret 2026-12-11: kildebelagte scorer, som kilden selv definerer (Centor i hals), tælles af Cortex (`Region.score`, `lib/score.ts`); egne scorer er stadig udelukket* |
| "Ingen røde flag"-melding | Falsk tryghed. Betingelser må kun fremhæve |
| Generering af henvisningstekster (fys, røntgen, ortopædkirurgi) | Uden for de to mål. Kan tilføjes senere som ekstra notatskabelon, hvis du savner det efter brug af knæ |
| Den generiske workflow-motor, registry og kørselsvalidering | Erstattes af typer + én test |
| Quick/Standard-tilstande, sammenfoldelige kort, sektionsnavigation | Ét kort skærmbillede er hurtigere end tilstande |
| Playwright-suite | Dyr at holde i live ved UI-ændringer. Notatlogikken testes med Vitest; UI testes af dig på 1 minut pr. trin |
| Mobil-/tabletlayout | Bruges ved skrivebordet i konsultationen |
| Flere regioner i samme konsultation, ICPC-koder, patientinformation, attester | Ikke efterspurgt; øger vedligeholdelse |
| Dokument-først-processen (RFC'er, review-rammeværk) | `CLAUDE.md` + denne plan er nok til én bruger |

## 5. Afklaringer (besvaret 2026-11-14)

1. **Kilder.** Bedste aktuelle evidens gælder. Danske retningslinjer vejer tungest; udenlandske kilder og alment accepterede beslutningsregler (fx Ottawa-reglerne) må bruges og mærkes som ikke-danske. Er en dansk og en udenlandsk kilde uenige, vises den danske anbefaling, og uenigheden navngives i `konflikt`. "KILDE MANGLER" bruges kun, når der ingen kilde er.
2. **Ryg** = lænderyg. Kan udvides senere.
3. **Notatformat:** `S: / O: / V: / P:`.
4. **Driftssted:** klinikkens arbejdscomputer. Se nedenfor.

### Konsekvens af punkt 4: én HTML-fil (besluttet og udført i trin 1)
Appen bygges med Vite til én selvstændig fil, `cortex.html`, der åbnes med dobbeltklik, virker uden netværk og ikke kræver installation. Next.js er arkiveret. React, TypeScript og Vitest er uændrede. Filen ligger i repoets rod og opdateres ved hvert trin.

Afprøvet i trin 1 i Chromium fra en lokalt åbnet fil: regionsvalg med tastatur, nulstilling og kopiering virker, og siden foretager ingen netværkskald. Ikke afprøvet: klinikkens egen browser – det er din 1-minuts-test.

Vercel-koblingen på repoet er live og offentlig: den bygger fra `vercel.json` (`npm run build`, `dist`) og udstiller appen på en offentlig adresse. Søgemaskiner frabedes på tre måder: `X-Robots-Tag: noindex` (vercel.json), `<meta name="robots" content="noindex">` (index.html) og `robots.txt` (public/). Adgangsbeskyttelse: se `docs/TIL-DANIEL.md`. Appen indeholder ingen patientdata og foretager ingen netværkskald, men det er en offentlig adresse – ikke en lukket løsning. Driftsstedet er stadig klinikkens lokale `cortex.html`.

## 6. Hvad jeg ved, udleder og gætter i denne plan

- **Ved (fra koden):** stack, at build og tests er grønne, at intet gemmes eller sendes, indholdet af den gamle knæ-fil og evidensregistrets kildeliste.
- **Udleder:** at en ny lille kerne er billigere end ombygning; kodestørrelsen 600–900 linjer; antal tastetryk pr. notat.
- **Gætter:** regionsrækkefølgen, at klinik-pc'en ikke tillader installation, og hvor meget dansk kildemateriale der findes pr. region. Jeg har ikke åbnet nogen kliniske kilder i dag og nævner derfor ingen konkrete retningslinjer ud over dem, der allerede står i repoets evidensregister. Det sker først i trin 5.

## 7. Beslutninger truffet af Claude efter lægens anmodning (2026-11-15)

Lægen bad Claude om selv at træffe de åbne beslutninger. Begge er skrevet ind i de berørte punkter, og konflikterne står stadig navngivet. Alle punkter er fortsat UDKAST.

1. **Akut røntgen efter knætraume (Ottawa mod Pittsburgh):** Begge regler vises, og ét opfyldt kriterie i én af dem fremhæver fraktur-flaget. *Ændret 2026-11-16 (review/GODKEND.md A2):* flagets handling gengiver nu hver kilde for sig i stedet for Claudes samlede regel. Lægen godkendte den nye ordlyd 2026-11-16.
2. **Reumatologisk hotline:** Region Hovedstadens visitationsmeddelelse for reumatologi (opdateret 04.09.2025) er brugt som afgørende kilde. Frederiksberg: 38 16 41 90. Degenerativ ryg er samlet på Rigshospitalet, Valdemar Hansens Vej: 38 63 42 47. Rygkirurgisk bagvagt: 38 63 04 80. Nummeret 3816 4049 (forløbsbeskrivelsen for cauda equina) er ikke fundet i andre kilder.

Ikke truffet: godkendelse af kliniske punkter. Princippet "kun lægen sætter GODKENDT" er uændret.

Tjek 2026-11-15: alle 199 tal i det kliniske indhold er fundet i de kilder, punkterne henviser til (maskinel sammenligning med de læste kildetekster).

### Gennemgang af røde flag (Claude, 2026-11-15, efter lægens anmodning)

Alle 34 flag er sammenholdt med kildeteksterne, og det er tjekket, hvilke valg der fremhæver hvilke flag. Rettet:

- **Ryg:** "Morgenstivhed > 1 t" kunne afkrydses under røde flag uden at fremhæve noget. Nyt flag: mulig inflammatorisk rygsygdom. To nye flag fra Lægehåndbogen, Rygsmerter (2025): smerter fra indre organer (bl.a. aortaaneurisme) og øvrige alarmforhold (alder under 20 eller over 55 år, nylig spinalpunktur, nyopståede vandladningsproblemer). En test fanger nu, hvis et valg i et felt med røde flag ikke fremhæver noget.
- **Knæ:** nyt felt "Strakt benløft" (vises ved traume), som fremhæver flaget om strækkeapparatet. Udtalt hævelse efter traume fremhæver flaget om ligamentskade og stor ledansamling. Lægehåndbogen kalder sin regel "Knee-rules"; betegnelsen Ottawa er fjernet fra Lægehåndbogens del. Flaget om store akutte skader har fået fuld tekst fra kilden.
- **Uændret:** skulder, albue og ankel. Formuleringer og tal stemmer med kilderne (204 tal tjekket maskinelt, 0 ikke fundet).

Status: 37 røde flag. Lægen godkendte alle 37 på grundlag af denne gennemgang 2026-11-15 ("godkend alle 37 røde flag"). Knæets fraktur-flag fik ny handling og blev godkendt igen af lægen 2026-11-16 (se §7).

## 8. Fase 2 efter gennemgangen i `review/` (2026-11-16)

Udført uden ændring af klinisk indhold (se `review/REVIEW.md` §9):
1. Testsættet `review/cases` (21 fiktive konsultationer + fuldt indholdssnapshot pr. region) kører med `npm run check`.
2. Fritekst: ingen stavekontrol (browserens udvidede stavekontrol kan sende tekst ud) og advarsel ved CPR-mønster.
3. Smalt vindue (≤ 800 px): røde flag som stribe øverst, notatet fast i bunden.
4. Rettelser sletter ikke længere svar: skjulte svar bevares, der vises en besked, og `Ctrl+Z` fortryder (også Esc Esc og regionsskift).
5. Antal UDKAST står i sektionsoverskrifterne.
9. `V`/`P` på et fokuseret punkt skriver det i notatet.

Derefter (2026-11-16) – lægen gav Claude lov til at godkende forslagene i `review/GODKEND.md`. Claude valgte sine anbefalinger:
- A2: knæets fraktur-flag gengiver knee rules og Pittsburgh hver for sig; godkendt af lægen 2026-11-16 ("godkend knæ fraktur-flag").
- B: 13 knaptekster viser hele notatpåstanden; ankel "Udtalt" skriver ikke længere "og hæmatom".
- C: feber/rødme/varme i skulder og ankel; alder vises altid i knæ (flag om børn; fraktur-flagets aldersbetingelser kræver traume).
- D: alder skrives ikke længere i notatet i knæ og skulder (feltet bruges kun til flag og er mærket "ikke i notat").
- E: intet sikkerhedsnet tilføjet (kun ryg og ankel har kildeformulering, og begge har allerede et punkt).
Claude har ikke sat noget punkt til GODKENDT; det gør kun lægen.

## 9. Fase 3: forslag til diagnose og plan (lægens beslutning 2026-11-17)

Lægen ønsker mere automatisk beslutningsstøtte: Cortex fremhæver de differentialdiagnoser, der er forenelige med fundene, og foreslår plan og henvisning til den diagnose, lægen vælger. Forslag er forslag; lægen vurderer og har det fulde ansvar. Forslag kommer i notatet med ét tryk (`A`), ikke automatisk. Reglerne i `CLAUDE.md` er blødt op tilsvarende.

1. **Motor (uden klinisk indhold)** – udført 2026-11-17:
   - `foreneligHvis` på differentialdiagnoser.
   - `forslagVed` på behandling; `gaelderFor`, `forslagVed` og `foreslaaHvis` på henvisning.
   - `lib/forslag.ts` med tests.
   - Boksen "Forslag" under de røde flag.
   - Tasterne `D` (gå til forenelige diagnoser) og `A` (tag planforslag med i P, én fortryd).
   - Ingen score og ingen rangering: indholdsfilens rækkefølge.
2. **Knæ som pilot** – betingelser og planforslag, kildebelagt, alt UDKAST, kladde-PR til lægen.
3. **Lægen tester knæ i konsultationen.** Er det brugbart, gentages trin 2 for skulder, albue, lænderyg og ankel (én region pr. session).

## 10. Fase 4: rangering efter fundenes styrke (lægens beslutning 2026-11-24)

Lægen ønsker hjælp til at vælge den mest sandsynlige diagnose og plan. Valgt løsning (beslutningskort 2026-11-24): **rangering efter kildebelagte likelihood ratios**, ikke sandsynlighed i procent, fordi prætest-sandsynligheder fra dansk almen praksis stort set mangler. Ingen LLM i appen (data forlader ikke pc'en).

1. **Fælles motor (uden klinisk indhold)** – udført 2026-11-24:
   - `fund` på differentialdiagnoser: `{ hvis, lr, kilder, klynge?, population? }`. LR er kildens tal; en test fejler ved LR uden kilde.
   - `lib/rangering.ts`: produkt af de LR'er, der passer med fundene; i samme `klynge` tæller kun det stærkeste fund (overlappende tests ganges ikke). Kun diagnoser med samlet LR > 1 rangeres; ligestilling = filens rækkefølge.
   - Panelet: "Forslag · fundene taler mest for" (højst 3) med "for/imod"-fund og LR; udfoldet vises kilde, population og forbeholdet (ikke en sandsynlighed, forekomst indgår ikke, uafhængighed antaget). Derefter de øvrige forenelige diagnoser som før. Intet skjules.
   - Plan: uændret – lægen vælger diagnosen (V), og planforslaget følger (`A`).
2. **Pr. region (én PR pr. region):** nye testfelter, hvor der findes kildebelagte LR (fx knæ: Lachman, pivot shift, Thessaly/McMurray; skulder: painful arc, drop arm; ankel: Ottawa), og `fund` på diagnoserne. Alt UDKAST. Knæ først.
   - **Knæ – udført 2026-11-24 (UDKAST):** nye felter Lachman, forreste skuffe, pivot shift og valgusstress 30° (vises ved traume). LR'er: korsbånd (Huang 2022 for tests, Wagemakers 2010 for knæk), MCL (Wagemakers 2008, almen praksis), menisk (Décary 2018-klynge: vrid + mediale smerter + medial ledlinjeømhed). Kildekonflikt om korsbåndstests navngivet i `diff-acl`. Ottawa/Pittsburgh forbliver røde flag (fraktur rangeres ikke). Efter lægens beslutning 2026-11-24 må LR beregnes fra kildens sens./spec. og mærkes "beregnet": McMurray og Thessaly (nye felter) og ledlinjeømhed (Smith 2015; Thessaly fra Blyth 2015, konflikt navngivet). Varus og apprehension er stadig uden LR.
   - **Skulder – udført 2026-11-24 (UDKAST):** Hawkins/Neer delt i to felter; nye felter Jobe, ER lag, drop arm, belly press, apprehension og relocation. LR'er fra Hermans 2013 (smertebue, lægens valg) og Zhao 2024 (impingement: Hawkins, Neer; cuff-ruptur: ER lag, Jobe, Hawkins – traumatisk ruptur kun ved debut efter traume) og Luime 2004 (relocation). Konflikter med Hermans 2013 navngivet i impingement og cuff-ruptur. Drop arm, belly press, apprehension og passiv udadrotation er uden LR.
   - **Ankel – udført 2026-11-28 (UDKAST):** nyt felt forreste skuffe (vises ved indadvrid). LR fra Netterström-Wedin 2022 (metaanalyse, fuld tekst): LR+ 3,97 / LR− 0,54 for lateral ligamentskade (`diff-distorsion`); LH's forbehold om den akutte fase navngivet som konflikt. Fraktur (Ottawa), syndesmose og akillesseneruptur rangeres ikke: de er røde flag, og de læste kilder passer ikke til de godkendte, sammensatte felter (se `docs/TIL-DANIEL.md`).
   - **Skulder – færre objektive rækker 2026-12-02 (lægens ønske):** kernen er fejlstilling, aktiv/passiv bevægelighed, smertebue, Hawkins, kraft og AC-led (+ n. axillaris ved traume). Rødme, varme, Neer, Jobe, ER lag, drop arm, belly press og apprehension er `ekstra` (fælles felt i `typer.ts`) og står under "flere fund" (tast `F`). De dukker selv op via `fremHvis`: nedsat kraft → cuff-testene, feber → rødme/varme, luksation → apprehension. Besvarede felter foldes aldrig væk; notat, flag og rangering er uændrede.

## 11. Samling af ønskerne fra 2026-12-02 (lægens ja 2026-12-23)

- PR 72–76 er flettet sammen med main: "Ingen røde flag"/"Ingen gule flag" i lænderyg (bruger det fælles `alene`-valg), færre objektive rækker i skulder (tast `F`), rolig "Obs diagnoser", 6 behandlingsvalg i lænderyg og henvisningstekst med kopiknap.
- Rettet: efter det sidste svar landede markøren i "Supplerende", så `D` og `A` blev skrevet i notatet. Tal og `Enter` springer nu fritekst over; fritekst nås med piletasterne eller musen (`naesteValgfelt` i `lib/tastatur.ts`).
- Ikke med: forslag til diagnose og plan i lænderyg. (Bygget samme dag, se §12.)

## 12. Forslag til diagnose og plan i lænderyg (lægens valg 2026-12-23)

- 8 af 10 differentialdiagnoser har `foreneligHvis`. Uspecifikke lænderygsmerter foreslås først, når røde flag og cauda er besvaret negativt. Spondylolistese og "anden årsag" kan ikke registreres med felterne og foreslås ikke.
- Planforslag pr. diagnose med `forslagVed`/`foreslaaHvis`. Nyt fælles, valgfrit felt `medmindre` i `typer.ts` (samme navn og betydning som i `Score`): punktet foreslås ikke, når fundet er registreret. Bruges, så råd, medicin og pakkeforløb ikke foreslås ved cauda equina eller betydende parese; dér foreslås kun akut indlæggelse.
- Nyt henvisningspunkt: røntgen af columna ved frakturmistanke (Region H 2025).
- Henvisninger, der kræver alder, antal uger eller operationsønske (MR, rygkirurgi, reumatologi, spinalstenose, spondylartrit), foreslås ikke automatisk; de vises med kriterier ved den valgte diagnose.
- Alt er UDKAST. Røde flag er ikke ændret. Test: `lib/forslag-ryg.test.ts`.

## 13. Forslag til diagnose og plan i ankel (lægens valg 2026-12-23)

- Samme mønster som lænderyg (§12); motoren er uændret. 10 af 11 differentialdiagnoser har `foreneligHvis`. "Anden seneskade / peroneusluksation" kan ikke registreres med felterne og foreslås ikke.
- Lateral distorsion foreslås først, når Ottawa er besvaret negativt. Fraktur, akillesseneruptur, syndesmoseskade, artrit og stressfraktur foreslås ved præcis de fund, der fremhæver de godkendte røde flag (test).
- Vælges distorsion trods positiv Ottawa, foreslås kun vurdering samme dag; ved fejlstilling eller påvirket kredsløb/følesans kun akut vurdering straks.
- To nye henvisningspunkter: røntgen ved mistanke om stressfraktur eller bruskskade, og reumatologisk hotline/praktiserende reumatolog ved artrit uden septisk mistanke (vises, foreslås ikke).
- Henvisninger, der kræver normal røntgen, over 3 måneders gener eller afprøvet træning, foreslås ikke automatisk; de vises med kriterier ved den valgte diagnose.
- Alt er UDKAST. Røde flag og felter er ikke ændret. Test: `lib/forslag-ankel.test.ts`.

## 14. Akillestendinopati i ankel (lægens valg 2026-12-23)

- Ny differentialdiagnose med behandling og henvisning, kildebelagt med Lægehåndbogen: Akillestendinose (2026) og Tendinopatier, ankel og læg (2025). Uenigheden mellem siderne er navngivet i `beh-akillestendinopati`.
- Feltet Akillessene har fået et tredje valg, "Øm/fortykket, Thompson neg.". Ingen ny række, og de to øvrige valg samt `flag-akilles` er uændrede.
- Ved smæld i læggen eller andre fund, der kræver vurdering samme dag, foreslås ikke træning, kun den akutte vej.
- Fysioterapi og henvisning efter 3 måneder vises med kriterier, men foreslås ikke automatisk. Alt er UDKAST.

## 15. Standardforløb i lænderyg (lægens valg 2026-12-24)

- Tast `S` (eller knappen øverst) forudfylder "Akut lændesmerte, ukompliceret": 13 fund, gule og stiplede. Markøren går kun til de felter, der mangler svar. Tast `G` godkender de forudfyldte fund samlet; `Ctrl+Z` fortryder.
- Forudfyldte fund holdes adskilt fra lægens svar (`lib/standardforloeb.ts`). Før `G` indgår de hverken i notat, røde flag eller forslag.
- Røde flag forudfyldes aldrig: lægen svarer selv på blære/tarm/ridebukse og røde flag, og intet forudfyldt fund må fremhæve et rødt flag (test i `indhold/indhold.test.ts`).
- Tidligere episoder, almentilstand, gang/holdning, kraft og sensibilitet kan også udløse et rødt flag. De forudfyldes efter lægens valg på beslutningskort 2026-12-24 og godkendes samlet med resten.
- Målt i Chromium, inkl. regionsvalg og kopiering, samme færdige notat: 22 tastetryk før, 10 efter.
- Et fund, der ikke er undersøgt, fjernes ved at vælge det og fravælge det igen.
- Valget af de 13 fund (bl.a. nedsat bevægelighed) er Claudes forslag til det typiske forløb, ikke kildebelagt. Rettes i `indhold/ryg.ts`. Andre regioner får et standardforløb ved at tilføje `standardforloeb` i indholdsfilen.
