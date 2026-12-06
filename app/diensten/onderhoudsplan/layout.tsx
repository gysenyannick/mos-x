import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { dienstSchema, kruimelSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "MOS-CARE™ onderhoudsplan: je dak verzorgd, jaar na jaar",
  description:
    "Na je behandeling komen we op vaste momenten terug om je dak te controleren en te onderhouden. Tot 5 pannen per beurt inbegrepen, fotorapport en een vaste prijs per beurt.",
  alternates: { canonical: "/diensten/onderhoudsplan" },
  openGraph: { title: "MOS-CARE™ onderhoudsplan: je dak verzorgd, jaar na jaar | MOS-X", description: "Na je behandeling komen we op vaste momenten terug om je dak te controleren en te onderhouden. Tot 5 pannen per beurt inbegrepen, fotorapport en een vaste prijs per beurt.", url: "/diensten/onderhoudsplan" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[
        dienstSchema({ pad: "/diensten/onderhoudsplan", naam: "MOS-CARE onderhoudsplan", type: "Dakonderhoud", omschrijving: "Preventieve antimosbehandeling voor een dak dat al gereinigd is, met volledige dakcontrole, reiniging van de dakgoten, tot 5 dakpannen vervangen en een fotorapport." }),
        kruimelSchema([["Diensten", "/#diensten"], ["MOS-CARE onderhoudsplan", "/diensten/onderhoudsplan"]]),
      ]} />
      {children}
    </>
  );
}
