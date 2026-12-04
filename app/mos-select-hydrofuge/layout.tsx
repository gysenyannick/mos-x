import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { dienstSchema, kruimelSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "MOS-SELECT™ hydrofuge met 5 jaar garantie",
  description:
    "Dakreiniging en een kleurloze hydrofuge die je dakpannen waterafstotend maakt. Voor nieuwere daken in goede staat, gaat 5 à 7 jaar mee, met 5 jaar garantie op de werking.",
  alternates: { canonical: "/mos-select-hydrofuge" },
  openGraph: {
    title: "MOS-SELECT™ hydrofuge met 5 jaar garantie | MOS-X",
    description: "Dakreiniging en een kleurloze hydrofuge die je dakpannen waterafstotend maakt. Gaat 5 à 7 jaar mee, met 5 jaar garantie op de werking.",
    url: "/mos-select-hydrofuge",
    images: [{ url: "/images/hydrofuge-poster.jpg" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[
        dienstSchema({ pad: "/mos-select-hydrofuge", naam: "MOS-SELECT hydrofuge", type: "Hydrofuge dakpannen", omschrijving: "Dakreiniging gevolgd door een kleurloze, waterafstotende behandeling van de dakpannen. Voor nieuwere daken in goede staat, 5 jaar garantie op de werking." }),
        kruimelSchema([["Diensten", "/#diensten"], ["MOS-SELECT hydrofuge", "/mos-select-hydrofuge"]]),
      ]} />
      {children}
    </>
  );
}
