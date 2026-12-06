import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { dienstSchema, kruimelSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Dakreiniging / dakontmossing met antimosbehandeling",
  description:
    "Dakreiniging en dakontmossing met aangepaste druk en altijd een antimosbehandeling. Na een gratis plaatsbezoek krijg je een vaste prijs vooraf.",
  alternates: { canonical: "/dakreiniging" },
  openGraph: { title: "Dakreiniging / dakontmossing met antimosbehandeling | MOS-X", description: "Dakreiniging en dakontmossing met aangepaste druk en altijd een antimosbehandeling. Na een gratis plaatsbezoek krijg je een vaste prijs vooraf.", url: "/dakreiniging", images: [{ url: "/images/Na%20bevel.jpg" }] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[
        dienstSchema({ pad: "/dakreiniging", naam: "Dakreiniging", type: "Dakontmossing en dakreiniging", omschrijving: "Mos, algen en vervuiling verwijderen van je dak, gevolgd door een antimosbehandeling. Werkwijze aangepast aan het type dak, met een vaste prijs na een gratis plaatsbezoek." }),
        kruimelSchema([["Diensten", "/#diensten"], ["Dakreiniging", "/dakreiniging"]]),
      ]} />
      {children}
    </>
  );
}
