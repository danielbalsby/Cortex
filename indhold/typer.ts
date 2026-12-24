// Datamodel for én region. Indholdsfilerne (knae.ts osv.) indeholder kun data
// af disse typer – ingen logik.

export type Status = "UDKAST" | "GODKENDT";

export type Kilde = {
  id: string;
  udgiver: string; // fx "DSAM", "Lægehåndbogen", "SST", "Region Hovedstaden", "NICE"
  dansk: boolean; // false vises som "ikke-dansk kilde"
  titel: string;
  aar: number; // årstal for den version, der er læst
  url: string;
  sidstTjekket: string; // ÅÅÅÅ-MM-DD: hvornår kilden sidst er åbnet og sammenholdt
};

/** Fælles for ethvert klinisk punkt i beslutningsstøtten. */
export type Kildebelagt = {
  kilder: string[]; // kilde-id'er. Tom liste vises som "KILDE MANGLER"
  status: Status; // fødes altid som UDKAST. Kun lægen sætter GODKENDT
  godkendtDato?: string; // ÅÅÅÅ-MM-DD, sættes sammen med GODKENDT
  konflikt?: { beskrivelse: string; kilder: string[] }; // navngiven uenighed mellem kilder
};

/** Alle betingelser i en liste skal passe. */
export type Betingelse = { felt: string; er: string };

export type Valg = {
  id: string;
  label: string; // teksten på knappen
  // Påmindelse, der vises ved hover (title). Kort, med kilde og årstal i teksten. Skrives ikke i notatet.
  hjaelp?: string;
  notat: string; // sætningen, der skrives i notatet
  normal?: true; // normalfund: det, tasten N udfylder (fra trin 3)
  // Kun i "flere"-felter: valget udelukker de andre (fx "Nej"/"Ingen"). Vælges det, fravælges de andre;
  // vælges et andet, fravælges dette.
  alene?: true;
};

export type Felt = {
  id: string;
  label: string;
  hjaelp?: string; // påmindelse ved hover på feltets navn (fx testudførelse), med kilde og årstal. Ikke i notatet.
  type: "enkelt" | "flere" | "tekst";
  valg?: Valg[]; // for "enkelt" og "flere"
  pladsholder?: string; // for "tekst"
  visHvis?: Betingelse[]; // feltet vises kun, når betingelserne passer
  kunTilFlag?: true; // feltet bruges kun til røde flag eller forslag og skrives ikke i notatet (fx alder)
  // Ekstra fund: står sammenfoldet under "Vis flere fund" (tast F), så skærmen viser en kort kerne.
  // Feltet vises alligevel, når det er besvaret, eller når en af fremHvis-grupperne passer
  // (alle betingelser i gruppen). Ren visning: svaret indgår i notat, flag og rangering som ethvert andet.
  ekstra?: true;
  fremHvis?: Betingelse[][];
};

export type FeltGruppe = { id: string; titel: string; felter: Felt[] };

export type NotatAfsnit = { overskrift: string; felter: string[] };

export type RoedtFlag = Kildebelagt & {
  id: string;
  tekst: string;
  handling: string;
  // Flaget fremhæves, hvis mindst én af grupperne passer (alle betingelser i gruppen
  // skal passe). Må kun fremhæve, aldrig skjule eller afkræfte.
  fremhaevHvis?: Betingelse[][];
};

/**
 * Et fund med kildens likelihood ratio for én diagnose. LR er kildens tal, aldrig et skøn:
 * uden kilde intet fund (testen fejler). Bruges kun til rangering ("fundene taler mest for"),
 * aldrig til at skjule eller udelukke en diagnose.
 */
export type Fundvaegt = {
  hvis: Betingelse[]; // fundet (alle betingelser skal passe)
  lr: number; // LR+ når fundet er til stede, LR− når det er fraværende/negativt – som kilden angiver det
  kilder: string[]; // mindst én; kilden, LR'en er taget fra
  // Fund, der måler det samme (fx flere menisktests): kun det stærkeste i klyngen tæller,
  // så overlappende tests ikke ganges sammen.
  klynge?: string;
  population?: string; // kildens population, fx "ortopædisk ambulatorium" – LR afhænger af den
};

export type Differentialdiagnose = Kildebelagt & {
  id: string;
  navn: string;
  kendetegn: string[];
  notat: string; // sætning til V, hvis lægen vælger den
  // Fund, diagnosen er forenelig med (ELLER mellem grupper, OG inden for en gruppe), som kilden beskriver dem.
  // Kun til fremhævning ("Forenelig med dine fund"): ingen score, ingen rangering, intet skjules eller udelukkes.
  foreneligHvis?: Betingelse[][];
  // Kildebelagte likelihood ratios for fund (lib/rangering.ts). Udeladt = diagnosen rangeres ikke.
  fund?: Fundvaegt[];
};

export type Behandling = Kildebelagt & {
  id: string;
  tekst: string;
  gaelderFor?: string[]; // differentialdiagnose-id'er; udeladt = generelt
  // Diagnoser, hvor punktet er med i "Forslag til plan" (ét tryk tager forslagene med i P).
  // Smallere end gaelderFor: kun det, kilden angiver som første tiltag.
  forslagVed?: string[];
  // Valgfri: punktet foreslås kun, når betingelserne passer med lægens fund (fx alder, allergi).
  // Udeladt = foreslås ved forslagVed som hidtil. Skjuler aldrig punktet; det står stadig på listen.
  foreslaaHvis?: Betingelse[][];
  // Valgfri: punktet foreslås ikke, hvis en af grupperne passer (fx "hold dig aktiv" ved betydende parese).
  // Skjuler aldrig punktet. Ubesvaret spærrer ikke.
  medmindre?: Betingelse[][];
  notat: string; // sætning til P, hvis lægen krydser den af
};

export type Henvisning = Kildebelagt & {
  id: string;
  til: string; // fx "Røntgen", "Fysioterapi", "Ortopædkirurgi", "Akut"
  kriterier: string;
  hast?: "akut" | "subakut" | "elektiv";
  gyldighed: "national" | "Region Hovedstaden";
  gaelderFor?: string[]; // differentialdiagnose-id'er, henvisningen hører til; udeladt = generelt
  // Diagnoser, hvor henvisningen foreslås – men kun når foreslaaHvis passer med lægens fund.
  // Uden foreslaaHvis foreslås henvisningen aldrig automatisk; den vises med sine kriterier.
  forslagVed?: string[];
  foreslaaHvis?: Betingelse[][];
  // Valgfri: punktet foreslås ikke, hvis en af grupperne passer (fx "hold dig aktiv" ved betydende parese).
  // Skjuler aldrig punktet. Ubesvaret spærrer ikke.
  medmindre?: Betingelse[][];
  notat: string; // sætning til P, hvis lægen krydser den af
};

/**
 * En kildebelagt klinisk score (fx Centor), som Cortex tæller ud fra lægens svar. Kriterier og
 * handlingstrin er kildens egne; Cortex lægger kun point sammen. Kilder, der definerer et
 * kriterium forskelligt (fx feber-tærsklen), er hver sin variant, og alle varianter vises.
 */
export type ScoreKriterium = {
  label: string;
  // Point gives, hvis mindst én gruppe passer. Kriteriet er vurderet, når feltet er besvaret.
  hvis: Betingelse[][];
  // Valgfri: intet point, hvis en af grupperne passer – fx "fravær af hoste" i et flervalgsfelt,
  // hvor hoste kan være valgt sammen med snue.
  medmindre?: Betingelse[][];
  felt: string; // feltet, der afgør, om kriteriet er vurderet
};

export type ScoreVariant = {
  id: string;
  navn: string; // kort, fx "DSAM ≥ 38 °C"
  kilder: string[];
  kriterier: ScoreKriterium[];
};

export type Score = Kildebelagt & {
  navn: string; // fx "Centor"
  notatAfsnit: string; // overskriften i notatet, scoren skrives under (fx "O"), når alle kriterier er vurderet
  varianter: ScoreVariant[];
  // Kildens handling ved hvert pointinterval (begge grænser med).
  trin: { fra: number; til: number; tekst: string }[];
};

/**
 * Det typiske, ukomplicerede forløb (tast S). Fundene er forslag: de vises markeret i felterne og kommer
 * først i notatet, når lægen godkender dem samlet (tast G). Regionens rene røde flag-felter
 * og fund, der fremhæver et rødt flag, må aldrig stå her (testen fejler).
 */
export type Standardforloeb = { navn: string; fund: Svar };

export type Region = {
  id: string;
  navn: string;
  standardforloeb?: Standardforloeb;
  grupper: FeltGruppe[]; // indtastning: rækkefølgen på skærmen
  notat: NotatAfsnit[]; // notatskabelon: rækkefølge og overskrifter i notatet
  kilder: Kilde[];
  roedeFlag: RoedtFlag[];
  differentialdiagnoser: Differentialdiagnose[];
  behandling: Behandling[];
  henvisning: Henvisning[];
  score?: Score; // valgfri kildebelagt score (fx Centor i hals)
};

/** Lægens valg i den aktuelle konsultation. Findes kun i hukommelsen. */
export type Svar = Record<string, string | string[]>;
