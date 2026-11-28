import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/json-ld";
import RegioPagina, { type RegioInhoud } from "@/components/regio-pagina";
import { GEMEENTES, gemeente } from "@/lib/gemeentes";
import { SITE, faqSchema, kruimelSchema } from "@/lib/seo";

const g = gemeente("herentals")!;

const BESCHRIJVING =
  "Dakreiniging, MOS-PLUS en MOS-MAX-dakcoating in Herentals, Morkhoven en Noorderwijk. Vanuit Grobbendonk op 6 km. Gratis plaatsbezoek en een vaste prijs vooraf.";

export const metadata: Metadata = {
  title: "Dakreiniging en dakcoating in Herentals",
  description: BESCHRIJVING,
  alternates: { canonical: "/regio/antwerpen/herentals" },
  openGraph: { title: "Dakreiniging en dakcoating in Herentals | MOS-X", description: BESCHRIJVING, url: "/regio/antwerpen/herentals", images: [{ url: "/images/herentals-na.png" }] },
};

const faqs = [
  { q: "Komt MOS-X tot in Herentals?", a: "Ja. We wonen in Grobbendonk, op zo'n 6 km van Herentals. We werken in Herentals-centrum en in de deelgemeenten Morkhoven en Noorderwijk." },
  { q: "Wat kost een dakreiniging in Herentals?", a: "Dat hangt af van de oppervlakte van je dak, de helling, de bereikbaarheid en hoeveel mos er weg moet. Bereken je richtprijs in 60 seconden. Na een gratis plaatsbezoek krijg je een vaste prijs: offerte = factuur." },
  { q: "Hoe snel kunnen jullie in Herentals langskomen?", a: "Omdat we vlakbij wonen, plannen we een gratis plaatsbezoek in Herentals zo snel mogelijk. Ook in het hoogseizoen plannen we het werk zelf binnen maximaal 2 weken in." },
  { q: "Hebben jullie al daken in Herentals gedaan?", a: "Ja. Bovenaan deze pagina zie je een dak met betonpannen in Herentals, voor en na een dakreiniging en dakcoating." },
  { q: "Welke behandeling heeft mijn dak in Herentals nodig?", a: "Na elke reiniging volgt een antimosbehandeling. Voor nieuwere daken in goede staat is MOS-PLUS een goede keuze, voor oudere daken die nog stevig zijn MOS-MAX. Bij het plaatsbezoek zeggen we eerlijk wat je dak nodig heeft." },
];

const naamVan = (slug: string) => GEMEENTES.find((x) => x.slug === slug)?.naam ?? slug;
const buren = g.buren.slice(0, 4).map(naamVan);

const inhoud: RegioInhoud = {
  naam: "Herentals",
  kruimel: [{ naam: "Antwerpen", href: "/regio/antwerpen" }, { naam: "Herentals" }],
  oog: "Dakwerken in Herentals, Morkhoven en Noorderwijk",
  titel: <>Dakreiniging in Herentals: <em>geen nieuw dak, wel een dak als nieuw.</em></>,
  intro: "Je dak laten reinigen en behandelen gaat over pannen redden die nog jaren mee kunnen. Een nieuw dak kost al snel een veelvoud. Met een reiniging en een MOS-PLUS- of MOS-MAX-behandeling ziet je dak in Herentals er weer als nieuw uit, voor een fractie van die prijs.",
  vinkjes: [
    `Op 6 km van Grobbendonk, ook in Morkhoven en Noorderwijk`,
    "We zeggen eerlijk wanneer je dak toch vervangen moet worden",
    "Vrijstaande woningen, rijwoningen en appartementen in heel Herentals",
  ],
  voor: "/images/herentals-voor.png",
  na: "/images/herentals-na.png",
  kortVraag: "Wat is een dakreiniging met behandeling, en wat kost het in Herentals?",
  kortAntwoord: "Bij een dakreiniging met behandeling wordt je dak gereinigd, hersteld waar nodig en beschermd, in plaats van vervangen. De prijs hangt af van je dak. In Herentals krijg je een vaste prijs na een gratis plaatsbezoek, en dat is maar een fractie van wat een nieuw dak kost.",
  locatieZin: `We werken in heel Herentals, ook in Morkhoven en Noorderwijk, en in de buurgemeentes ${buren.slice(0, 3).join(", ")} en ${buren[3]}. Het plaatsbezoek is gratis.`,
  focusGemeente: g.kaart,
  lokaalOog: "Lokaal in Herentals",
  lokaalTitel: <>Dakreiniging in Herentals: <span>van het centrum tot Morkhoven en Noorderwijk.</span></>,
  lokaalIntro: "Herentals heeft niet één soort dak. We stemmen het werk af op waar je woont, welk dak je hebt en hoe zwaar het het te verduren heeft gehad.",
  secties: [
    { titel: "Daarom groeit mos in Herentals sneller dan je denkt", tekst: (<>
      <p>Herentals ligt in het hart van de Kempen, tussen de Kleine Nete en het Albertkanaal, met veel groen en bos rond de stad. In het najaar blijft vochtige lucht er lang hangen, en daken op het noorden of onder hoge bomen drogen dan nauwelijks op voor de volgende regenbui. Ideale omstandigheden voor mos.</p>
      <p>Het mos breekt je dak niet zelf af, maar het houdt wel water vast. Als dat water in de winter bevriest en weer ontdooit, scheurt de vorst stilaan het oppervlak van je pannen open. Daarom raden we aan om er op tijd bij te zijn. Lees meer op onze pagina over <Link href="/diensten/dakontmossing">dakreiniging</Link>.</p>
    </>) },
    { titel: "Zo werken we in Herentals, vanuit Grobbendonk", tekst: (<>
      <p>We wonen in Grobbendonk, op zo&apos;n 6 km van Herentals. Elke klus start hetzelfde: met een <Link href="/#dakcontrole">dakcontrole</Link>, waarbij we de staat van je pannen, de nokken, de goten en de doorvoeren bekijken, en beoordelen of een behandeling echt de juiste keuze is voor jouw dak.</p>
      <p>Is het antwoord ja, dan starten we met een zachte <Link href="/diensten/dakontmossing">dakreiniging</Link> die mos, algen en korstmos verwijdert zonder het oppervlak te beschadigen. Daarna kiezen we de behandeling volgens de staat van je dak: <Link href="/diensten/dakcoating">MOS-MAX</Link> voor daken die een stevige, duurzame beschermlaag nodig hebben, en <Link href="/diensten/hydrofuge">MOS-PLUS</Link> voor nieuwere daken die vooral bescherming nodig hebben en hun kleur moeten behouden.</p>
    </>) },
    { titel: "Woningen en appartementen vragen een andere aanpak", tekst: (<>
      <p>Voor een appartementsgebouw met een syndicus of VME verloopt de beslissing anders dan voor een vrijstaande woning: het bestuur heeft cijfers nodig voor de algemene vergadering en een planning die niemand weken hindert. Daarvoor hebben we een aparte aanpak <Link href="/zakelijk">voor bedrijven, syndici en VME&apos;s</Link>. Voor een woning is het meestal eenvoudiger: je krijgt een prijs, een datum en een afgewerkte klus.</p>
      <p>En het belangrijkste: soms zeggen we nee. Heeft je dak veel gebarsten pannen, rot in het onderdak of lekken tot in de isolatie, dan helpt reinigen en behandelen niet meer. Dan raden we je eerlijk een nieuw dak aan, ook al verliezen we zo de klus.</p>
    </>) },
    { titel: "Ook in de buurt van Herentals", tekst: (<>
      <p>Vanuit Grobbendonk zijn we ook snel in de buurgemeentes van Herentals: {g.buren.map(naamVan).join(", ")}. Hebben we meerdere daken in dezelfde buurt, dan plannen we ze samen in één ronde.</p>
      <p>Bekijk ook ons werk in heel <Link href="/regio/antwerpen">de provincie Antwerpen</Link>.</p>
    </>) },
  ],
  faqs,
  gemeentesTitel: "Ook actief in de buurt van Herentals",
  gemeentes: g.buren.map((s) => {
    const b = GEMEENTES.find((x) => x.slug === s)!;
    return { naam: b.naam, km: b.km };
  }),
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
