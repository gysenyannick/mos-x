import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/json-ld";
import { kruimelSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Dakreiniging en coolroofing voor bedrijven en syndici",
  description:
    "MOS-X voor bedrijven, KMO's, syndici en vastgoedbeheerders: dakreiniging, coating, coolroofing en planmatig dakonderhoud van bedrijfspanden en appartementsgebouwen. Offerte op maat per gebouw, factuur op firma.",
  alternates: { canonical: "/zakelijk" },
  robots: { index: false, follow: false },
  openGraph: { title: "Zakelijk | MOS-X", description: "Dakontmossing, dakcoating en onderhoud voor bedrijven, syndici en vastgoedbeheerders. Offerte op maat per gebouw, factuur op firma.", url: "/zakelijk" },
};

// Voorlopig offline: de B2B-pagina's geven een 404 tot ze terug live mogen.
const B2B_ONLINE = false;

export default function Layout({ children }: { children: React.ReactNode }) {
  if (!B2B_ONLINE) notFound();
  return (
    <>
      <JsonLd data={[kruimelSchema([["Zakelijk", "/zakelijk"]])]} />
      {children}
    </>
  );
}
