import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageLayout from "@/components/page-layout";
import JsonLd from "@/components/json-ld";
import KennisbankOverzicht from "@/components/kennisbank-overzicht";
import { KENNISBANK_CSS } from "@/components/kennisbank-stijl";
import { ARTIKELS, KENNISBANK_ONLINE } from "@/lib/kennisbank";
import { SITE, kruimelSchema } from "@/lib/seo";

const BESCHRIJVING = "Eerlijke antwoorden van MOS-X op je vragen over dakreiniging, dakcoating, hydrofuge, dakonderhoud en prijzen. Praktisch advies rechtstreeks uit de praktijk.";

export const metadata: Metadata = {
  title: "Kennisbank: alles wat je moet weten over jouw dak",
  description: BESCHRIJVING,
  alternates: { canonical: "/kennisbank" },
  openGraph: { title: "Kennisbank: alles wat je moet weten over jouw dak | MOS-X", description: BESCHRIJVING, url: "/kennisbank" },
};

export default function Kennisbank() {
  if (!KENNISBANK_ONLINE) notFound();
  return (
    <PageLayout>
      <style>{KENNISBANK_CSS}</style>
      <JsonLd
        data={[
          kruimelSchema([["Kennisbank", "/kennisbank"]]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Kennisbank van MOS-X",
            description: BESCHRIJVING,
            url: `${SITE}/kennisbank`,
            inLanguage: "nl-BE",
            publisher: { "@id": `${SITE}/#bedrijf` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: ARTIKELS.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/kennisbank/${a.slug}`, name: a.titel.replace(/\u00AD/g, "") })),
            },
          },
        ]}
      />
      <KennisbankOverzicht />
    </PageLayout>
  );
}
