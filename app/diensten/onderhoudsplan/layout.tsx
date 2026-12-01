import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { dienstSchema, kruimelSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "MOS-CARE onderhoudsplan: je dak verzorgd, jaar na jaar",
  description:
    "Na je behandeling komen we op vaste momenten terug om je dak te controleren en te onderhouden. Tot 5 pannen per beurt inbegrepen, fotorapport, vanaf €250 per beurt en je zit nergens aan vast.",
  alternates: { canonical: "/diensten/onderhoudsplan" },
  openGraph: { title: "MOS-CARE onderhoudsplan: je dak verzorgd, jaar na jaar | MOS-X", description: "Na je behandeling komen we op vaste momenten terug om je dak te controleren en te onderhouden. Tot 5 pannen per beurt inbegrepen, fotorapport, vanaf €250 per beurt en je zit nergens aan vast.", url: "/diensten/onderhoudsplan" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[
        dienstSchema({ pad: "/diensten/onderhoudsplan", naam: "MOS-CARE onderhoudsplan", type: "Dakonderhoud", omschrijving: "Preventieve antimosbehandeling voor een dak dat al gereinigd is, met volledige dakcontrole, controle van dakgoten en afvoer en een rapport per mail.", prijsVanaf: 250 }),
        kruimelSchema([["Diensten", "/#diensten"], ["MOS-CARE onderhoudsplan", "/diensten/onderhoudsplan"]]),
      ]} />
      {children}
    </>
  );
}
