import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/json-ld";
import RegioPagina, { type RegioInhoud } from "@/components/regio-pagina";
import { GEMEENTES } from "@/lib/gemeentes";
import { SITE, faqSchema, kruimelSchema } from "@/lib/seo";

const BESCHRIJVING =
  "Dakreiniging, MOS-PLUS en MOS-MAX-dakcoating in heel de provincie Antwerpen, vanuit Grobbendonk. Van de Kempen tot rond Antwerpen. Gratis plaatsbezoek en een vaste prijs vooraf.";

export const metadata: Metadata = {
  title: "Dakreiniging en dakcoating in de provincie Antwerpen",
  description: BESCHRIJVING,
  alternates: { canonical: "/regio/antwerpen" },
  openGraph: { title: "Dakreiniging en dakcoating in de provincie Antwerpen | MOS-X", description: BESCHRIJVING, url: "/regio/antwerpen", images: [{ url: "/images/Na%20bevel.jpg" }] },
};

/** Gemeentes die al een eigen pagina hebben. */
const MET_PAGINA = new Set(["herentals"]);

const faqs = [
  { q: "Werken jullie in heel de provincie Antwerpen?", a: "Ja. We werken vanuit Grobbendonk, in het midden van de provincie. Het grootste deel van de 69 gemeentes ligt binnen een uur rijden. In de Kempen en rond Herentals, Lier en Zoersel zijn we bijna elke week aan het werk." },
  { q: "Wat kost een dakreiniging in de provincie Antwerpen?", a: "Dat hangt af van de oppervlakte van je dak, de helling, de bereikbaarheid en hoeveel mos er weg moet. Bereken je richtprijs in 60 seconden. Na een gratis plaatsbezoek krijg je een vaste prijs: offerte = factuur." },
  { q: "Hoe snel kunnen jullie langskomen?", a: "We plannen een gratis plaatsbezoek zo snel mogelijk. Ook in het hoogseizoen plannen we het werk zelf binnen maximaal 2 weken in." },
  { q: "Welke behandeling heeft mijn dak nodig?", a: "Bij elke reiniging hoort een antimosbehandeling. Voor nieuwere daken in goede staat is MOS-PLUS een goede keuze, voor oudere daken die nog stevig zijn MOS-MAX. Bij het plaatsbezoek zeggen we eerlijk wat je dak nodig heeft." },
  { q: "Zeggen jullie ook nee?", a: "Ja. Heeft je dak veel gebarsten pannen, rot in het onderdak of lekken tot in de isolatie, dan helpt een reiniging of behandeling niet meer. Dan raden we je eerlijk een nieuw dak aan, ook al verliezen we zo de klus." },
];

const inhoud: RegioInhoud = {
  naam: "de provincie Antwerpen",
  kruimel: [{ naam: "Regio's" }, { naam: "Antwerpen" }],
  oog: "Dakwerken in heel de provincie Antwerpen",
  titel: <>Dakrenovatie in de provincie Antwerpen: <em>bespaar duizenden euro&apos;s op een nieuw dak.</em></>,
  intro: "Dakrenovatie in de provincie Antwerpen, of dakbehandeling zoals wij het noemen, gaat over dakpannen redden die nog jaren meekunnen. Een nieuw dak kost al snel een veelvoud. Een behandeling kost daar een fractie van, en geeft je een dak dat er weer als nieuw uitziet.",
  vinkjes: [
    "Vanuit Grobbendonk snel in Herentals, Lier, Zoersel en de rest van de Kempen",
    "We zeggen eerlijk wanneer je dak toch vervangen moet worden",
    "Vrijstaande woningen, rijwoningen en appartementen in heel de provincie",
  ],
  voor: "/images/Before bevel.jpg",
  na: "/images/Na bevel.jpg",
  kortVraag: "Wat is dakrenovatie, en wat kost het in de provincie Antwerpen?",
  kortAntwoord: "Dakrenovatie betekent dat je dak gereinigd, hersteld en beschermd wordt, in plaats van vervangen. In de provincie Antwerpen krijg je een vaste prijs na een gratis plaatsbezoek. Dat is maar een fractie van wat een nieuw dak kost, en je dak gaat tot 15 jaar langer mee.",
  locatieZin: "We werken in heel de provincie Antwerpen, van Brecht en Essen tot Mechelen en Mol. Het plaatsbezoek is gratis.",
  focusProvincie: "antwerpen",
  kaartTekst: <>We rijden naar {GEMEENTES.length} gemeentes in de provincies Antwerpen, Limburg en Vlaams&#8209;Brabant. Vul je postcode in en je krijgt meteen antwoord.</>,
  telling: (["antwerpen", "vlaams-brabant", "limburg"] as const).map((p) => ({ naam: p === "antwerpen" ? "Antwerpen" : p === "limburg" ? "Limburg" : "Vlaams-Brabant", aantal: GEMEENTES.filter((x) => x.provincie === p).length })),
  lokaalOog: "Lokaal in heel de provincie",
  lokaalTitel: <>Dakreiniging in de provincie Antwerpen: <span>van de Kempen tot de rand van de stad.</span></>,
  lokaalIntro: "De provincie Antwerpen heeft niet één soort dak, maar verschillende. We stemmen het werk af op waar je woont, welk dak je hebt en hoe zwaar het het te verduren heeft gehad.",
  secties: [
    { titel: "Daarom groeit mos hier sneller dan je denkt", tekst: (<>
      <p>Het klimaat is hier niet extreem, maar op lange termijn wel genadeloos. In de Kempen liggen veel woningen tussen bossen en hoge bomen, en langs de Kleine Nete, de Grote Nete en het Albertkanaal blijft vochtige lucht in het najaar lang hangen. Daken op het noorden drogen dan nauwelijks op voor de volgende regenbui.</p>
      <p>Het mos breekt je dak niet zelf af, maar het houdt wel water vast. Als dat water in de winter bevriest en weer ontdooit, scheurt de vorst stilaan het oppervlak van je pannen en leien open. Daarom raden we aan om er op tijd bij te zijn. Lees meer op onze pagina over <Link href="/diensten/dakontmossing">dakreiniging</Link>.</p>
    </>) },
    { titel: "Zo werken we vanuit Grobbendonk", tekst: (<>
      <p>We wonen in Grobbendonk. Daardoor zijn we snel in Herentals, Zandhoven, Vorselaar, Nijlen en Zoersel, en rijden we ook geregeld naar Lier, Schilde, Brecht en Geel. Elke klus start hetzelfde: met een <Link href="/#dakcontrole">dakcontrole</Link>, waarbij we de staat van je pannen, de nokken, de goten en de doorvoeren bekijken, en beoordelen of een behandeling echt de juiste keuze is voor jouw dak.</p>
      <p>Is het antwoord ja, dan starten we met een zachte <Link href="/diensten/dakontmossing">dakreiniging</Link> die mos, algen en korstmos verwijdert zonder het oppervlak te beschadigen. Daarna kiezen we de behandeling volgens de staat van je dak: <Link href="/diensten/dakcoating">MOS-MAX</Link> voor daken die een stevige, duurzame beschermlaag nodig hebben, en <Link href="/diensten/hydrofuge">MOS-PLUS</Link> voor nieuwere daken die vooral bescherming nodig hebben en hun kleur moeten behouden.</p>
    </>) },
    { titel: "Woningen en appartementen vragen een andere aanpak", tekst: (<>
      <p>In en rond Antwerpen, Mechelen en Lier staan veel appartementsgebouwen met een syndicus of VME. Daar verloopt de beslissing anders dan bij een vrijstaande woning: het bestuur heeft cijfers nodig voor de algemene vergadering, een planning die niemand weken hindert, en een eerlijk antwoord op wat er gebeurt als ze nog twee jaar wachten. Daarvoor hebben we een aparte aanpak <Link href="/zakelijk">voor bedrijven, syndici en VME&apos;s</Link>. Voor een vrijstaande woning is het meestal eenvoudiger: je krijgt een prijs, een datum en een afgewerkte klus.</p>
      <p>En het belangrijkste: soms zeggen we nee. Heeft je dak veel gebarsten pannen, rot in het onderdak of lekken tot in de isolatie, dan helpt reinigen en behandelen niet meer. Dan raden we je aan een offerte voor een nieuw dak te vragen, ook al verliezen we zo de klus. We zeggen liever vroeg nee dan je te laten betalen voor iets dat je probleem niet oplost.</p>
    </>) },
    { titel: "De gemeentes waar we naartoe rijden", tekst: (<>
      <p>We wonen in Grobbendonk, in het midden van de provincie. Het grootste deel van de provincie ligt daardoor binnen een uur rijden. In Herentals, Zandhoven, Vorselaar, Nijlen, Herenthout en Zoersel zijn we bijna wekelijks. Naar Brecht, Brasschaat, Lier, Mechelen en Mol rijden we wanneer we er meerdere daken in dezelfde ronde hebben.</p>
      <p>Vorstschade is de meest voorkomende reden waarom dakpannen hier vervangen moeten worden. Toch maakt iemand die echt op je dak staat de veiligste inschatting. Daarom is het plaatsbezoek altijd gratis.</p>
    </>) },
  ],
  faqs,
  gemeentesTitel: "Alle 69 gemeentes in de provincie Antwerpen",
  gemeentes: GEMEENTES.filter((g) => g.provincie === "antwerpen")
    .sort((a, b) => a.km - b.km)
    .map((g) => ({ naam: g.naam, km: g.km, href: MET_PAGINA.has(g.slug) ? `/regio/antwerpen/${g.slug}` : undefined })),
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
