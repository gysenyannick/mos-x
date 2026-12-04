import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { Tm } from "@/components/tm";
import RegioPagina, { type RegioInhoud } from "@/components/regio-pagina";
import { PROVINCIE_GEMEENTES, PROVINCIE_TELLING, TOTAAL_GEMEENTES } from "@/lib/provincie-gemeentes";
import { gemeentesIn } from "@/lib/gemeentes";
import { SITE, faqSchema, kruimelSchema } from "@/lib/seo";

const BESCHRIJVING =
  "Professionele dakreiniging en dakcoating in heel Limburg. Eerlijk advies, 10 jaar garantie op MOS-MAX dakcoating, een gratis plaatsbezoek en een vaste prijs vooraf.";

export const metadata: Metadata = {
  title: "Dakreiniging en dakcoating in Limburg",
  description: BESCHRIJVING,
  alternates: { canonical: "/regio/limburg" },
  openGraph: { title: "Dakreiniging en dakcoating in Limburg | MOS-X", description: BESCHRIJVING, url: "/regio/limburg", images: [{ url: "/images/Na%20bevel.jpg" }] },
};

const faqs = [
  { q: "Werken jullie in heel Limburg?", a: "Ja. We werken in alle 42 gemeentes van Limburg, van Lommel en Leopoldsburg tot Tessenderlo en Ham." },
  { q: "Wat kost een dakreiniging in Limburg?", a: "Dat hangt af van de oppervlakte van je dak, de helling, de bereikbaarheid en hoeveel mos er weg moet. Bereken je richtprijs in 60 seconden. Na een gratis plaatsbezoek krijg je een vaste prijs: offerte = factuur." },
  { q: "Hoe snel kunnen jullie langskomen?", a: "We plannen een gratis plaatsbezoek zo snel mogelijk, en ook het werk zelf plannen we snel in. Bel ons gerust, dan zoeken we samen een moment dat past." },
  { q: "Welke behandeling heeft mijn dak nodig?", a: "Dat hangt af van het type dak, de leeftijd en de staat ervan. Soms volstaat een professionele reiniging met een antimosbehandeling. Is je dak nog jong, dan beschermt MOS‑SELECT™ hydrofuge je pannen. Zijn ze verweerd, dan is MOS‑MAX™ dakcoating de beste oplossing. Met het MOS‑CARE™ onderhoudsplan houden we je dak daarna proper. Bij het gratis plaatsbezoek krijg je eerlijk advies." },
];

const inhoud: RegioInhoud = {
  naam: "Limburg",
  kruimel: [{ naam: "Regio's" }, { naam: "Limburg" }],
  oog: "Dakreiniging en dakcoating in Limburg",
  titel: <>Een proper, beschermd <em>en verzorgd dak.</em></>,
  intro: "Bij MOS-X adviseren we de juiste behandeling voor jouw dak, met eerlijk advies, professioneel vakmanschap en een vaste prijs vooraf.",
  vinkjes: [
    "10 jaar garantie op MOS‑MAX™ dakcoating",
    "Gratis plaatsbezoek, vaste prijs vooraf",
    "Je richtprijs online in 60 seconden",
  ],
  voor: "/images/Before bevel.jpg",
  na: "/images/Na bevel.jpg",
  kortVraag: "",
  kortAntwoord: "",
  locatieZin: "",
  focusProvincie: "limburg",
  kaartTekst: <>We werken in {TOTAAL_GEMEENTES} gemeentes in de provincies Antwerpen, Limburg en Vlaams&#8209;Brabant. Vul je postcode in en je krijgt meteen antwoord.</>,
  telling: PROVINCIE_TELLING,
  lokaalOog: "Dakreiniging in Limburg",
  lokaalTitel: <>Professionele dakreiniging <span>in Limburg.</span></>,
  lokaalIntro: "Limburg is de groenste provincie van Vlaanderen. Daarom stemmen we de aanpak telkens af op het type dak, de ligging en de staat van de dakbedekking.",
  secties: [
    { titel: "Het klimaat in Limburg", tekst: (<>
      <p>Limburg heeft een continentaler klimaat dan de kustprovincies, met warmere zomers maar ook hardere vorstperiodes in de winter. Die vorstcycli zijn bijzonder schadelijk voor daken die al met mos of korstmos bedekt zijn.</p>
      <p>Vocht dat in de poriën van dakpannen is doorgedrongen, zet uit bij vriesweer en veroorzaakt kleine maar aanhoudende scheurtjes. Na enkele winters zijn dakpannen poreuzer dan ooit.</p>
    </>) },
    { titel: "Bossen, boomgaarden en de Maasvallei", tekst: (<>
      <p>In de bosrijke Kempen, rond Lommel, Pelt en Peer, blijven daken door de schaduw van dichte bossen langdurig vochtig. Langs de Maasvallei trekt ochtendmist regelmatig over de woonwijken.</p>
      <p>In Haspengouw zorgen uitgestrekte boomgaarden in het najaar voor bladeren, pollen en sporen op de dakpannen. Dat organisch materiaal houdt pannen nat en geeft mos een ideale voedingsbodem.</p>
    </>) },
    { titel: "Dakreiniging en dakcoating in heel Limburg", tekst: (<>
      <p>Wie dakonderhoud uitstelt, riskeert verstopte goten, vochtproblemen en een dak dat vroeger aan vervanging toe is.</p>
      <p>Soms volstaat een professionele reiniging. Is je dak nog jong, dan beschermt MOS&#8209;SELECT<Tm t="™" /> hydrofuge je pannen. Zijn ze verweerd, dan is MOS&#8209;MAX<Tm t="™" /> dakcoating de beste oplossing. En met het MOS&#8209;CARE<Tm t="™" /> onderhoudsplan blijft je dak daarna proper. Je krijgt altijd eerlijk advies en een duidelijke offerte vooraf.</p>
    </>) },
  ],
  faqs,
  gemeentesTitel: "Alle 42 gemeentes in Limburg",
  gemeentes: gemeentesIn("limburg").map((g) => ({ naam: g.naam, href: `/regio/limburg/${g.slug}` })),
  resultaten: [
    { voor: "/images/herentals-voor.png", na: "/images/herentals-na.png" },
    { voor: "/images/olen-voor.png", na: "/images/olen-na.png" },
    { voor: "/images/koningshooikt-voor.jpg", na: "/images/koningshooikt-na.jpg" },
  ],
};

export default function LimburgPage() {
  return (
    <>
      <JsonLd data={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Dakreiniging en dakcoating in Limburg",
          serviceType: "Dakreiniging en dakcoating",
          description: BESCHRIJVING,
          url: `${SITE}/regio/limburg`,
          provider: { "@id": `${SITE}/#bedrijf` },
          areaServed: [{ "@type": "AdministrativeArea", name: "Provincie Limburg" },
            ...PROVINCIE_GEMEENTES["limburg"].map((naam) => ({ "@type": "City", name: naam }))],
        },
        faqSchema(faqs),
        kruimelSchema([["Limburg", "/regio/limburg"]]),
      ]} />
      <RegioPagina r={inhoud} />
    </>
  );
}
