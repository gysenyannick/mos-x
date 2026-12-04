import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { Tm } from "@/components/tm";
import RegioPagina, { type RegioInhoud } from "@/components/regio-pagina";
import { PROVINCIE_TELLING, TOTAAL_GEMEENTES } from "@/lib/provincie-gemeentes";
import { GEMEENTES, gemeentesIn } from "@/lib/gemeentes";
import { SITE, faqSchema, kruimelSchema } from "@/lib/seo";

const BESCHRIJVING =
  "Professionele dakreiniging en dakcoating in heel de provincie Antwerpen. Eerlijk advies, 10 jaar garantie op MOS-MAX dakcoating, een gratis plaatsbezoek en een vaste prijs vooraf.";

export const metadata: Metadata = {
  title: "Dakreiniging en dakcoating in de provincie Antwerpen",
  description: BESCHRIJVING,
  alternates: { canonical: "/regio/antwerpen" },
  openGraph: { title: "Dakreiniging en dakcoating in de provincie Antwerpen | MOS-X", description: BESCHRIJVING, url: "/regio/antwerpen", images: [{ url: "/images/Na%20bevel.jpg" }] },
};

const faqs = [
  { q: "Werken jullie in heel de provincie Antwerpen?", a: "Ja. We werken in alle 69 gemeentes van de provincie Antwerpen, van Brecht en Essen tot Mechelen en Mol." },
  { q: "Wat kost een dakreiniging in de provincie Antwerpen?", a: "Dat hangt af van de oppervlakte van je dak, de helling, de bereikbaarheid en hoeveel mos er weg moet. Bereken je richtprijs in 60 seconden. Na een gratis plaatsbezoek krijg je een vaste prijs: offerte = factuur." },
  { q: "Hoe snel kunnen jullie langskomen?", a: "We plannen een gratis plaatsbezoek zo snel mogelijk, en ook het werk zelf plannen we snel in. Bel ons gerust, dan zoeken we samen een moment dat past." },
  { q: "Welke behandeling heeft mijn dak nodig?", a: "Dat hangt af van het type dak, de leeftijd en de staat ervan. Soms volstaat een professionele reiniging met een antimosbehandeling. Is je dak nog jong, dan beschermt MOS‑SELECT™ hydrofuge je pannen. Zijn ze verweerd, dan is MOS‑MAX™ dakcoating de beste oplossing. Met het MOS‑CARE™ onderhoudsplan houden we je dak daarna proper. Bij het gratis plaatsbezoek krijg je eerlijk advies." },
];

const inhoud: RegioInhoud = {
  naam: "de provincie Antwerpen",
  kruimel: [{ naam: "Regio's" }, { naam: "Antwerpen" }],
  oog: "Dakreiniging en dakcoating in de provincie Antwerpen",
  titel: <>Een proper, beschermd <em>en verzorgd dak.</em></>,
  intro: "Bij MOS-X adviseren we de juiste behandeling voor jouw dak, met eerlijk advies, professioneel vakmanschap en een vaste prijs vooraf.",
  vinkjes: [
    "10 jaar garantie op MOS‑MAX™ dakcoating",
    "Gratis plaatsbezoek, vaste prijs vooraf",
    "Je richtprijs online in 60 seconden",
  ],
  voor: "/images/Before bevel.jpg",
  na: "/images/Na bevel.jpg",
  kortVraag: "Wat is dakrenovatie, en wat kost het in de provincie Antwerpen?",
  kortAntwoord: "Dakrenovatie betekent dat je dak gereinigd, hersteld en beschermd wordt, in plaats van vervangen. In de provincie Antwerpen krijg je een vaste prijs na een gratis plaatsbezoek. Dat is maar een fractie van wat een nieuw dak kost, en je dak gaat tot 15 jaar langer mee.",
  locatieZin: "We werken in heel de provincie Antwerpen, van Brecht en Essen tot Mechelen en Mol. Het plaatsbezoek is gratis.",
  focusProvincie: "antwerpen",
  kaartTekst: <>We werken in {TOTAAL_GEMEENTES} gemeentes in de provincies Antwerpen, Limburg en Vlaams&#8209;Brabant. Vul je postcode in en je krijgt meteen antwoord.</>,
  telling: PROVINCIE_TELLING,
  lokaalOog: "Dakreiniging in de provincie Antwerpen",
  lokaalTitel: <>Professionele dakreiniging <span>in de provincie Antwerpen.</span></>,
  lokaalIntro: "Antwerpen kent heel uiteenlopende omstandigheden voor daken. Daarom stemmen we de aanpak telkens af op het type dak, de ligging en de staat van de dakbedekking.",
  secties: [
    { titel: "Het klimaat in de provincie Antwerpen", tekst: (<>
      <p>In de provincie Antwerpen zorgt de combinatie van maritieme invloeden vanuit de Schelde, industriële neerslag in de havenregio en de vochtige bosrijke gemeenten in de Kempen voor ideale omstandigheden voor mosgroei.</p>
      <p>Dakpannen blijven hier langer vochtig dan in drogere regio&apos;s. In de Kempen, van Schilde tot Wuustwezel en Essen, liggen daken vrijwel permanent in de schaduw van hoge bomen. Die schaduw vertraagt de droogtijd na regen en versnelt mosgroei.</p>
    </>) },
    { titel: "Vervuiling in de havenregio", tekst: (<>
      <p>In de havenregio zorgen fijnstof, uitlaatgassen en industriële neerslag voor extra vervuiling. In gemeentes als Boom en Rumst tast luchtvervuiling de beschermlaag van dakpannen extra snel aan.</p>
      <p>Wie dakonderhoud uitstelt, riskeert verstopte goten, vochtproblemen en op termijn een dak dat vroeger aan vervanging toe is.</p>
    </>) },
    { titel: "Dakreiniging en dakcoating in heel de provincie", tekst: (<>
      <p>Of je nu in Antwerpen-stad woont, in de Kempen of langs de Schelde, MOS-X voert dakreiniging en dakcoating uit in heel de provincie.</p>
      <p>Soms volstaat een professionele reiniging. Is je dak nog jong, dan beschermt MOS&#8209;SELECT<Tm t="™" /> hydrofuge je pannen. Zijn ze verweerd, dan is MOS&#8209;MAX<Tm t="™" /> dakcoating de beste oplossing. En met het MOS&#8209;CARE<Tm t="™" /> onderhoudsplan blijft je dak daarna proper. Je krijgt altijd eerlijk advies en een duidelijke offerte vooraf.</p>
    </>) },
  ],
  faqs,
  gemeentesTitel: "Alle 69 gemeentes in de provincie Antwerpen",
  gemeentes: gemeentesIn("antwerpen").map((g) => ({ naam: g.naam, href: `/regio/antwerpen/${g.slug}` })),
  resultaten: [
    { voor: "/images/herentals-voor.png", na: "/images/herentals-na.png" },
    { voor: "/images/olen-voor.png", na: "/images/olen-na.png" },
    { voor: "/images/koningshooikt-voor.jpg", na: "/images/koningshooikt-na.jpg" },
  ],
};

export default function AntwerpenPage() {
  return (
    <>
      <JsonLd data={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Dakreiniging en dakcoating in de provincie Antwerpen",
          serviceType: "Dakreiniging en dakcoating",
          description: BESCHRIJVING,
          url: `${SITE}/regio/antwerpen`,
          provider: { "@id": `${SITE}/#bedrijf` },
          areaServed: [{ "@type": "AdministrativeArea", name: "Provincie Antwerpen" },
            ...GEMEENTES.filter((g) => g.provincie === "antwerpen").map((g) => ({ "@type": "City", name: g.naam }))],
        },
        faqSchema(faqs),
        kruimelSchema([["Regio's", "/regio/antwerpen"], ["Antwerpen", "/regio/antwerpen"]]),
      ]} />
      <RegioPagina r={inhoud} />
    </>
  );
}
