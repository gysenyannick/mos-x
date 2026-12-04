import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { Tm } from "@/components/tm";
import RegioPagina, { type RegioInhoud } from "@/components/regio-pagina";
import { PROVINCIE_GEMEENTES, PROVINCIE_TELLING, TOTAAL_GEMEENTES } from "@/lib/provincie-gemeentes";
import { gemeentesIn } from "@/lib/gemeentes";
import { SITE, faqSchema, kruimelSchema } from "@/lib/seo";

const BESCHRIJVING =
  "Professionele dakreiniging en dakcoating in heel Vlaams-Brabant. Eerlijk advies, 10 jaar garantie op MOS-MAX dakcoating, een gratis plaatsbezoek en een vaste prijs vooraf.";

export const metadata: Metadata = {
  title: "Dakreiniging en dakcoating in Vlaams-Brabant",
  description: BESCHRIJVING,
  alternates: { canonical: "/regio/vlaams-brabant" },
  openGraph: { title: "Dakreiniging en dakcoating in Vlaams-Brabant | MOS-X", description: BESCHRIJVING, url: "/regio/vlaams-brabant", images: [{ url: "/images/Na%20bevel.jpg" }] },
};

const faqs = [
  { q: "Werken jullie in heel Vlaams-Brabant?", a: "Ja. We werken in alle 65 gemeentes van Vlaams-Brabant, van Aarschot en Tremelo tot Leuven en de Brusselse rand." },
  { q: "Wat kost een dakreiniging in Vlaams-Brabant?", a: "Dat hangt af van de oppervlakte van je dak, de helling, de bereikbaarheid en hoeveel mos er weg moet. Bereken je richtprijs in 60 seconden. Na een gratis plaatsbezoek krijg je een vaste prijs: offerte = factuur." },
  { q: "Hoe snel kunnen jullie langskomen?", a: "We plannen een gratis plaatsbezoek zo snel mogelijk, en ook het werk zelf plannen we snel in. Bel ons gerust, dan zoeken we samen een moment dat past." },
  { q: "Welke behandeling heeft mijn dak nodig?", a: "Dat hangt af van het type dak, de leeftijd en de staat ervan. Soms volstaat een professionele reiniging met een antimosbehandeling. Is je dak nog jong, dan beschermt MOS‑SELECT™ hydrofuge je pannen. Zijn ze verweerd, dan is MOS‑MAX™ dakcoating de beste oplossing. Met het MOS‑CARE™ onderhoudsplan houden we je dak daarna proper. Bij het gratis plaatsbezoek krijg je eerlijk advies." },
];

const inhoud: RegioInhoud = {
  naam: "Vlaams-Brabant",
  kruimel: [{ naam: "Regio's" }, { naam: "Vlaams-Brabant" }],
  oog: "Dakreiniging en dakcoating in Vlaams-Brabant",
  titel: <>Een proper, beschermd <em>en verzorgd dak.</em></>,
  intro: "Bij MOS-X adviseren we de juiste behandeling voor jouw dak, met eerlijk advies, professioneel vakmanschap en een vaste prijs vooraf.",
  vinkjes: [
    "10 jaar garantie op MOS‑MAX™ dakcoating",
    "Gratis plaatsbezoek, vaste prijs vooraf",
    "Je richtprijs online in 60 seconden",
  ],
  voor: "/images/koningshooikt-voor.jpg",
  na: "/images/koningshooikt-na.jpg",
  kortVraag: "",
  kortAntwoord: "",
  locatieZin: "",
  focusProvincie: "vlaams-brabant",
  kaartTekst: <>We werken in {TOTAAL_GEMEENTES} gemeentes in de provincies Antwerpen, Limburg en Vlaams&#8209;Brabant. Vul je postcode in en je krijgt meteen antwoord.</>,
  telling: PROVINCIE_TELLING,
  lokaalOog: "Dakreiniging in Vlaams-Brabant",
  lokaalTitel: <>Professionele dakreiniging <span>in Vlaams-Brabant.</span></>,
  lokaalIntro: "Vlaams-Brabant combineert de dichtbebouwde Brusselse rand met groene woonkernen langs de Dijle en de Demer. Daarom stemmen we de aanpak telkens af op het type dak, de ligging en de staat van de dakbedekking.",
  secties: [
    { titel: "Het klimaat in Vlaams-Brabant", tekst: (<>
      <p>Vlaams-Brabant heeft een gematigd zeeklimaat, met het uitgestrekte groen van het Zoniënwoud, de Dijlevallei en de Demervallei. Die combinatie zorgt voor een iets hogere luchtvochtigheid dan gemiddeld en ideale omstandigheden voor mos- en algengroei.</p>
      <p>Langs de Dijle en de Demer blijft vochtige ochtendlucht regelmatig langer hangen, waardoor daken minder snel opdrogen.</p>
    </>) },
    { titel: "Schaduw van bossen en hoge bomen", tekst: (<>
      <p>In woonwijken die grenzen aan het Zoniënwoud, zoals Overijse, Hoeilaart en Sint-Genesius-Rode, blijven daken langer vochtig door de schaduw van hoge bomen. In de Brusselse rand zorgen bomen langs wegen en in tuinen voor dezelfde langdurige schaduw.</p>
      <p>Daardoor krijgen mos, algen en korstmos meer kans om zich vast te zetten op het dak.</p>
    </>) },
    { titel: "Dakreiniging en dakcoating in heel Vlaams-Brabant", tekst: (<>
      <p>Wie dakonderhoud uitstelt, riskeert verstopte goten, vochtproblemen en op termijn een dak dat vroeger aan vervanging toe is.</p>
      <p>Soms volstaat een professionele reiniging. Is je dak nog jong, dan beschermt MOS&#8209;SELECT<Tm t="™" /> hydrofuge je pannen. Zijn ze verweerd, dan is MOS&#8209;MAX<Tm t="™" /> dakcoating de beste oplossing. En met het MOS&#8209;CARE<Tm t="™" /> onderhoudsplan blijft je dak daarna proper. Je krijgt altijd eerlijk advies en een duidelijke offerte vooraf.</p>
    </>) },
  ],
  faqs,
  gemeentesTitel: "Alle 65 gemeentes in Vlaams-Brabant",
  gemeentes: gemeentesIn("vlaams-brabant").map((g) => ({ naam: g.naam, href: `/regio/vlaams-brabant/${g.slug}` })),
  resultaten: [
    { voor: "/images/herentals-voor.png", na: "/images/herentals-na.png" },
    { voor: "/images/olen-voor.png", na: "/images/olen-na.png" },
    { voor: "/images/koningshooikt-voor.jpg", na: "/images/koningshooikt-na.jpg" },
  ],
};

export default function VlaamsBrabantPage() {
  return (
    <>
      <JsonLd data={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Dakreiniging en dakcoating in Vlaams-Brabant",
          serviceType: "Dakreiniging en dakcoating",
          description: BESCHRIJVING,
          url: `${SITE}/regio/vlaams-brabant`,
          provider: { "@id": `${SITE}/#bedrijf` },
          areaServed: [{ "@type": "AdministrativeArea", name: "Provincie Vlaams-Brabant" },
            ...PROVINCIE_GEMEENTES["vlaams-brabant"].map((naam) => ({ "@type": "City", name: naam }))],
        },
        faqSchema(faqs),
        kruimelSchema([["Vlaams-Brabant", "/regio/vlaams-brabant"]]),
      ]} />
      <RegioPagina r={inhoud} />
    </>
  );
}
