import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/json-ld";
import RegioPagina, { type RegioInhoud } from "@/components/regio-pagina";
import { GEMEENTES, gemeente } from "@/lib/gemeentes";
import { SITE, faqSchema, kruimelSchema } from "@/lib/seo";

const g = gemeente("herentals")!;

const BESCHRIJVING =
  "Dakreiniging, MOS-PLUS-hydrofuge en MOS-MAX-dakcoating in Herentals, Morkhoven en Noorderwijk. Een behandeling op maat van je dak, met tot 10 jaar garantie, een gratis plaatsbezoek en een vaste prijs.";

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
  { q: "Welke behandeling heeft mijn dak nodig?", a: "Na elke reiniging volgt een antimosbehandeling. Voor nieuwere daken in goede staat is MOS-PLUS een goede keuze, voor oudere daken die nog stevig zijn MOS-MAX. Bij het plaatsbezoek zeggen we eerlijk wat je dak nodig heeft." },
];

const naamVan = (slug: string) => GEMEENTES.find((x) => x.slug === slug)?.naam ?? slug;

const inhoud: RegioInhoud = {
  naam: "Herentals",
  kruimel: [{ naam: "Antwerpen", href: "/regio/antwerpen" }, { naam: "Herentals" }],
  oog: "Herentals, Morkhoven en Noorderwijk",
  titel: <>Dakreiniging en dakcoating <em>in Herentals.</em></>,
  intro: "Van een professionele dakreiniging tot een MOS-PLUS-hydrofuge of een MOS-MAX-dakcoating: bij MOS-X krijg je een behandeling die is afgestemd op het materiaal en de staat van jouw dak.",
  vinkjes: [
    "Tot 10 jaar garantie op MOS\u2011MAX",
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
  lokaalOog: "Dakwerken in Herentals",
  lokaalTitel: <>Een verzorgd dak <span>in Herentals.</span></>,
  lokaalIntro: "Elk dak is anders. We stemmen de reiniging en de behandeling af op het type dak, de leeftijd en de staat ervan.",
  secties: [
    { titel: "Waarom groeit mos in Herentals zo snel?", tekst: (<>
      <p>Herentals ligt in het hart van de Kempen, tussen de Kleine Nete en het Albertkanaal, met veel groen en bos rond de stad. In het najaar blijft vochtige lucht er lang hangen, en daken op het noorden of onder hoge bomen drogen nauwelijks op. Ideale omstandigheden voor mos.</p>
      <p>Mos houdt water vast. Als dat water in de winter bevriest en ontdooit, scheurt het stilaan het oppervlak van je pannen open. Daarom raden we aan om er op tijd bij te zijn. Lees meer over <Link href="/diensten/dakontmossing">dakreiniging</Link>.</p>
    </>) },
    { titel: "Welke behandeling past bij jouw dak?", tekst: (<>
      <p>Elke klus start met een <Link href="/#dakcontrole">dakcontrole</Link>. We bekijken de pannen, de nokken, de goten en de doorvoeren, en beoordelen wat je dak echt nodig heeft.</p>
      <p>Na een <Link href="/diensten/dakontmossing">dakreiniging</Link> met antimosbehandeling kiezen we samen de bescherming: <Link href="/diensten/hydrofuge">MOS-PLUS</Link> voor nieuwere daken die hun kleur moeten behouden, of <Link href="/diensten/dakcoating">MOS-MAX</Link> voor daken die een volledig nieuwe beschermlaag nodig hebben.</p>
    </>) },
    { titel: "Appartementen, syndici en VME's", tekst: (<>
      <p>Voor een appartementsgebouw met een syndicus of VME maken we een aparte offerte, met cijfers voor de algemene vergadering en een planning die niemand weken hindert. Meer info op onze pagina <Link href="/zakelijk">voor bedrijven</Link>.</p>
    </>) },
    { titel: "Zeggen jullie ook nee?", tekst: (<>
      <p>Ja. Heeft je dak veel gebarsten pannen, rot in het onderdak of lekken tot in de isolatie, dan helpt reinigen en behandelen niet meer. Dan raden we je eerlijk een nieuw dak aan, ook al verliezen we zo de klus.</p>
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
          serviceType: "Dakreiniging, hydrofuge en dakcoating",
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
