import type { Metadata } from "next";
import { GEMEENTES, PROV_NAAM, gemeente, type ProvSlug } from "@/lib/gemeentes";
import type { GemeenteInhoud } from "@/components/gemeente-pagina";
import { SITE, faqSchema, kruimelSchema } from "@/lib/seo";

/** Het klimaat per provincie: echte, lokale omstandigheden die mosgroei bepalen. */
const KLIMAAT: Record<ProvSlug, string> = {
  "antwerpen": "In de provincie Antwerpen zorgt de combinatie van maritieme invloeden vanuit de Schelde, industriële neerslag rond de haven en de vochtige, bosrijke Kempen voor ideale omstandigheden voor mosgroei. Daken blijven hier langer vochtig, zeker onder hoge bomen of op het noorden.",
  "limburg": "Limburg heeft een continentaler klimaat dan de rest van Vlaanderen, met warmere zomers maar ook hardere vorstperiodes. Bossen, heide en boomgaarden zorgen voor schaduw en organisch materiaal op de pannen, waardoor daken lang vochtig blijven en mos snel kiemt.",
  "vlaams-brabant": "Vlaams-Brabant heeft een gematigd zeeklimaat met veel groen: de Dijle- en Demervallei, het Zoniënwoud en tuinen met hoge bomen. Vochtige lucht blijft hier vaak lang hangen, waardoor daken minder snel opdrogen en mos en algen zich makkelijk vastzetten.",
};

const IMG_VOOR_NA = [
  { voor: "/images/herentals-voor.png", na: "/images/herentals-na.png" },
  { voor: "/images/olen-voor.png", na: "/images/olen-na.png" },
  { voor: "/images/koningshooikt-voor.jpg", na: "/images/koningshooikt-na.jpg" },
  { voor: "/images/Before bevel.jpg", na: "/images/Na bevel.jpg" },
];

export const gemeenteHref = (slug: string) => {
  const g = gemeente(slug);
  return g ? `/regio/${g.provincie}/${g.slug}` : "/";
};

const naamVan = (slug: string) => GEMEENTES.find((x) => x.slug === slug)?.naam ?? slug;

function lijst(namen: string[]) {
  return namen.length > 1 ? `${namen.slice(0, -1).join(", ")} en ${namen[namen.length - 1]}` : namen[0] ?? "";
}

export function gemeenteFaqs(naam: string, postcodes: string[]) {
  return [
    { q: `Werkt MOS-X in ${naam}?`, a: `Ja. We werken in heel ${naam}${postcodes.length ? ` (postcode ${lijst(postcodes)})` : ""} en in de gemeentes errond.` },
    { q: `Wat kost een dakreiniging in ${naam}?`, a: "Dat hangt af van de oppervlakte van je dak, de helling, de bereikbaarheid en hoeveel mos er weg moet. Bereken je richtprijs in 60 seconden. Na een gratis plaatsbezoek krijg je een vaste prijs: offerte = factuur." },
    { q: `Hoe snel kunnen jullie in ${naam} langskomen?`, a: "We plannen een gratis plaatsbezoek zo snel mogelijk, en ook het werk zelf plannen we snel in. Bel ons gerust, dan zoeken we samen een moment dat past." },
    { q: "Welke behandeling heeft mijn dak nodig?", a: "Dat hangt af van het type dak, de leeftijd en de staat ervan. Soms volstaat een professionele reiniging met een antimosbehandeling, soms is een dakcoating de beste oplossing. Bij het gratis plaatsbezoek krijg je eerlijk advies." },
  ];
}

/** Standaardinhoud voor een gemeentepagina, opgebouwd uit echte gegevens (provincie, postcodes, buurgemeentes). */
export function gemeenteInhoud(slug: string): GemeenteInhoud | null {
  const g = gemeente(slug);
  if (!g) return null;
  const prov = PROV_NAAM[g.provincie];
  const buren = g.buren.map(naamVan);
  const i = GEMEENTES.indexOf(g) % IMG_VOOR_NA.length;
  const hero = IMG_VOOR_NA[i];
  return {
    naam: g.naam,
    provincie: { naam: prov, href: `/regio/${g.provincie}` },
    deelgemeenten: [],
    voor: hero.voor,
    na: hero.na,
    lokaal: [
      { titel: `Het klimaat in ${g.naam}`, tekst: (<>
        <p>{KLIMAAT[g.provincie]}</p>
        <p>Mos houdt water vast. Als dat water in de winter bevriest en ontdooit, scheurt het stilaan het oppervlak van je pannen open. Wie dakonderhoud uitstelt, riskeert verstopte goten, vochtproblemen en op termijn een dak dat vroeger aan vervanging toe is.</p>
      </>) },
      { titel: `Dakreiniging en dakcoating in ${g.naam}`, tekst: (<>
        <p>MOS-X voert dakreiniging en dakcoating uit in heel {g.naam}{g.postcodes.length ? ` (${lijst(g.postcodes)})` : ""}{buren.length ? `, en ook in ${lijst(buren.slice(0, 4))}` : ""}.</p>
        <p>Soms volstaat een professionele reiniging, soms is een dakcoating de beste oplossing. Je krijgt altijd eerlijk advies en een duidelijke offerte vooraf.</p>
      </>) },
    ],
    resultaten: IMG_VOOR_NA.filter((x) => x !== hero).slice(0, 3),
    buren: g.buren.map((s) => ({ naam: naamVan(s), href: gemeenteHref(s) })).sort((a, b) => a.naam.localeCompare(b.naam, "nl")),
    faqs: gemeenteFaqs(g.naam, g.postcodes),
  };
}

export function gemeenteMetadata(slug: string): Metadata {
  const g = gemeente(slug);
  if (!g) return {};
  const pad = `/regio/${g.provincie}/${g.slug}`;
  const beschrijving = `Dakontmossing en dakcoating in ${g.naam}. MOS-X reinigt, beschermt en vernieuwt je dak, met tot 10 jaar garantie op dakcoating, een gratis plaatsbezoek en een vaste prijs vooraf.`;
  return {
    title: `Dakontmossing en dakcoating in ${g.naam}`,
    description: beschrijving,
    alternates: { canonical: pad },
    openGraph: { title: `Dakontmossing en dakcoating in ${g.naam} | MOS-X`, description: beschrijving, url: pad, images: [{ url: "/images/Na%20bevel.jpg" }] },
  };
}

export function gemeenteSchema(slug: string) {
  const g = gemeente(slug)!;
  const pad = `/regio/${g.provincie}/${g.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Dakontmossing en dakcoating in ${g.naam}`,
      serviceType: "Dakreiniging en dakcoating",
      url: `${SITE}${pad}`,
      provider: { "@id": `${SITE}/#bedrijf` },
      areaServed: { "@type": "City", name: g.naam, containedInPlace: { "@type": "AdministrativeArea", name: `Provincie ${PROV_NAAM[g.provincie]}` } },
    },
    faqSchema(gemeenteFaqs(g.naam, g.postcodes)),
    kruimelSchema([[PROV_NAAM[g.provincie], `/regio/${g.provincie}`], [g.naam, pad]]),
  ];
}
