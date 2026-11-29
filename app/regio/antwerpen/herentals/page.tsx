import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import RegioPagina, { type RegioInhoud } from "@/components/regio-pagina";
import { GEMEENTES, gemeente } from "@/lib/gemeentes";
import { SITE, faqSchema, kruimelSchema } from "@/lib/seo";

const g = gemeente("herentals")!;

const BESCHRIJVING =
  "Professionele dakreiniging en dakcoating in Herentals, Morkhoven en Noorderwijk. Eerlijk advies, tot 10 jaar garantie op dakcoating, een gratis plaatsbezoek en een vaste prijs vooraf.";

export const metadata: Metadata = {
  title: "Dakreiniging en dakcoating in Herentals",
  description: BESCHRIJVING,
  alternates: { canonical: "/regio/antwerpen/herentals" },
  openGraph: { title: "Dakreiniging en dakcoating in Herentals | MOS-X", description: BESCHRIJVING, url: "/regio/antwerpen/herentals", images: [{ url: "/images/herentals-na.png" }] },
};

const faqs = [
  { q: "Werkt MOS-X in Herentals?", a: "Ja. We werken in heel Herentals, ook in de deelgemeenten Morkhoven en Noorderwijk, en in de gemeentes errond." },
  { q: "Wat kost een dakreiniging in Herentals?", a: "Dat hangt af van de oppervlakte van je dak, de helling, de bereikbaarheid en hoeveel mos er weg moet. Bereken je richtprijs in 60 seconden. Na een gratis plaatsbezoek krijg je een vaste prijs: offerte = factuur." },
  { q: "Hoe snel kunnen jullie in Herentals langskomen?", a: "We plannen een gratis plaatsbezoek zo snel mogelijk. Ook in het hoogseizoen plannen we het werk zelf binnen maximaal 2 weken in." },
  { q: "Hebben jullie al daken in Herentals gedaan?", a: "Ja. Bovenaan deze pagina zie je een dak met betonpannen in Herentals, voor en na een dakreiniging en dakcoating." },
  { q: "Welke behandeling heeft mijn dak nodig?", a: "Dat hangt af van het type dak, de leeftijd en de staat ervan. Soms volstaat een professionele reiniging met een antimosbehandeling, soms is een dakcoating de beste oplossing. Bij het gratis plaatsbezoek krijg je eerlijk advies." },
];

const naamVan = (slug: string) => GEMEENTES.find((x) => x.slug === slug)?.naam ?? slug;

const inhoud: RegioInhoud = {
  naam: "Herentals",
  kruimel: [{ naam: "Antwerpen", href: "/regio/antwerpen" }, { naam: "Herentals" }],
  oog: "Herentals, Morkhoven en Noorderwijk",
  titel: <>Dakreiniging en dakcoating <em>in Herentals.</em></>,
  intro: "Professionele dakreiniging en dakcoating in Herentals, Morkhoven en Noorderwijk. Eerlijk advies, een vaste prijs vooraf en garantie op de uitgevoerde werken.",
  vinkjes: [
    "Tot 10 jaar garantie op dakcoating",
    "Gratis plaatsbezoek, vaste prijs vooraf",
    "Je richtprijs online in 60 seconden",
  ],
  voor: "/images/herentals-voor.png",
  na: "/images/herentals-na.png",
  kortVraag: "",
  kortAntwoord: "",
  locatieZin: "",
  focusGemeente: g.kaart,
  kaartTekst: <>We werken in {GEMEENTES.length} gemeentes in de provincies Antwerpen, Limburg en Vlaams&#8209;Brabant. Vul je postcode in en je krijgt meteen antwoord.</>,
  telling: (["antwerpen", "vlaams-brabant", "limburg"] as const).map((p) => ({ naam: p === "antwerpen" ? "Antwerpen" : p === "limburg" ? "Limburg" : "Vlaams-Brabant", aantal: GEMEENTES.filter((x) => x.provincie === p).length })),
  lokaalOog: "Dakreiniging in Herentals",
  lokaalTitel: <>Professionele dakreiniging <span>in Herentals.</span></>,
  lokaalIntro: "Herentals ligt in het hart van de Kempen. Daarom stemmen we de aanpak telkens af op het type dak, de ligging en de staat van de dakbedekking.",
  secties: [
    { titel: "Het klimaat in Herentals", tekst: (<>
      <p>Herentals ligt tussen de Kleine Nete en het Albertkanaal, met veel groen en bos rond de stad. In het najaar blijft vochtige lucht er lang hangen, en daken op het noorden of onder hoge bomen drogen nauwelijks op. Ideale omstandigheden voor mosgroei.</p>
      <p>Mos houdt water vast. Als dat water in de winter bevriest en ontdooit, scheurt het stilaan het oppervlak van je pannen open. Wie dakonderhoud uitstelt, riskeert verstopte goten, vochtproblemen en op termijn een dak dat vroeger aan vervanging toe is.</p>
    </>) },
    { titel: "Dakreiniging en dakcoating in Herentals", tekst: (<>
      <p>Of je nu in het centrum van Herentals woont, in Morkhoven of in Noorderwijk, MOS-X voert dakreiniging en dakcoating uit in heel de gemeente.</p>
      <p>Soms volstaat een professionele reiniging, soms is een dakcoating de beste oplossing. Je krijgt altijd eerlijk advies en een duidelijke offerte vooraf.</p>
    </>) },
  ],
  faqs,
  gemeentesTitel: "Ook actief rond Herentals",
  gemeentes: g.buren.map((s) => ({ naam: naamVan(s) })),
  resultaten: [
    { voor: "/images/olen-voor.png", na: "/images/olen-na.png" },
    { voor: "/images/koningshooikt-voor.jpg", na: "/images/koningshooikt-na.jpg" },
    { voor: "/images/Before bevel.jpg", na: "/images/Na bevel.jpg" },
  ],
};

export default function HerentalsPage() {
  return (
    <>
      <JsonLd data={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Dakreiniging en dakcoating in Herentals",
          serviceType: "Dakreiniging en dakcoating",
          description: BESCHRIJVING,
          url: `${SITE}/regio/antwerpen/herentals`,
          provider: { "@id": `${SITE}/#bedrijf` },
          areaServed: [{ "@type": "City", name: "Herentals", containedInPlace: { "@type": "AdministrativeArea", name: "Provincie Antwerpen" } },
            { "@type": "Place", name: "Morkhoven" }, { "@type": "Place", name: "Noorderwijk" }],
        },
        faqSchema(faqs),
        kruimelSchema([["Antwerpen", "/regio/antwerpen"], ["Herentals", "/regio/antwerpen/herentals"]]),
      ]} />
      <RegioPagina r={inhoud} />
    </>
  );
}
