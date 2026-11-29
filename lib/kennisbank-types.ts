/** Types van de kennisbank, apart zodat de artikelbestanden ze kunnen gebruiken zonder kringverwijzing. */

export type Categorie = "dakreiniging" | "dakcoating" | "hydrofuge" | "onderhoud" | "prijzen";

export type Sectie = { kop: string; tekst: string[]; lijst?: string[]; naLijst?: string[] };

export type Bron = { naam: string; url: string };

export type Artikel = {
  slug: string;
  categorie: Categorie;
  titel: string;
  /** Titel voor Google, zonder " | MOS-X" (dat komt er vanzelf bij). */
  seoTitel: string;
  /** Korte samenvatting voor de kaart en de omschrijving in Google. */
  omschrijving: string;
  /** Inleiding: waarom deze vraag ertoe doet. */
  intro: string[];
  /** Het directe antwoord op de vraag, in het groene vak. */
  kortAntwoord: string;
  beeld: string;
  beeldAlt: string;
  secties: Sectie[];
  faq: { q: string; a: string }[];
  verwant: string[];
  /** Externe bronnen waarop het artikel steunt. */
  bronnen?: Bron[];
};

/** Veelgebruikte bronnen. */
export const BRON = {
  ovamAsbest: { naam: "OVAM, brochure asbest (2025)", url: "https://ovam.vlaanderen.be/documents/d/nl/20251013_brochure-asbest-algemeen-web" },
  vlAsbest: { naam: "Vlaanderen.be, asbest bij bouwen en verbouwen", url: "https://www.vlaanderen.be/nl/bouwen-wonen-en-energie/bouwen-en-verbouwen/asbest" },
  vlAttest: { naam: "Vlaanderen.be, asbestattest", url: "https://www.vlaanderen.be/nl/asbestattest" },
  fodAsbest: { naam: "FOD Werkgelegenheid, asbest", url: "https://werk.belgie.be/nl/themas/welzijn-op-het-werk/chemische-kankerverwekkende-mutagene-en-reprotoxische-agentia-en-5" },
  taAsbest: { naam: "Test-Aankoop, asbest in België", url: "https://www.test-aankoop.be/woning-energie/isolatie/dossier/asbest-belgie" },
  taBtw: { naam: "Test-Aankoop, btw voor werken aan je woning", url: "https://www.test-aankoop.be/geld/belastingen/dossier/btw-voor-werkzaamheden-aan-de-woning" },
  buildwiseVorst: { naam: "Buildwise, visuele gids vorst-dooicycli", url: "https://www.buildwise.be/media/cjbouy2k/visuele-gids-vorst-dooi-cycli_v1.pdf" },
  bobexOntmossen: { naam: "Bobex, prijs dak ontmossen", url: "https://www.bobex.be/nl-be/ontmossen-daken/" },
  bobexBleekwater: { naam: "Bobex, ontmossen met bleekwater", url: "https://www.bobex.be/nl-be/ontmossen-daken/bleekwater" },
  bobexBeton: { naam: "Bobex, betonnen dakpannen", url: "https://www.bobex.be/nl-be/dakwerken/betonnen-dakpannen/" },
  bobexCoaten: { naam: "Bobex, waarom dakpannen coaten?", url: "https://www.bobex.be/ontmossen-daken/over-dak-ontmossen-en-coaten" },
  trustupPrijs: { naam: "Trustup, prijs dakontmossing", url: "https://blog.trustup.be/nl/prijs-dakontmossing/" },
  trustooCoaten: { naam: "Trustoo, dakpannen coaten kosten", url: "https://trustoo.nl/kosten/dakdekker-kosten/dakpannen-coaten-kosten/" },
  homedealLevensduur: { naam: "Homedeal, hoe lang gaan dakpannen mee?", url: "https://www.homedeal.nl/inspiratie/hoe-lang-gaan-dakpannen-mee" },
  homedealVervangen: { naam: "Homedeal, kosten dakpannen vervangen", url: "https://www.homedeal.nl/dakbedekking/kosten-dakpannen-vervangen/" },
  wackerHydrofoob: { naam: "Wacker, hydrofobe impregnatie met silanen en siloxanen (Engels)", url: "https://www.wacker.com/cms/en-de/products/applications/construction/hydrophobic-impregnation/hydrophobic-impregnation.html" },
  gloeocapsa: { naam: "Wikipedia, Gloeocapsa magma (Engels)", url: "https://en.wikipedia.org/wiki/Gloeocapsa_magma" },
} satisfies Record<string, Bron>;
