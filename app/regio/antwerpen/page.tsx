import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/json-ld";
import RegioPagina, { type RegioInhoud } from "@/components/regio-pagina";
import { GEMEENTES } from "@/lib/gemeentes";
import { SITE, faqSchema, kruimelSchema } from "@/lib/seo";

const BESCHRIJVING =
  "Dakreiniging, MOS-PLUS-hydrofuge en MOS-MAX-dakcoating in heel de provincie Antwerpen. Een behandeling op maat van je dak, met tot 10 jaar garantie, een gratis plaatsbezoek en een vaste prijs.";

export const metadata: Metadata = {
  title: "Dakreiniging en dakcoating in de provincie Antwerpen",
  description: BESCHRIJVING,
  alternates: { canonical: "/regio/antwerpen" },
  openGraph: { title: "Dakreiniging en dakcoating in de provincie Antwerpen | MOS-X", description: BESCHRIJVING, url: "/regio/antwerpen", images: [{ url: "/images/Na%20bevel.jpg" }] },
};

/** Gemeentes die al een eigen pagina hebben. */
const MET_PAGINA = new Set(["herentals"]);

const faqs = [
  { q: "Werken jullie in heel de provincie Antwerpen?", a: "Ja. We werken in alle 69 gemeentes van de provincie Antwerpen, van Brecht en Essen tot Mechelen en Mol." },
  { q: "Wat kost een dakreiniging in de provincie Antwerpen?", a: "Dat hangt af van de oppervlakte van je dak, de helling, de bereikbaarheid en hoeveel mos er weg moet. Bereken je richtprijs in 60 seconden. Na een gratis plaatsbezoek krijg je een vaste prijs: offerte = factuur." },
  { q: "Hoe snel kunnen jullie langskomen?", a: "We plannen een gratis plaatsbezoek zo snel mogelijk. Ook in het hoogseizoen plannen we het werk zelf binnen maximaal 2 weken in." },
  { q: "Welke behandeling heeft mijn dak nodig?", a: "Bij elke reiniging hoort een antimosbehandeling. Voor nieuwere daken in goede staat is MOS-PLUS een goede keuze, voor oudere daken die nog stevig zijn MOS-MAX. Bij het plaatsbezoek zeggen we eerlijk wat je dak nodig heeft." },
  { q: "Zeggen jullie ook nee?", a: "Ja. Heeft je dak veel gebarsten pannen, rot in het onderdak of lekken tot in de isolatie, dan helpt een reiniging of behandeling niet meer. Dan raden we je eerlijk een nieuw dak aan, ook al verliezen we zo de klus." },
];

const inhoud: RegioInhoud = {
  naam: "de provincie Antwerpen",
  kruimel: [{ naam: "Regio's" }, { naam: "Antwerpen" }],
  oog: "Provincie Antwerpen",
  titel: <>Dakreiniging en dakcoating <em>in de provincie Antwerpen.</em></>,
  intro: "Van een professionele dakreiniging tot een MOS-PLUS-hydrofuge of een MOS-MAX-dakcoating: bij MOS-X krijg je een behandeling die is afgestemd op het materiaal en de staat van jouw dak.",
  vinkjes: [
    "Tot 10 jaar garantie op MOS\u2011MAX",
    "Gratis plaatsbezoek, vaste prijs vooraf",
    "Je richtprijs online in 60 seconden",
  ],
  voor: "/images/Before bevel.jpg",
  na: "/images/Na bevel.jpg",
  kortVraag: "Wat is dakrenovatie, en wat kost het in de provincie Antwerpen?",
  kortAntwoord: "Dakrenovatie betekent dat je dak gereinigd, hersteld en beschermd wordt, in plaats van vervangen. In de provincie Antwerpen krijg je een vaste prijs na een gratis plaatsbezoek. Dat is maar een fractie van wat een nieuw dak kost, en je dak gaat tot 15 jaar langer mee.",
  locatieZin: "We werken in heel de provincie Antwerpen, van Brecht en Essen tot Mechelen en Mol. Het plaatsbezoek is gratis.",
  focusProvincie: "antwerpen",
  kaartTekst: <>We werken in {GEMEENTES.length} gemeentes in de provincies Antwerpen, Limburg en Vlaams&#8209;Brabant. Vul je postcode in en je krijgt meteen antwoord.</>,
  telling: (["antwerpen", "vlaams-brabant", "limburg"] as const).map((p) => ({ naam: p === "antwerpen" ? "Antwerpen" : p === "limburg" ? "Limburg" : "Vlaams-Brabant", aantal: GEMEENTES.filter((x) => x.provincie === p).length })),
  lokaalOog: "Dakwerken in de provincie Antwerpen",
  lokaalTitel: <>Een verzorgd dak, <span>van de Kempen tot de stad.</span></>,
  lokaalIntro: "Elk dak is anders. We stemmen de reiniging en de behandeling af op het type dak, de leeftijd en de staat ervan.",
  secties: [
    { titel: "Waarom groeit mos hier zo snel?", tekst: (<>
      <p>In de Kempen liggen veel woningen tussen bossen en hoge bomen, en langs de Kleine Nete, de Grote Nete en het Albertkanaal blijft vochtige lucht in het najaar lang hangen. Daken op het noorden drogen dan nauwelijks op. Ideale omstandigheden voor mos.</p>
      <p>Mos houdt water vast. Als dat water in de winter bevriest en ontdooit, scheurt het stilaan het oppervlak van je pannen open. Daarom raden we aan om er op tijd bij te zijn. Lees meer over <Link href="/diensten/dakontmossing">dakreiniging</Link>.</p>
    </>) },
    { titel: "Welke behandeling past bij jouw dak?", tekst: (<>
      <p>Elke klus start met een <Link href="/#dakcontrole">dakcontrole</Link>. We bekijken de pannen, de nokken, de goten en de doorvoeren, en beoordelen wat je dak echt nodig heeft.</p>
      <p>Na een <Link href="/diensten/dakontmossing">dakreiniging</Link> met antimosbehandeling kiezen we samen de bescherming: <Link href="/diensten/hydrofuge">MOS-PLUS</Link> voor nieuwere daken die hun kleur moeten behouden, of <Link href="/diensten/dakcoating">MOS-MAX</Link> voor daken die een volledig nieuwe beschermlaag nodig hebben.</p>
    </>) },
    { titel: "Appartementen, syndici en VME's", tekst: (<>
      <p>In en rond Antwerpen, Mechelen en Lier staan veel appartementsgebouwen. Voor een syndicus of VME maken we een aparte offerte, met cijfers voor de algemene vergadering en een planning die niemand weken hindert. Meer info op onze pagina <Link href="/zakelijk">voor bedrijven</Link>.</p>
    </>) },
    { titel: "Zeggen jullie ook nee?", tekst: (<>
      <p>Ja. Heeft je dak veel gebarsten pannen, rot in het onderdak of lekken tot in de isolatie, dan helpt reinigen en behandelen niet meer. Dan raden we je eerlijk een nieuw dak aan, ook al verliezen we zo de klus.</p>
    </>) },
  ],
  faqs,
  gemeentesTitel: "Alle 69 gemeentes in de provincie Antwerpen",
  gemeentes: GEMEENTES.filter((g) => g.provincie === "antwerpen")
    .map((g) => ({ naam: g.naam, href: MET_PAGINA.has(g.slug) ? `/regio/antwerpen/${g.slug}` : undefined })),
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
          serviceType: "Dakreiniging, hydrofuge en dakcoating",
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
