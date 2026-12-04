import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { dienstSchema, kruimelSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "MOS-MAX™ dakcoating met 10 jaar garantie",
  description:
    "Geef je dak opnieuw een beschermlaag en kleur met de MOS-MAX™ dakcoating van MOS-X. Voor betonpannen en kunstleien, meestal in 1 à 2 dagen klaar, met 10 jaar garantie op de hechting.",
  alternates: { canonical: "/mos-max-dakcoating" },
  openGraph: { title: "MOS-MAX™ dakcoating met 10 jaar garantie | MOS-X", description: "Geef je dak opnieuw een beschermlaag en kleur met de MOS-MAX™ dakcoating van MOS-X. Voor betonpannen en kunstleien, meestal in 1 à 2 dagen klaar, met 10 jaar garantie op de hechting.", url: "/mos-max-dakcoating", images: [{ url: "/images/Na%20bevel.jpg" }] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[
        dienstSchema({ pad: "/mos-max-dakcoating", naam: "MOS-MAX dakcoating", type: "Dakcoating", omschrijving: "Grondige dakreiniging gevolgd door twee lagen watergedragen dakcoating, voor betonpannen en kunstleien. 10 jaar garantie op de hechting." }),
        kruimelSchema([["Diensten", "/#diensten"], ["MOS-MAX dakcoating", "/mos-max-dakcoating"]]),
      ]} />
      {children}
    </>
  );
}
