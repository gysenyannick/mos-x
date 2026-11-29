/**
 * De kennisbank: eerlijke antwoorden op de vragen die we elke dag krijgen.
 * Elk artikel beantwoordt één vraag, begint met een kort antwoord en verwijst op een natuurlijke manier naar de juiste dienst.
 */

/** Zet op false om de kennisbank offline te halen (links, sitemap en pagina's). */
export const KENNISBANK_ONLINE = true;

/** Datum waarop de artikels gepubliceerd en voor het laatst nagekeken zijn. */
export const KENNISBANK_DATUM = "2026-11-29";

export type Categorie = "dakreiniging" | "dakcoating" | "hydrofuge" | "onderhoud" | "prijzen";

export type Sectie = { kop: string; tekst: string[]; lijst?: string[] };

export type Artikel = {
  slug: string;
  categorie: Categorie;
  titel: string;
  /** Titel voor Google, zonder " | MOS-X" (dat komt er vanzelf bij). */
  seoTitel: string;
  /** Korte samenvatting voor de kaart en de omschrijving in Google. */
  omschrijving: string;
  /** Het directe antwoord op de vraag, bovenaan het artikel. */
  kortAntwoord: string;
  beeld: string;
  beeldAlt: string;
  secties: Sectie[];
  faq?: { q: string; a: string }[];
  verwant: string[];
  /** Externe bronnen waarop het artikel steunt. */
  bronnen?: { naam: string; url: string }[];
};

export const CATEGORIEEN: { id: Categorie; naam: string; dienst: { naam: string; href: string; tekst: string } }[] = [
  { id: "dakreiniging", naam: "Dakreiniging", dienst: { naam: "Dakreiniging", href: "/diensten/dakontmossing", tekst: "Mos, algen en vuil weg, met een antimosbehandeling inbegrepen." } },
  { id: "dakcoating", naam: "Dakcoating", dienst: { naam: "MOS\u2011MAX dakcoating", href: "/diensten/dakcoating", tekst: "Een nieuwe beschermlaag en kleur voor je dak, met tot 10 jaar garantie." } },
  { id: "hydrofuge", naam: "Hydrofuge", dienst: { naam: "MOS\u2011PLUS hydrofuge", href: "/diensten/hydrofuge", tekst: "Kleurloos en waterafstotend, voor nieuwere daken in goede staat." } },
  { id: "onderhoud", naam: "Dakonderhoud", dienst: { naam: "MOS\u2011CARE onderhoudsplan", href: "/diensten/onderhoudsplan", tekst: "We volgen je dak op en houden het jaar na jaar verzorgd." } },
  { id: "prijzen", naam: "Prijzen", dienst: { naam: "Bereken je richtprijs", href: "/#calculator", tekst: "In 60 seconden weet je in welke orde van grootte je moet denken." } },
];

export const ARTIKELS: Artikel[] = [
  // ── Dakreiniging ─────────────────────────────────────────────────────────
  {
    slug: "is-mos-schadelijk-voor-je-dak",
    categorie: "dakreiniging",
    titel: "Is mos op je dak schadelijk?",
    seoTitel: "Is mos op je dak schadelijk? Dit zijn de gevolgen",
    omschrijving: "Ontdek wanneer mos een probleem vormt en wanneer ingrijpen nodig is.",
    kortAntwoord: "Ja, op termijn wel. Mos maakt zelf geen gat in je dak, maar het werkt als een spons: het houdt water vast tegen je pannen. Bij vorst zet dat water uit, waardoor pannen sneller verweren en barsten. Daarnaast verstopt los mos je dakgoten.",
    beeld: "/images/IMG_4493.JPEG",
    beeldAlt: "Mos tussen de dakpannen van een woning",
    secties: [
      {
        kop: "Mos houdt vocht vast",
        tekst: [
          "Mos neemt regenwater op en geeft het heel traag weer af. Daardoor blijven je pannen veel langer nat dan nodig. Een dak dat nooit goed opdroogt, verweert sneller: het oppervlak wordt poreus en neemt nog meer water op.",
        ],
      },
      {
        kop: "Vorstschade",
        tekst: [
          "Water dat in de pannen trekt, zet uit wanneer het vriest. Elke winter ontstaan zo kleine scheurtjes. Na een paar jaar kunnen pannen afschilferen of barsten, en dan kan er water onder je dak lopen.",
        ],
      },
      {
        kop: "Water dat onder de pannen loopt",
        tekst: [
          "Dikke moskussens tussen de pannen kunnen het regenwater tegenhouden of opzij duwen. Bij hevige regen loopt het water dan niet meer netjes naar de goot, maar zoekt het een weg onder de pannen. Zo ontstaan vochtplekken.",
        ],
      },
      {
        kop: "Verstopte dakgoten",
        tekst: [
          "Mos komt los bij regen en wind en spoelt in je dakgoten en afvoeren. Die raken verstopt, waardoor het water over de rand loopt, langs je gevel naar beneden. Ook op je oprit en terras vind je dan losse mosbolletjes.",
        ],
      },
      {
        kop: "Wanneer moet je ingrijpen?",
        tekst: ["Een paar plukjes mos zijn geen reden tot paniek. Het is wel tijd om iets te doen als je dit ziet:"],
        lijst: [
          "dikke groene kussentjes tussen of op de pannen;",
          "een groene of zwarte waas over een groot deel van het dak;",
          "geregeld mos in je dakgoot of op je oprit;",
          "een dakgoot die overloopt bij hevige regen.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Hoe vroeger je ingrijpt, hoe kleiner de kans op schade aan de pannen zelf. Een dakreiniging haalt het mos weg, en de antimosbehandeling die erbij inbegrepen is, remt nieuwe groei af. Bij een gratis plaatsbezoek bekijken we of je dak daarna nog een extra behandeling nodig heeft.",
        ],
      },
    ],
    faq: [
      { q: "Kan mos mijn dak laten lekken?", a: "Mos zelf maakt geen gat in je dak, maar het houdt water vast en kan het onder de pannen duwen. Samen met vorstschade aan poreuze pannen kan dat op termijn tot vochtproblemen leiden." },
      { q: "Verdwijnt mos in de zomer vanzelf?", a: "Nee. In droge periodes wordt mos bruin en lijkt het dood, maar zodra het weer regent, groeit het gewoon verder." },
    ],
    verwant: ["waarom-groeit-er-mos-op-mijn-dak", "wat-is-een-antimosbehandeling", "hoe-vaak-dak-ontmossen"],
  },
  {
    slug: "beschadigt-hogedrukreiniger-dakpannen",
    categorie: "dakreiniging",
    titel: "Beschadigt een hogedrukreiniger je dakpannen?",
    seoTitel: "Beschadigt een hogedrukreiniger je dakpannen?",
    omschrijving: "Waarom te veel druk meer kapot maakt dan je denkt, en hoe een dak wel veilig gereinigd wordt.",
    kortAntwoord: "Dat kan, als de druk niet afgestemd is op je dak. Met te hoge druk spuit je de toplaag van je pannen weg en duw je water onder het dak. Je dak ziet er even proper uit, maar wordt sneller weer groen. Met de juiste druk, spuitkop en techniek blijven je pannen heel.",
    beeld: "/images/calc-antimos-schuim.webp",
    beeldAlt: "Dak tijdens een professionele reiniging",
    secties: [
      {
        kop: "Wat te veel druk doet",
        tekst: [
          "Elke dakpan heeft een beschermend oppervlak. Een harde straal haalt niet alleen mos weg, maar ook een deel van dat oppervlak. De pan wordt ruwer en neemt meer water op, en net daar hecht nieuw mos zich graag op.",
          "Een verkeerde hoek is even riskant: spuit je van onder naar boven, dan duw je water onder de pannen en in het onderdak.",
        ],
      },
      {
        kop: "Elk daktype vraagt een andere aanpak",
        tekst: [],
        lijst: [
          "Betonpannen: het oppervlak slijt mee weg. We reinigen ze daarom nooit zonder het dak achteraf te behandelen.",
          "Keramische pannen: kunnen goed tegen een reiniging, met de juiste druk en spuitkop.",
          "Leien: altijd voorzichtig en met lage druk, zodat ze niet beschadigen of verschuiven.",
          "Metalen daken: kunnen goed tegen een reiniging, maar vragen een ander middel dan dakpannen.",
        ],
      },
      {
        kop: "Een dikke laag mos? Eerst mechanisch",
        tekst: [
          "Zit er een dikke laag mos op je dak, dan verwijderen we het mos eerst mechanisch. Zo hoeft de reiniging daarna niet met extreem hoge druk te gebeuren.",
        ],
      },
      {
        kop: "Zelf doen met een gehuurde hogedrukreiniger?",
        tekst: [
          "Dat kan, maar met een gewone hogedrukreiniger beschadig je makkelijk je pannen. Bovendien sta je op een nat, glad dak zonder beveiliging. En zonder behandeling achteraf komt het mos snel terug.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Laat de druk afstemmen op het materiaal, de leeftijd en de staat van je dak. Wij werken nooit met extreem hoge druk en nooit met agressieve producten zoals bleekwater, javel of chloor. Gebroken pannen vervangen we meteen.",
        ],
      },
    ],
    verwant: ["goedkope-dakreiniging-duurder", "wat-is-een-antimosbehandeling", "versleten-dakpannen-herkennen"],
  },
  {
    slug: "hoe-vaak-dak-ontmossen",
    categorie: "dakreiniging",
    titel: "Hoe vaak moet je een dak ontmossen?",
    seoTitel: "Hoe vaak moet je je dak ontmossen?",
    omschrijving: "Hoe vaak je dak een reiniging nodig heeft, hangt af van de ligging en het type dak.",
    kortAntwoord: "Gemiddeld volstaat een professionele reiniging om de 7 à 10 jaar. Een dak met veel schaduw, bomen of vocht vervuilt sneller. Een controle om de 2 à 3 jaar helpt om beginnend mos op tijd te zien.",
    beeld: "/images/7.JPEG",
    beeldAlt: "Dak met pannen omringd door bomen",
    secties: [
      {
        kop: "Waar het van afhangt",
        tekst: [],
        lijst: [
          "Schaduw: een dak onder bomen of op het noorden droogt trager op en krijgt sneller weer mos.",
          "Bomen in de buurt: bladeren en sporen komen sneller op je dak terecht.",
          "De staat van je pannen: poreuze pannen nemen meer vocht op.",
          "De behandeling na de reiniging: met een antimosbehandeling blijft je dak een stuk langer proper.",
        ],
      },
      {
        kop: "Liever voorkomen dan opnieuw reinigen",
        tekst: [
          "De slimste aanpak is je dak na de reiniging proper te houden, zodat er nooit meer een dikke laag mos groeit. Wie op tijd een nieuwe antimosbehandeling laat aanbrengen, hoeft veel minder vaak een volledige reiniging te laten doen.",
        ],
      },
      {
        kop: "Een extra behandeling rekt het op",
        tekst: [
          "Een antimosbehandeling remt nieuwe groei af, maar maakt je pannen niet waterafstotend. Wil je dat je dak langer droog en proper blijft, dan kan een hydrofuge (MOS-PLUS) of een dakcoating (MOS-MAX) na de reiniging. Welke van de twee past, hangt af van de leeftijd en de staat van je dak.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Kijk elk voorjaar even naar je dak en je dakgoten. Met het MOS-CARE onderhoudsplan volgen wij dat voor je op: we behandelen je dak preventief tegen mos en controleren meteen je hele dak.",
        ],
      },
    ],
    verwant: ["dak-langer-proper-houden", "beste-seizoen-dakreiniging", "wat-is-een-antimosbehandeling"],
  },
  {
    slug: "wat-is-een-antimosbehandeling",
    categorie: "dakreiniging",
    titel: "Wat is een antimosbehandeling?",
    seoTitel: "Wat is een antimosbehandeling voor je dak?",
    omschrijving: "Wat een antimosbehandeling doet, wat ze niet doet, en waarom ze na elke dakreiniging hoort.",
    kortAntwoord: "Een antimosbehandeling is een preventieve behandeling die nieuwe groei van mos en algen afremt. Na het reinigen wordt een biologisch afbreekbaar middel op je dakpannen aangebracht. Het doodt de laatste sporen die na de reiniging achterblijven, zodat je dak een stuk langer proper blijft.",
    beeld: "/images/Antimos op dak.jpg",
    beeldAlt: "Antimosbehandeling wordt op een dak aangebracht",
    secties: [
      {
        kop: "Waarom na de reiniging?",
        tekst: [
          "Een reiniging haalt het zichtbare mos weg, maar de sporen blijven zitten. Zonder behandeling erna komt het mos snel terug. Op een proper dak raakt het middel de pannen rechtstreeks, en daar werkt het het best. Op een dikke laag mos heeft het weinig effect.",
        ],
      },
      {
        kop: "Wat het niet doet",
        tekst: [
          "Het middel is kleurloos, dus je dak verandert niet van uitzicht. Het maakt je pannen wel niet waterafstotend en geeft geen nieuwe beschermlaag. Daarvoor zijn er MOS-PLUS (een kleurloze hydrofuge) en MOS-MAX (een dakcoating).",
        ],
      },
      {
        kop: "Geen bleekwater of chloor",
        tekst: [
          "Bleekwater, javel en chloorproducten lijken snel te werken, maar ze kunnen je pannen verkleuren, je dakgoten aantasten en schade toebrengen aan je planten en tuin. Wij werken nooit met zulke agressieve producten.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Laat een dak nooit reinigen zonder antimosbehandeling erna. Bij onze dakreiniging zit ze altijd inbegrepen. Wil je je dak daarna proper houden, dan kan de behandeling op tijd herhaald worden.",
        ],
      },
    ],
    faq: [
      { q: "Verandert mijn dak van kleur door een antimosbehandeling?", a: "Nee. Het middel is kleurloos. Je dak houdt zijn uitzicht." },
      { q: "Is een antimosbehandeling hetzelfde als een hydrofuge?", a: "Nee. Een antimosbehandeling remt nieuwe groei van mos en algen af. Een hydrofuge maakt je pannen waterafstotend. Het zijn twee verschillende behandelingen." },
    ],
    verwant: ["hoe-vaak-dak-ontmossen", "wat-is-hydrofuge", "is-mos-schadelijk-voor-je-dak"],
  },
  {
    slug: "beste-seizoen-dakreiniging",
    categorie: "dakreiniging",
    titel: "Wat is het beste seizoen voor dakreiniging?",
    seoTitel: "Wat is het beste seizoen om je dak te reinigen?",
    omschrijving: "In welk seizoen laat je je dak het best reinigen, en wanneer wacht je beter even?",
    kortAntwoord: "De lente en de herfst zijn ideaal: het is niet te warm, en er zijn genoeg droge dagen. In de zomer kan het ook, zolang het niet te heet is. Bij vorst reinigen we niet, omdat het water dan op het dak bevriest.",
    beeld: "/images/4.jpg",
    beeldAlt: "Hoogwerker van MOS-X bij een woning",
    secties: [
      {
        kop: "Waarom droog weer belangrijk is",
        tekst: [
          "Na de reiniging heeft de antimosbehandeling een paar droge dagen nodig om goed in te werken. Voor een hydrofuge of een coating is het nog belangrijker: die brengen we enkel aan op een volledig droog dak. Afbladderen van een coating komt bijna altijd door werken bij slecht weer.",
        ],
      },
      {
        kop: "Per seizoen",
        tekst: [],
        lijst: [
          "Lente: ideaal, met genoeg droge dagen en geen hitte.",
          "Zomer: kan prima, behalve op heel hete dagen.",
          "Herfst: ideaal, voor de vorst invalt.",
          "Winter: enkel op zachte, droge dagen. Bij vorst werken we niet.",
        ],
      },
      {
        kop: "Signalen dat het tijd is",
        tekst: [],
        lijst: [
          "Je ziet groene kussentjes tussen of op de pannen.",
          "Je dak heeft een groene of zwarte waas gekregen.",
          "Je vindt geregeld mos in je dakgoten of op je oprit.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "In de lente en de herfst is de vraag het grootst. Wil je op een bepaald moment geholpen worden, vraag dan tijdig een gratis plaatsbezoek aan. Dan plannen we samen een moment dat past.",
        ],
      },
    ],
    verwant: ["hoe-vaak-dak-ontmossen", "is-mos-schadelijk-voor-je-dak", "kan-dakcoating-afbladderen"],
  },

  // ── Dakcoating ───────────────────────────────────────────────────────────
  {
    slug: "is-dakcoating-zijn-geld-waard",
    categorie: "dakcoating",
    titel: "Is dakcoating zijn geld waard?",
    seoTitel: "Is een dakcoating zijn geld waard?",
    omschrijving: "Wanneer is coaten een verstandige investering en wanneer niet?",
    kortAntwoord: "Ja, als je pannen poreus of verkleurd zijn maar de pannen zelf en het onderdak nog in orde zijn. Dan geeft een coating je dak een nieuwe beschermlaag en kleur, voor een fractie van de prijs van een nieuw dak. Zijn je pannen gebarsten of lekt je dak op veel plaatsen, dan heeft coaten geen zin.",
    beeld: "/images/IMG_4584 Vooraanzicht dakcoating.JPEG",
    beeldAlt: "Woning met een vernieuwd, gecoat dak",
    secties: [
      {
        kop: "Wat je ervoor terugkrijgt",
        tekst: [],
        lijst: [
          "Een dichte beschermlaag: water loopt af in plaats van in de pan te trekken.",
          "Minder vorstschade, omdat er geen water meer in de pan bevriest.",
          "Een dak dat langer proper blijft, omdat mos minder vat krijgt.",
          "Een egale, nieuwe kleur. Je kiest uit zeven kleuren.",
          "Je stelt een nieuw dak uit, of vermijdt het helemaal.",
        ],
      },
      {
        kop: "Wanneer is dakcoating interessant?",
        tekst: [
          "Bij betonpannen en kunstleien die hun beschermlaag verloren hebben. Je ziet het aan een doffe, vlekkerige kleur en pannen die na regen lang donker en nat blijven. Zijn de pannen nog stevig en is het onderdak in orde, dan haal je met een coating het meeste uit je bestaande dak.",
        ],
      },
      {
        kop: "Wanneer is dakcoating geen goede keuze?",
        tekst: [],
        lijst: [
          "Veel pannen zijn gebarsten of brokkelen af.",
          "Het dak lekt op meerdere plaatsen of het onderdak is versleten.",
          "Je dak is nog vrij nieuw: dan is een hydrofuge (MOS-PLUS) vaak voldoende en goedkoper.",
          "Je dak bevat asbest: dat mag niet gereinigd of gecoat worden.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Laat je dak eerst bekijken. Bij de gratis dakinspectie zeggen we eerlijk of coaten nog zin heeft, of dat een reiniging of MOS-PLUS volstaat. We raden aan wat echt nodig is, niet het duurste.",
        ],
      },
    ],
    verwant: ["dakcoating-of-nieuwe-dakpannen", "hoelang-gaat-dakcoating-mee", "wat-kost-een-dakcoating"],
  },
  {
    slug: "hoelang-gaat-dakcoating-mee",
    categorie: "dakcoating",
    titel: "Hoelang gaat een dakcoating mee?",
    seoTitel: "Hoelang gaat een dakcoating mee?",
    omschrijving: "Wat je mag verwachten van een dakcoating, en waar de levensduur van afhangt.",
    kortAntwoord: "Een goed aangebrachte coating laat je dak tot 15 jaar langer meegaan. Op onze MOS-MAX-coating krijg je 10 jaar garantie op de hechting: de coating blijft aan je pannen hechten en bladert niet af. Hoelang het precies duurt, hangt vooral af van de voorbereiding en de staat van je dak.",
    beeld: "/images/IMG_4581 achteraanzicht coating.JPEG",
    beeldAlt: "Achterzijde van een woning met een gecoat dak",
    secties: [
      {
        kop: "Waar de levensduur van afhangt",
        tekst: [],
        lijst: [
          "De voorbereiding: een coating hecht enkel op een grondig gereinigd dak.",
          "Het weer bij het aanbrengen: we coaten enkel als het droog is.",
          "De staat van de pannen: op stevige pannen houdt een coating veel langer dan op pannen die al afbrokkelen.",
          "De ligging: een dak met veel schaduw en bomen krijgt het harder te verduren.",
        ],
      },
      {
        kop: "Wat de garantie wel en niet dekt",
        tekst: [
          "Ter vergelijking: in de sector rekent men voor een goed aangebrachte dakcoating gemiddeld op 10 à 15 jaar. De 10 jaar garantie gaat over de hechting: de coating blijft aan je pannen hechten en bladert niet af. Een kleur die door zon en weer wat verbleekt, valt daar niet onder. Dat is normale veroudering, net zoals bij elk buitenmateriaal.",
        ],
      },
      {
        kop: "Wat je zelf kunt doen",
        tekst: [
          "Houd je dakgoten vrij, snoei takken die over het dak hangen en laat je dak af en toe nakijken. Kleine aandachtspunten zijn zo snel opgelost, voor ze groter worden.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Coat op het juiste moment: wanneer je pannen hun beschermlaag verloren hebben, maar nog stevig zijn. Wacht je te lang, dan valt er minder te redden.",
        ],
      },
    ],
    verwant: ["kan-dakcoating-afbladderen", "is-dakcoating-zijn-geld-waard", "welke-dakpannen-kun-je-coaten"],
    bronnen: [
      { naam: "Homedeal, hoe lang gaan dakpannen mee?", url: "https://www.homedeal.nl/inspiratie/hoe-lang-gaan-dakpannen-mee" },
      { naam: "Bobex, waarom dakpannen coaten?", url: "https://www.bobex.be/ontmossen-daken/over-dak-ontmossen-en-coaten" },
    ],
  },
  {
    slug: "kan-dakcoating-afbladderen",
    categorie: "dakcoating",
    titel: "Kan een dakcoating afbladderen?",
    seoTitel: "Kan een dakcoating afbladderen? Zo voorkom je het",
    omschrijving: "Waarom een coating soms loskomt, en wat er nodig is om dat te voorkomen.",
    kortAntwoord: "Een dakcoating is geen gewone verf, maar ja, ze kan afbladderen als ze slecht wordt aangebracht. Dat komt bijna altijd door een slechte voorbereiding of werken bij slecht weer. Met een grondige reiniging, een primer en enkel coaten bij droog weer houdt een coating jarenlang.",
    beeld: "/images/calc-coating-spuiten.webp",
    beeldAlt: "Dakcoating wordt op een dak gespoten",
    secties: [
      {
        kop: "De oorzaken van afbladderen",
        tekst: [],
        lijst: [
          "Het dak was niet grondig gereinigd: de coating hecht op vuil in plaats van op de pan.",
          "Er werd gecoat op een vochtig dak of net voor regen.",
          "Er werd geen primer gebruikt.",
          "De pannen waren te ver aangetast: poreus, gebarsten of afbrokkelend.",
          "Vocht van onder het dak duwt de coating los.",
        ],
      },
      {
        kop: "Hoe wij het voorkomen",
        tekst: [
          "We starten met een controle van je dak: de pannen, de nokken en de goten. Is je dak geschikt, dan reinigen we het eerst onder aangepaste druk, herstellen we kleine schade en brengen we daarna een primer en twee lagen coating aan. Dat doen we enkel als het droog is.",
        ],
      },
      {
        kop: "En als het toch gebeurt?",
        tekst: [
          "Op onze MOS-MAX-coating krijg je 10 jaar garantie op de hechting. Bladert de coating af door de werken, dan valt dat onder de garantie. Schade door storm, vallende takken of het betreden van het dak valt daar niet onder.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Vraag bij elke offerte hoe het dak voorbereid wordt, of er een primer gebruikt wordt en hoeveel lagen er komen. Daar zit het verschil tussen een coating die jaren meegaat en een die na een paar seizoenen loskomt.",
        ],
      },
    ],
    verwant: ["hoelang-gaat-dakcoating-mee", "waarom-verschillen-offertes-dakreiniging", "beste-seizoen-dakreiniging"],
  },
  {
    slug: "dakcoating-of-nieuwe-dakpannen",
    categorie: "dakcoating",
    titel: "Dakcoating of nieuwe dakpannen?",
    seoTitel: "Dakcoating of nieuwe dakpannen? Zo maak je de juiste keuze",
    omschrijving: "Wanneer een coating volstaat en wanneer een nieuw dak toch beter is.",
    kortAntwoord: "Zijn je pannen nog stevig en is het onderdak in orde, dan is een coating meestal de slimste keuze: je dak krijgt een nieuwe beschermlaag en kleur voor een fractie van de prijs. Zijn veel pannen gebarsten, lekt het dak op meerdere plaatsen of bevat het asbest, dan is een nieuw dak beter.",
    beeld: "/images/Na bevel.jpg",
    beeldAlt: "Woning met een gecoat dak in antraciet",
    secties: [
      {
        kop: "Wanneer een coating volstaat",
        tekst: [],
        lijst: [
          "Je pannen zijn poreus, verkleurd of dof, maar nog heel.",
          "De dakconstructie, het onderdak en de isolatie zijn in orde.",
          "Er zijn geen grote lekken.",
        ],
      },
      {
        kop: "Wanneer een nieuw dak beter is",
        tekst: [],
        lijst: [
          "Veel pannen zijn gebarsten of brokkelen af.",
          "Het dak lekt op meerdere plaatsen of de dakconstructie is aangetast.",
          "Je wilt je dak ook isoleren of de structuur aanpassen.",
          "Het dak bevat asbest.",
        ],
      },
      {
        kop: "Het verschil in kost en werk",
        tekst: [
          "Voor een nieuw dak betaal je nieuwe pannen, latten, folie, stellingen en vaak weken werk. Bij een coating houden we je bestaande dak en geven we het een nieuwe beschermlaag. Dat is meestal in 1 dag klaar en kost maar een deel van een nieuw dak. Bovendien spaar je het milieu: geen nieuwe materialen en geen berg bouwafval.",
        ],
      },
      {
        kop: "Een paar pannen zelf vervangen?",
        tekst: [
          "Een paar kapotte pannen vervangen kan, en dat doen we bij kleine herstellingen gewoon mee. Maar nieuwe pannen tussen oude zie je meteen, en de rest van je dak blijft verweren. Een coating pakt het hele dak in één keer aan.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Een groen dak hoeft niet vervangen te worden. Mos groeit op het oppervlak, niet door de pan heen. Bij de gratis dakinspectie kijken we hoe je dak er echt aan toe is en zeggen we eerlijk welke oplossing past.",
        ],
      },
    ],
    verwant: ["is-dakcoating-zijn-geld-waard", "versleten-dakpannen-herkennen", "wat-kost-een-dakcoating"],
  },
  {
    slug: "welke-dakpannen-kun-je-coaten",
    categorie: "dakcoating",
    titel: "Welke dakpannen kun je coaten?",
    seoTitel: "Welke dakpannen en leien kun je coaten?",
    omschrijving: "Voor welke daktypes een coating zinvol is, en wanneer een andere behandeling beter past.",
    kortAntwoord: "Een coating is vooral zinvol op betonpannen en kunstleien die hun beschermlaag verloren hebben. Ook natuurleien kunnen we na een voorzichtige reiniging coaten. Op keramische pannen volstaat vaak een reiniging met antimosbehandeling, eventueel met MOS-PLUS. Asbesthoudende daken coaten we nooit.",
    beeld: "/images/Betonpannen.jpg",
    beeldAlt: "Dak met betonpannen",
    secties: [
      {
        kop: "Betonpannen",
        tekst: [
          "Het beschermende oppervlak van betonpannen slijt over de jaren weg. Het beton eronder is ruw en neemt water op. Een coating sluit de pannen opnieuw af en geeft ze hun kleur terug. Dit is het daktype waar een coating het meeste verschil maakt.",
        ],
      },
      {
        kop: "Kunstleien en natuurleien",
        tekst: [
          "Kunstleien verliezen na zo'n vijftien jaar hun fabriekscoating, en net dan rekt een nieuwe coating hun levensduur. Leien reinigen we altijd voorzichtig, met lage druk, zodat ze niet beschadigen of verschuiven. Daarna geeft de coating ze opnieuw een dichte beschermlaag en een egale kleur.",
          "Let op: kunstleien van vóór 1998 kunnen asbest bevatten. Die controleren we altijd eerst.",
        ],
      },
      {
        kop: "Keramische pannen en tegelpannen",
        tekst: [
          "Gebakken pannen zijn een duurzaam materiaal. Daar volstaat een grondige reiniging met antimosbehandeling vaak. Wil je extra bescherming, dan neemt een ongeglazuurde keramische pan MOS-PLUS goed op. Geglazuurde pannen nemen niets op. Oudere tegelpannen of tegelpannen in beton kunnen wel gecoat worden.",
        ],
      },
      {
        kop: "Metalen daken",
        tekst: [
          "Stalen en plaatmetalen daken kunnen goed tegen een reiniging. Een grondige wasbeurt is daar op zich al goed onderhoud.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Twijfel je wat er op je dak ligt of wat het nodig heeft? Bij de gratis dakinspectie kijken we het na. Met de dakkleur-tool op onze homepage zie je vooraf hoe je dak eruitziet in een nieuwe kleur.",
        ],
      },
    ],
    verwant: ["betonpannen-of-keramische-dakpannen", "asbestleien-herkennen", "is-dakcoating-zijn-geld-waard"],
  },

  // ── Hydrofuge ────────────────────────────────────────────────────────────
  {
    slug: "wat-is-hydrofuge",
    categorie: "hydrofuge",
    titel: "Wat is hydrofuge?",
    seoTitel: "Wat is hydrofuge voor je dak?",
    omschrijving: "Een kleurloze behandeling die je dakpannen waterafstotend maakt. Zo werkt het.",
    kortAntwoord: "Hydrofuge is een dun, kleurloos middel dat in de bovenste millimeters van je dakpannen trekt en ze waterafstotend maakt. Het water parelt af in plaats van in de pan te trekken. Daardoor krijgen mos en algen minder kans en vermindert het risico op vorstschade. Je dak houdt zijn originele kleur.",
    beeld: "/images/mos-plus-hero.webp",
    beeldAlt: "Waterdruppels parelen af op een behandelde dakpan",
    secties: [
      {
        kop: "Waarom je pannen water opnemen",
        tekst: [
          "Na verloop van tijd slijt de toplaag van een dakpan en begint de pan water op te nemen in plaats van het te laten aflopen. Een vochtige pan is een voedingsbodem voor mos, algen en korstmos. In de winter bevriest het water en zet het uit in de poriën. Het is die vorst die de pan uiteindelijk afbreekt.",
        ],
      },
      {
        kop: "Wat hydrofuge doet",
        tekst: [
          "Hydrofuge legt geen nieuwe laag óp je pannen, maar trekt erin. De poriën blijven open, maar stoten water af. Zo blijft de pan droog, ook in de winter.",
        ],
      },
      {
        kop: "Hoe het aangebracht wordt",
        tekst: [],
        lijst: [
          "Eerst een grondige dakreiniging met lage druk.",
          "Wachten tot het dak volledig droog is.",
          "De hydrofuge in één laag aanbrengen.",
        ],
      },
      {
        kop: "Voor welke daken?",
        tekst: [
          "Voor nieuwere daken, meestal vijf tot tien jaar oud, waarvan de pannen nog een stevig oppervlak hebben. Ook ongeglazuurde keramische pannen en tegelpannen nemen het goed op. Geglazuurde pannen nemen niets op.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Heb je een vrij nieuw dak met wat mos? Dan is MOS-PLUS vaak de slimste keuze: de dakreiniging zit erbij, je krijgt 5 jaar garantie op de werking en je dak houdt zijn uitzicht.",
        ],
      },
    ],
    faq: [
      { q: "Verandert mijn dak van kleur door hydrofuge?", a: "Nee. Het middel is kleurloos. Je dak houdt zijn originele kleur en uitzicht, ook als je meerkleurige pannen hebt." },
      { q: "Is impregneren hetzelfde als hydrofuge?", a: "Ja. Met impregneren bedoelt men het aanbrengen van een hydrofuge: een middel dat in de pan trekt en ze waterafstotend maakt." },
    ],
    verwant: ["hydrofuge-of-dakcoating", "hoelang-werkt-hydrofuge", "wanneer-heeft-impregneren-geen-zin"],
  },
  {
    slug: "hydrofuge-of-dakcoating",
    categorie: "hydrofuge",
    titel: "Hydrofuge of dakcoating: wat is het verschil?",
    seoTitel: "Hydrofuge of dakcoating: wat is het verschil?",
    omschrijving: "Twee behandelingen, twee soorten daken. Zo weet je welke bij jouw dak past.",
    kortAntwoord: "Een hydrofuge (MOS-PLUS) trekt in de pan en maakt ze waterafstotend, zonder nieuwe laag en zonder kleur. Een dakcoating (MOS-MAX) legt een nieuwe, dichte beschermlaag óp de pan en geeft je dak een nieuwe kleur. Hydrofuge is goedkoper en ideaal voor nieuwere daken. Een coating gaat langer mee en is de keuze voor oudere daken waarvan de beschermlaag versleten is.",
    beeld: "/images/hydrofuge-poster.jpg",
    beeldAlt: "Water op een dakpan die deels met hydrofuge behandeld is",
    secties: [
      {
        kop: "Het verschil op een rij",
        tekst: [],
        lijst: [
          "Werking: hydrofuge trekt in de pan, een coating vormt een nieuwe laag erop.",
          "Uitzicht: hydrofuge is kleurloos, een coating geeft een nieuwe kleur (zeven kleuren).",
          "Levensduur: hydrofuge gaat 5 à 7 jaar mee, een coating laat je dak tot 15 jaar langer meegaan.",
          "Garantie: 5 jaar op de werking van MOS-PLUS, 10 jaar op de hechting van MOS-MAX.",
          "Prijs: MOS-PLUS kost minder dan een MOS-MAX-coating op hetzelfde dak.",
        ],
      },
      {
        kop: "Wanneer kies je hydrofuge?",
        tekst: [
          "Als je dak vijf tot tien jaar oud is en de beschermende fabriekslaag op de pan nog intact is. Ook als je het uitzicht van je dak wil behouden, bijvoorbeeld met meerkleurige pannen of een tint die je mooi vindt.",
        ],
      },
      {
        kop: "Wanneer kies je een coating?",
        tekst: [
          "Als je dak ouder is maar nog structureel gezond, en de pannen hun beschermlaag verloren hebben. Een coating bouwt een volledig nieuw oppervlak op en gaat een stuk langer mee. Je dak ziet er daarna weer als nieuw uit.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "De leeftijd en de staat van je pannen beslissen, niet de prijs alleen. Bij het gratis plaatsbezoek bekijken we welke behandeling bij jouw dak past, en zeggen we het eerlijk als een gewone reiniging volstaat.",
        ],
      },
    ],
    verwant: ["wat-is-hydrofuge", "is-dakcoating-zijn-geld-waard", "wat-kost-hydrofuge"],
  },
  {
    slug: "wanneer-heeft-impregneren-geen-zin",
    categorie: "hydrofuge",
    titel: "Wanneer heeft impregneren geen zin?",
    seoTitel: "Wanneer heeft dakpannen impregneren geen zin?",
    omschrijving: "Impregneren is niet voor elk dak. In deze gevallen kies je beter iets anders.",
    kortAntwoord: "Impregneren heeft geen zin als het oppervlak van je pannen al versleten is: brokkelt het af tussen je vingers, dan is er niets meer om in te trekken. Ook bij veel gebarsten pannen, een slecht onderdak, zichtbare lekken of geglazuurde pannen helpt een hydrofuge niet.",
    beeld: "/images/waarom-2-barst.webp",
    beeldAlt: "Gebarsten dakpan",
    secties: [
      {
        kop: "Wanneer het niet werkt",
        tekst: [],
        lijst: [
          "Het oppervlak van de pan brokkelt af: er is geen stevige laag meer om te beschermen.",
          "Veel pannen zijn gebarsten: een hydrofuge dicht geen barsten.",
          "Het onderdak is slecht of het dak lekt: daar helpt geen enkele behandeling.",
          "Geglazuurde pannen: die nemen niets op, daar blijft het bij een antimosbehandeling.",
          "Asbesthoudende leien of platen: die mogen niet behandeld worden.",
        ],
      },
      {
        kop: "Wat dan wel?",
        tekst: [
          "Is je dak ouder maar nog structureel gezond, dan is een MOS-MAX-dakcoating meestal de betere keuze. Die bouwt een volledig nieuw oppervlak op en gaat een stuk langer mee. Zijn de pannen of het onderdak echt op, dan is een nieuw dak de eerlijke oplossing.",
        ],
      },
      {
        kop: "Wacht niet te lang",
        tekst: [
          "Hydrofuge werkt enkel zolang het oppervlak van de pan nog gezond is. Wacht je te lang, dan is dat oppervlak versleten en heb je een coating nodig, en die kost meer.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "We zeggen vaker nee dan mensen denken. Bij het plaatsbezoek kijken we of je dak geschikt is voor MOS-PLUS. Is het dat niet, dan weet je dat beter meteen.",
        ],
      },
    ],
    verwant: ["hydrofuge-of-dakcoating", "versleten-dakpannen-herkennen", "nadelen-van-hydrofuge"],
  },
  {
    slug: "hoelang-werkt-hydrofuge",
    categorie: "hydrofuge",
    titel: "Hoelang werkt hydrofuge?",
    seoTitel: "Hoelang werkt een hydrofuge op je dak?",
    omschrijving: "Hoelang je pannen waterafstotend blijven, en wat er daarna gebeurt.",
    kortAntwoord: "Op een dak in goede staat gaat een hydrofuge 5 à 7 jaar mee. Daarna verdwijnt de impregnatie geleidelijk uit de pan, en kun je de behandeling gewoon herhalen. Op MOS-PLUS krijg je 5 jaar garantie op de werking: je pannen blijven waterafstotend.",
    beeld: "/images/dak-antraciet-bestelwagen.webp",
    beeldAlt: "Woning met een behandeld dak",
    secties: [
      {
        kop: "Waarom het tijdelijk is",
        tekst: [
          "Een hydrofuge vormt geen nieuwe laag, maar zit in de bovenste millimeters van de pan. Zon, regen en vorst breken ze na verloop van tijd langzaam af. Daarom is het een tijdelijke bescherming, en geen definitieve.",
        ],
      },
      {
        kop: "Waar het van afhangt",
        tekst: [],
        lijst: [
          "De staat van de pan: op een stevig oppervlak werkt het het langst.",
          "De voorbereiding: het dak moet grondig gereinigd en volledig droog zijn.",
          "De ligging: veel schaduw en bomen betekenen een zwaardere belasting.",
        ],
      },
      {
        kop: "Hoe zie je dat het uitgewerkt is?",
        tekst: [
          "Kijk na een regenbui naar je dak. Parelt het water niet meer af en kleuren de pannen weer donker, dan trekt er opnieuw water in. Dat is het moment om de behandeling te herhalen.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Herhaal de behandeling zolang je pannen nog gezond zijn. Wordt je dak ouder en slijt de beschermlaag, dan is een coating op termijn de betere keuze.",
        ],
      },
    ],
    verwant: ["wat-is-hydrofuge", "nadelen-van-hydrofuge", "hoelang-gaat-dakcoating-mee"],
  },
  {
    slug: "nadelen-van-hydrofuge",
    categorie: "hydrofuge",
    titel: "Wat zijn de nadelen van hydrofuge?",
    seoTitel: "Wat zijn de nadelen van hydrofuge op je dak?",
    omschrijving: "Eerlijk over wat een hydrofuge niet kan, zodat je de juiste keuze maakt.",
    kortAntwoord: "Hydrofuge is tijdelijk: na 5 à 7 jaar moet je de behandeling herhalen. Het herstelt geen versleten pannen, geeft je dak geen nieuwe kleur en werkt niet op geglazuurde pannen. Voor nieuwere daken in goede staat is het wel een eenvoudige en betaalbare bescherming.",
    beeld: "/images/Keramische pannen.jpg",
    beeldAlt: "Dak met keramische dakpannen",
    secties: [
      {
        kop: "De nadelen op een rij",
        tekst: [],
        lijst: [
          "Tijdelijk: binnen vijf à zeven jaar verdwijnt de impregnatie uit de pan.",
          "Geen herstel: een versleten of afbrokkelend oppervlak wordt niet opnieuw opgebouwd.",
          "Geen nieuwe kleur: verkleurde of vlekkerige pannen blijven zoals ze zijn.",
          "Niet op elk dak: geglazuurde pannen nemen niets op.",
          "Afhankelijk van het weer: het dak moet volledig droog zijn bij het aanbrengen.",
        ],
      },
      {
        kop: "En de voordelen?",
        tekst: [
          "Je pannen blijven droog, waardoor mos en algen minder kans krijgen en het risico op vorstschade vermindert. Je dak houdt zijn originele uitzicht. En het kost minder dan een coating op hetzelfde dak.",
        ],
      },
      {
        kop: "Zelf doen?",
        tekst: [
          "Je kunt het middel kopen en zelf aanbrengen, maar het resultaat hangt af van de voorbereiding. Het dak moet eerst grondig gereinigd en volledig droog zijn, en het middel moet gelijkmatig aangebracht worden. Bovendien sta je op hoogte zonder beveiliging.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Kies hydrofuge voor wat het is: een goede, betaalbare bescherming voor een gezond dak. Is je dak al ouder, dan zeggen we je eerlijk dat een coating meer waarde geeft.",
        ],
      },
    ],
    verwant: ["hydrofuge-of-dakcoating", "wanneer-heeft-impregneren-geen-zin", "hoelang-werkt-hydrofuge"],
  },

  // ── Dakonderhoud en dakmaterialen ───────────────────────────────────────
  {
    slug: "versleten-dakpannen-herkennen",
    categorie: "onderhoud",
    titel: "Hoe herken je versleten dakpannen?",
    seoTitel: "Hoe herken je versleten dakpannen?",
    omschrijving: "Aan deze signalen zie je dat je pannen hun bescherming verloren hebben.",
    kortAntwoord: "Versleten dakpannen zijn dof en vlekkerig, blijven na regen lang donker en nat, en voelen ruw aan. Brokkelt het oppervlak af of zie je barsten, dan is de pan ver aangetast.",
    beeld: "/images/waarom-1-mos.webp",
    beeldAlt: "Verweerde dakpannen met mos",
    secties: [
      {
        kop: "De signalen",
        tekst: [],
        lijst: [
          "De kleur is dof, verbleekt of vlekkerig geworden.",
          "Na een regenbui blijven de pannen lang donker: ze nemen water op.",
          "Er groeit veel mos en algen, ook kort na een reiniging.",
          "Het oppervlak voelt ruw of zanderig aan.",
          "Bij betonpannen: zand of korreltjes in je dakgoot.",
          "Pannen schilferen af of vertonen barsten.",
        ],
      },
      {
        kop: "Hoe ver is het?",
        tekst: [
          "Bij betonpannen begint de beschermlaag uit de fabriek meestal na zo'n 15 à 20 jaar te slijten. Vanaf dan verbleekt de kleur en wordt het beton poreus.",
          "Zijn de pannen dof en nemen ze water op, maar zijn ze nog stevig? Dan kun je ze nog goed beschermen: met MOS-PLUS als het oppervlak nog intact is, met een MOS-MAX-coating als de beschermlaag weg is. Brokkelen ze af tussen je vingers of zijn veel pannen gebarsten, dan valt er weinig meer te redden.",
        ],
      },
      {
        kop: "Kijk veilig",
        tekst: [
          "Kruip niet zelf op het dak. Met een verrekijker vanaf de straat of vanuit een dakraam zie je al veel. Kijk ook in je dakgoot.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Twijfel je? Vraag een gratis dakinspectie aan. We bekijken je pannen, nokken en goten, en zeggen je eerlijk wat je dak nodig heeft.",
        ],
      },
    ],
    verwant: ["dakcoating-of-nieuwe-dakpannen", "wanneer-heeft-impregneren-geen-zin", "betonpannen-of-keramische-dakpannen"],
  },
  {
    slug: "betonpannen-of-keramische-dakpannen",
    categorie: "onderhoud",
    titel: "Betonpannen of keramische dakpannen?",
    seoTitel: "Betonpannen of keramische dakpannen: het verschil",
    omschrijving: "Hoe je ze herkent, hoe ze verouderen en welk onderhoud elk type nodig heeft.",
    kortAntwoord: "Betonpannen zijn gemaakt van cement en zand, met een beschermend oppervlak dat na de jaren wegslijt. Keramische pannen zijn van gebakken klei, een duurzaam materiaal dat veel langer gaaf blijft. Betonpannen worden daardoor sneller poreus en hebben na een reiniging altijd een behandeling nodig. Keramische pannen kunnen goed tegen een reiniging.",
    beeld: "/images/Keramische pannen.jpg",
    beeldAlt: "Dak met keramische dakpannen",
    secties: [
      {
        kop: "Hoe herken je ze?",
        tekst: [],
        lijst: [
          "Betonpannen: meestal dikker en zwaarder, met een ruwe, zanderige onderkant.",
          "Keramische pannen: meestal dunner, met een gladdere onderkant in gebakken klei. Ze kunnen geglazuurd zijn (glanzend) of ongeglazuurd (mat).",
        ],
      },
      {
        kop: "Hoe ze verouderen",
        tekst: [
          "Bij betonpannen begint de beschermlaag uit de fabriek na zo'n 15 à 20 jaar te slijten door zon, regen en vorst. Het beton eronder is ruw en neemt water op, en dat is precies wat mos nodig heeft. Keramische pannen zijn een duurzaam, natuurlijk materiaal. Ook daar groeit mos, vooral in de naden en op de noordkant, maar het oppervlak blijft veel langer gaaf.",
          "Ook in levensduur is er verschil. Bronnen uit de bouwsector rekenen voor betonpannen op ongeveer 30 tot 50 jaar, en voor keramische pannen op 50 jaar of meer. Betonpannen zijn wel goedkoper en daarom erg verspreid in Vlaanderen.",
        ],
      },
      {
        kop: "Welk onderhoud?",
        tekst: [
          "Betonpannen reinigen we nooit zonder het dak achteraf te behandelen, want een reiniging opent de poriën verder. Een MOS-MAX-coating geeft ze hun beschermlaag en kleur terug. Op keramische pannen volstaat een reiniging met antimosbehandeling vaak. Ongeglazuurde keramische pannen nemen MOS-PLUS goed op, geglazuurde niet.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Weet je niet zeker welke pannen er op je dak liggen? Stuur gerust een foto via WhatsApp, of laat het bekijken tijdens een gratis plaatsbezoek.",
        ],
      },
    ],
    verwant: ["welke-dakpannen-kun-je-coaten", "versleten-dakpannen-herkennen", "beschadigt-hogedrukreiniger-dakpannen"],
    bronnen: [
      { naam: "Bobex, betonnen dakpannen", url: "https://www.bobex.be/nl-be/dakwerken/betonnen-dakpannen/" },
      { naam: "Homedeal, hoe lang gaan dakpannen mee?", url: "https://www.homedeal.nl/inspiratie/hoe-lang-gaan-dakpannen-mee" },
    ],
  },
  {
    slug: "asbestleien-herkennen",
    categorie: "onderhoud",
    titel: "Hoe herken je mogelijke asbestleien?",
    seoTitel: "Asbestleien herkennen: waar moet je op letten?",
    omschrijving: "Waar je op let bij kunstleien en golfplaten, en waarom een asbestdak niet gereinigd mag worden.",
    kortAntwoord: "Het bouwjaar is de belangrijkste aanwijzing. Asbestcement werd in België in 1998 verboden, dus kunstleien en golfplaten van vóór 1998 kunnen asbest bevatten. Zekerheid krijg je pas met een staalname door een erkend labo. In Vlaanderen is elke vorm van reinigen en ontmossen van een asbestcementdak verboden.",
    beeld: "/images/Kunstleien.jfif",
    beeldAlt: "Oudere kunstleien op een dak",
    secties: [
      {
        kop: "Waar zit asbest vaak in?",
        tekst: ["Asbestcement werd in België in 1998 verboden. Sinds 2002 is asbest volledig verboden. Op daken vind je het vooral in:"],
        lijst: [
          "kunstleien van vezelcement die vóór 1998 werden gelegd. Hoe ouder, hoe groter de kans;",
          "golfplaten op garages, schuren en bijgebouwen;",
          "sommige onderdelen uit die periode, zoals dakgoten, afvoeren en nokstukken.",
        ],
      },
      {
        kop: "Hoe herken je het?",
        tekst: [
          "Weet je wanneer je dak gelegd is? Dat is de beste aanwijzing. Soms staat er een code of merkteken op de achterkant van de lei. Op asbestvrij vezelcement staat vaak de vermelding NT. Een vermoeden is geen zekerheid: die krijg je enkel met een staalname door een erkend labo. Raak verdachte materialen niet aan en breek er zeker geen stukken af.",
          "Verkoop je je woning? Dan heb je er sowieso een antwoord op nodig. Sinds 23 november 2022 is in Vlaanderen een asbestattest verplicht bij de verkoop van een woning die vóór 2001 gebouwd is. Tegen 2032 moet elke woning van vóór 2001 zo'n attest hebben.",
        ],
      },
      {
        kop: "Waarom een asbestdak niet gereinigd mag worden",
        tekst: [
          "Ontmossen of reinigen beschadigt het oppervlak van asbestcement, en dan verspreiden er asbestvezels rond je woning. Volgens OVAM is elke vorm van reinigen en ontmossen van asbestcementen leien en golfplaten daarom verboden. Een hogedrukreiniger op asbesthoudend materiaal is ook federaal verboden. Ook zelf afspuiten is dus geen optie.",
        ],
      },
      {
        kop: "Wat staat er nog te gebeuren?",
        tekst: [
          "Vlaanderen wil tegen 2040 asbestveilig zijn. Asbestcementen daken en gevels krijgen voorrang: die wil de Vlaamse overheid tegen 2034 weg. Voor openbare gebouwen is dat al verplicht. Bekijk bij je gemeente of er een ophaal- of begeleidingsproject loopt.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Twijfel je? Download onze gratis asbestchecklist, of laat het ons nakijken voor we aan de slag gaan. Bij oudere kunstleien controleren we het altijd eerst.",
        ],
      },
    ],
    verwant: ["welke-dakpannen-kun-je-coaten", "versleten-dakpannen-herkennen", "betonpannen-of-keramische-dakpannen"],
    bronnen: [
      { naam: "OVAM, brochure asbest (2025)", url: "https://ovam.vlaanderen.be/documents/d/nl/20251013_brochure-asbest-algemeen-web" },
      { naam: "Vlaanderen.be, asbest bij bouwen en verbouwen", url: "https://www.vlaanderen.be/nl/bouwen-wonen-en-energie/bouwen-en-verbouwen/asbest" },
      { naam: "Vlaanderen.be, asbestattest", url: "https://www.vlaanderen.be/nl/asbestattest" },
      { naam: "FOD WASO, asbest", url: "https://werk.belgie.be/nl/themas/welzijn-op-het-werk/chemische-kankerverwekkende-mutagene-en-reprotoxische-agentia-en-5" },
      { naam: "Test-Aankoop, asbest in België", url: "https://www.test-aankoop.be/woning-energie/isolatie/dossier/asbest-belgie" },
    ],
  },
  {
    slug: "waarom-groeit-er-mos-op-mijn-dak",
    categorie: "onderhoud",
    titel: "Waarom groeit er mos op mijn dak?",
    seoTitel: "Waarom groeit er mos op je dak?",
    omschrijving: "Wat mos precies is, waarom het op daken groeit en waar je het eerst ziet.",
    kortAntwoord: "Mos groeit waar het vochtig en schaduwrijk is. Een dak biedt precies dat: regen en dauw blijven liggen in de naden, de noordkant en daken onder bomen drogen traag op, en oudere pannen worden poreus. Mossporen waaien elk jaar aan en hechten zich vast op die vochtige plekjes.",
    beeld: "/images/Voor dakreiniging slider.png",
    beeldAlt: "Dakpannen met groene aanslag en mos",
    secties: [
      {
        kop: "Wat is mos eigenlijk?",
        tekst: [
          "Mos is een eenvoudige plant zonder echte wortels. Het hecht zich vast met fijne draadjes en haalt water en voeding rechtstreeks uit de lucht en de regen. Daardoor kan het groeien op plaatsen waar andere planten geen kans hebben, zoals op dakpannen en leien.",
        ],
      },
      {
        kop: "Wat een dak aantrekkelijk maakt voor mos",
        tekst: [],
        lijst: [
          "Vocht: regen en dauw blijven liggen in de groeven en naden van de pannen.",
          "Schaduw: op de noordkant en onder bomen droogt het dak trager op.",
          "Een ruw oppervlak: oudere pannen worden poreus, waardoor sporen zich makkelijk vasthechten.",
          "Voeding: stof, bladeren en vuil in de naden vormen een dun laagje grond.",
        ],
      },
      {
        kop: "Mos, algen of korstmos?",
        tekst: [
          "Niet alles wat groen is, is mos. Algen zie je als een dunne groene laag of zwarte strepen. Korstmos herken je aan ronde, platte vlekjes in grijs, geel of oranje. Alle drie houden ze vocht vast tegen je pannen, en vaak komen algen eerst: ze maken het oppervlak ruwer, waarna mos zich makkelijker vastzet.",
        ],
      },
      {
        kop: "Is het een teken van slecht onderhoud?",
        tekst: [
          "Nee. In ons klimaat, met veel regen en een winter rond het vriespunt, krijgt bijna elk dak vroeg of laat mos. Het is wel een teken dat je dak aan een reiniging toe is.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Laat het mos niet jarenlang doorgroeien. Een reiniging met antimosbehandeling haalt het weg en remt nieuwe groei af. Een hydrofuge of coating zorgt daarna dat je pannen droog blijven, waardoor mos veel minder kans krijgt.",
        ],
      },
    ],
    verwant: ["is-mos-schadelijk-voor-je-dak", "dak-langer-proper-houden", "wat-is-een-antimosbehandeling"],
  },
  {
    slug: "dak-langer-proper-houden",
    categorie: "onderhoud",
    titel: "Hoe hou je jouw dak langer proper?",
    seoTitel: "Hoe hou je je dak langer proper en mosvrij?",
    omschrijving: "Met deze aanpak blijft je dak na een reiniging veel langer verzorgd.",
    kortAntwoord: "Laat je dak na de reiniging altijd behandelen tegen mos, en zorg dat je pannen droog blijven met een hydrofuge of coating als je dak dat nodig heeft. Snoei overhangende takken, hou je dakgoten vrij en laat je dak om de 2 à 3 jaar nakijken.",
    beeld: "/images/Weer een dak ontmost.jpg",
    beeldAlt: "Een proper dak na een reiniging door MOS-X",
    secties: [
      {
        kop: "1. Een antimosbehandeling na de reiniging",
        tekst: [
          "Na een reiniging is je dak proper, maar ook kwetsbaar: de sporen blijven zitten. Een antimosbehandeling remt nieuwe groei af. Bij onze dakreiniging zit ze altijd inbegrepen.",
        ],
      },
      {
        kop: "2. Je pannen droog houden",
        tekst: [
          "Mos groeit op vochtige pannen. Een hydrofuge (MOS-PLUS) maakt nieuwere pannen waterafstotend. Op oudere pannen waarvan de beschermlaag weg is, sluit een coating (MOS-MAX) het oppervlak opnieuw af.",
        ],
      },
      {
        kop: "3. Preventief onderhoud",
        tekst: [
          "Door je dak tijdig opnieuw te behandelen, voorkom je dat er weer een dikke laag mos groeit. Met het MOS-CARE onderhoudsplan doen we dat voor je, samen met een controle van je dak, je dakgoten en je afvoer.",
        ],
      },
      {
        kop: "4. Wat je zelf kunt doen",
        tekst: [],
        lijst: [
          "Snoei takken die over het dak hangen, zodat er meer zon en wind bij komt.",
          "Hou je dakgoten vrij van bladeren.",
          "Kijk elk voorjaar even naar je dak: kleine plekjes zijn makkelijk te behandelen.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Een proper dak proper houden is veel goedkoper dan het telkens opnieuw volledig te laten reinigen. Kies de behandeling die bij de leeftijd van je dak past, en laat het daarna opvolgen.",
        ],
      },
    ],
    verwant: ["hoe-vaak-dak-ontmossen", "wat-is-een-antimosbehandeling", "wat-is-hydrofuge"],
  },

  // ── Prijzen en kosten ────────────────────────────────────────────────────
  {
    slug: "wat-kost-dakontmossing-per-m2",
    categorie: "prijzen",
    titel: "Wat kost een dakontmossing per m²?",
    seoTitel: "Wat kost een dakontmossing per m²?",
    omschrijving: "Waar de prijs van een dakreiniging van afhangt, en hoe je snel een richtprijs krijgt.",
    kortAntwoord: "Een dakontmossing wordt meestal per m² gerekend. De prijs per m² hangt af van de grootte van je dak, de helling, de bereikbaarheid, hoeveel mos er weg moet en het type dakbedekking. Met onze calculator krijg je in 60 seconden een richtprijs. Na een gratis plaatsbezoek krijg je een vaste prijs.",
    beeld: "/images/Na dakreiniging slider.png",
    beeldAlt: "Dak na een professionele reiniging",
    secties: [
      {
        kop: "Waar de prijs van afhangt",
        tekst: [],
        lijst: [
          "De oppervlakte van je dak.",
          "De helling: een steil dak vraagt meer beveiliging en tijd.",
          "De bereikbaarheid: kan er een hoogwerker staan, of moet er anders gewerkt worden?",
          "De hoeveelheid mos: een dikke laag moet eerst mechanisch weg.",
          "Het type dakbedekking: pannen, leien en metaal vragen elk een andere aanpak.",
        ],
      },
      {
        kop: "Wat zit er bij ons in de prijs?",
        tekst: [
          "De reiniging, de antimosbehandeling en het opruimen: losgekomen mos, vuil en resten nemen we mee. Kleine herstellingen, zoals een gebroken pan vervangen, nemen we meteen mee in overleg.",
        ],
      },
      {
        kop: "Wat zeggen prijsvergelijkers?",
        tekst: [
          "Belgische prijsvergelijkingssites geven voor een dakontmossing zonder extra behandeling gemiddeld zo'n €5 tot €15 per m². Met een waterafstotende behandeling erbij spreken ze van ongeveer €10 tot €20 per m². Dat zijn gemiddelden over heel wat aanbieders, vaak exclusief btw, en wat erin zit verschilt sterk.",
        ],
      },
      {
        kop: "Hoe de prijs berekend wordt",
        tekst: [
          "We werken met een eenheidsprijs per m², vermenigvuldigd met de oppervlakte van je dak. Na het plaatsbezoek krijg je een vaste prijs: offerte = factuur, geen uurloon en geen meerwerk achteraf.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Vergelijk niet alleen de prijs per m², maar ook wat erin zit. Een reiniging zonder behandeling erna lijkt goedkoper, maar het mos staat er snel weer. Bereken je richtprijs in 60 seconden, dan weet je meteen in welke orde van grootte je moet denken.",
        ],
      },
    ],
    verwant: ["waarom-verschillen-offertes-dakreiniging", "goedkope-dakreiniging-duurder", "wat-kost-een-dakcoating"],
    bronnen: [
      { naam: "Bobex, prijs dak ontmossen", url: "https://www.bobex.be/nl-be/ontmossen-daken/" },
      { naam: "Trustup, prijs dakontmossing", url: "https://blog.trustup.be/nl/prijs-dakontmossing/" },
    ],
  },
  {
    slug: "wat-kost-een-dakcoating",
    categorie: "prijzen",
    titel: "Wat kost een dakcoating?",
    seoTitel: "Wat kost een dakcoating?",
    omschrijving: "Waar de prijs van een dakcoating van afhangt, en hoe die zich verhoudt tot een nieuw dak.",
    kortAntwoord: "De prijs van een dakcoating hangt af van de oppervlakte van je dak, de helling, de bereikbaarheid en de staat van je pannen. De dakreiniging zit er altijd bij. Een coating kost meer dan een reiniging of MOS-PLUS, maar maar een deel van een nieuw dak. Je richtprijs bereken je in 60 seconden.",
    beeld: "/images/IMG_4468 dakcoating pagina.JPEG",
    beeldAlt: "Woning met een gecoat dak",
    secties: [
      {
        kop: "Wat er in de prijs zit",
        tekst: [],
        lijst: [
          "Een controle van je dak: pannen, nokken en goten.",
          "Een grondige reiniging met aangepaste druk.",
          "Kleine herstellingen en het afplakken van ramen, zonnepanelen en schouwen.",
          "Een primer en twee lagen coating in de kleur van je keuze.",
          "Opruimen en alles netjes achterlaten.",
        ],
      },
      {
        kop: "Waar de prijs van afhangt",
        tekst: [
          "De oppervlakte, de helling en de bereikbaarheid wegen het zwaarst door. Ook de staat van de pannen telt: hoe meer er hersteld of eerst weg moet, hoe meer werk.",
        ],
      },
      {
        kop: "Wat zeggen prijsvergelijkers?",
        tekst: [
          "Prijsvergelijkingssites geven voor reinigen en coaten samen gemiddeld zo'n €20 tot €40 per m². Voor nieuwe pannen, inclusief plaatsing, noemen ze al snel €40 tot €110 per m², en dan komen afbraak, latten en folie er vaak nog bij. Het zijn gemiddelden: wat er in een offerte zit, verschilt sterk.",
        ],
      },
      {
        kop: "Coating tegenover een nieuw dak",
        tekst: [
          "Voor een nieuw dak betaal je nieuwe pannen, latten, folie, stellingen en vaak weken werk. Een coating is meestal in 1 dag klaar en kost een fractie daarvan, met 10 jaar garantie op de hechting.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Bereken je richtprijs online. Na het gratis plaatsbezoek krijg je een vaste prijs: offerte = factuur, zonder meerwerk achteraf. Met de dakkleur-tool zie je meteen hoe je dak eruitziet in een nieuwe kleur.",
        ],
      },
    ],
    verwant: ["is-dakcoating-zijn-geld-waard", "dakcoating-of-nieuwe-dakpannen", "wat-kost-hydrofuge"],
    bronnen: [
      { naam: "Bobex, prijs dak ontmossen en coaten", url: "https://www.bobex.be/nl-be/ontmossen-daken/" },
      { naam: "Trustoo, dakpannen coaten kosten", url: "https://trustoo.nl/kosten/dakdekker-kosten/dakpannen-coaten-kosten/" },
      { naam: "Bobex, betonnen dakpannen", url: "https://www.bobex.be/nl-be/dakwerken/betonnen-dakpannen/" },
      { naam: "Homedeal, kosten dakpannen vervangen", url: "https://www.homedeal.nl/dakbedekking/kosten-dakpannen-vervangen/" },
    ],
  },
  {
    slug: "wat-kost-hydrofuge",
    categorie: "prijzen",
    titel: "Wat kost een hydrofugebehandeling?",
    seoTitel: "Wat kost een hydrofugebehandeling voor je dak?",
    omschrijving: "Waar de prijs van MOS-PLUS van afhangt, en hoe het zich verhoudt tot een coating.",
    kortAntwoord: "De prijs van een hydrofugebehandeling hangt af van de oppervlakte, de helling, de bereikbaarheid en de staat van je dak. De dakreiniging zit er altijd in. MOS-PLUS kost minder dan een MOS-MAX-coating op hetzelfde dak, en een nieuw dak kost al snel een veelvoud.",
    beeld: "/images/mos-plus-hero.webp",
    beeldAlt: "Dak behandeld met een kleurloze hydrofuge",
    secties: [
      {
        kop: "Wat er in de prijs zit",
        tekst: [],
        lijst: [
          "Een grondige dakreiniging met lage druk.",
          "Een antimosbehandeling.",
          "De hydrofuge, in één laag aangebracht op een volledig droog dak.",
          "5 jaar garantie op de werking.",
        ],
      },
      {
        kop: "Waar de prijs van afhangt",
        tekst: [
          "De oppervlakte van je dak, de helling, de bereikbaarheid en hoeveel mos er eerst weg moet. Ter indicatie: prijsvergelijkingssites geven voor ontmossen met een waterafstotende behandeling gemiddeld zo'n €10 tot €20 per m², vaak exclusief btw.",
        ],
      },
      {
        kop: "Is het goedkoper dan een coating?",
        tekst: [
          "Ja. MOS-PLUS kost minder dan een coating, maar gaat ook minder lang mee: 5 à 7 jaar. Het is de slimme keuze voor een nieuwer dak. Op een ouder dak waarvan de beschermlaag weg is, geeft een coating meer waarde.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Bereken vrijblijvend je richtprijs. Na het plaatsbezoek krijg je een vaste prijs, en zeggen we eerlijk of je dak geschikt is voor MOS-PLUS.",
        ],
      },
    ],
    verwant: ["hydrofuge-of-dakcoating", "wat-is-hydrofuge", "wat-kost-dakontmossing-per-m2"],
    bronnen: [
      { naam: "Bobex, prijs dak ontmossen en impregneren", url: "https://www.bobex.be/nl-be/ontmossen-daken/" },
      { naam: "Trustup, prijs dakontmossing", url: "https://blog.trustup.be/nl/prijs-dakontmossing/" },
    ],
  },
  {
    slug: "waarom-verschillen-offertes-dakreiniging",
    categorie: "prijzen",
    titel: "Waarom verschillen offertes voor dakreiniging zoveel?",
    seoTitel: "Waarom verschillen offertes voor dakreiniging zoveel?",
    omschrijving: "Waar je op let als je offertes vergelijkt, zodat je appels met appels vergelijkt.",
    kortAntwoord: "Omdat er niet altijd hetzelfde in zit. De ene offerte bevat enkel het afspuiten, de andere ook een antimosbehandeling, kleine herstellingen en het opruimen. Ook de werkwijze, de producten en of de prijs vast is of nog kan stijgen, maken een groot verschil.",
    beeld: "/images/IMG_5900.JPEG",
    beeldAlt: "Dak tijdens de werken",
    secties: [
      {
        kop: "Vergelijk deze punten",
        tekst: [],
        lijst: [
          "Zit er een antimosbehandeling in, of enkel een reiniging?",
          "Wordt de druk aangepast aan je daktype?",
          "Welke producten worden gebruikt? Bleekwater of chloor is geen goed teken.",
          "Worden gebroken pannen vervangen?",
          "Worden je dak, je goten en je terras opgeruimd?",
          "Is de prijs vast, of kan er nog meerwerk of uurloon bijkomen?",
          "Wie komt het werk doen, en heb je één vast aanspreekpunt?",
        ],
      },
      {
        kop: "Het verschil zit in wat je niet ziet",
        tekst: [
          "De voorbereiding, de producten, de droogtijd en wie het werk doet. Een dak dat te hard wordt afgespoten, ziet er op de dag zelf even proper uit als een dak dat goed gereinigd en behandeld is. Het verschil zie je pas na een paar jaar.",
        ],
      },
      {
        kop: "Een vaste prijs vooraf",
        tekst: [
          "Bij MOS-X krijg je na een gratis plaatsbezoek een vaste prijs: offerte = factuur. Geen uurloon en geen meerwerk achteraf.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Leg offertes naast elkaar met de lijst hierboven. Vraag gerust door als iets niet duidelijk is. Een eerlijke vakman legt je graag uit wat hij doet en waarom.",
        ],
      },
    ],
    verwant: ["goedkope-dakreiniging-duurder", "wat-kost-dakontmossing-per-m2", "beschadigt-hogedrukreiniger-dakpannen"],
  },
  {
    slug: "goedkope-dakreiniging-duurder",
    categorie: "prijzen",
    titel: "Is een goedkoop gereinigd dak uiteindelijk duurder?",
    seoTitel: "Is een goedkope dakreiniging uiteindelijk duurder?",
    omschrijving: "Waarom de goedkoopste offerte je op termijn vaak meer kost.",
    kortAntwoord: "Vaak wel. Een dak dat te hard wordt afgespoten en niet behandeld wordt, is snel weer groen. Bij betonpannen verkort een reiniging zonder behandeling zelfs de levensduur. Dan betaal je binnen korte tijd opnieuw, of veel vroeger voor nieuwe pannen.",
    beeld: "/images/Goot voor.JPEG",
    beeldAlt: "Dakgoot vol mos",
    secties: [
      {
        kop: "Waar goedkoop duur wordt",
        tekst: [],
        lijst: [
          "Te hoge druk: de toplaag van je pannen spuit mee weg, waardoor mos sneller terugkomt.",
          "Geen antimosbehandeling: de sporen blijven zitten en het mos is snel terug.",
          "Betonpannen enkel reinigen: de poriën gaan verder open en de pan neemt nog meer water op.",
          "Water onder de pannen: verkeerd spuiten kan vochtschade veroorzaken.",
          "Meerwerk achteraf: een lage offerte die achteraf toch hoger uitvalt.",
        ],
      },
      {
        kop: "Reiniging en behandeling horen samen",
        tekst: [
          "Een dakreiniging haalt mos en vuil weg, maar geeft geen nieuwe bescherming. Daarom is reinigen altijd de eerste stap, en wordt het dak daarna behandeld. Een reiniging is wel het goedkoopste deel. Een behandeling zoals MOS-PLUS of MOS-MAX komt erbovenop, en net die zorgt dat je dak jaren goed blijft.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Kijk naar wat je dak over vijf of tien jaar kost, niet alleen naar de prijs van vandaag. Na het plaatsbezoek zeggen we eerlijk wat je dak nodig heeft, en niet wat het duurste is.",
        ],
      },
    ],
    verwant: ["waarom-verschillen-offertes-dakreiniging", "beschadigt-hogedrukreiniger-dakpannen", "wat-kost-dakontmossing-per-m2"],
  },
];

export const artikelVoor = (slug: string) => ARTIKELS.find((a) => a.slug === slug);
export const categorieVoor = (id: Categorie) => CATEGORIEEN.find((c) => c.id === id)!;

/** Geschatte leestijd in minuten (200 woorden per minuut). */
export function leestijd(a: Artikel) {
  const tekst = [a.kortAntwoord, ...a.secties.flatMap((s) => [s.kop, ...s.tekst, ...(s.lijst ?? [])]), ...(a.faq ?? []).flatMap((f) => [f.q, f.a])].join(" ");
  return Math.max(2, Math.round(tekst.split(/\s+/).length / 200));
}
