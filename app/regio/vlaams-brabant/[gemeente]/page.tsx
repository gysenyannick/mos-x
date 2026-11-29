import { notFound } from "next/navigation";
import JsonLd from "@/components/json-ld";
import GemeentePagina from "@/components/gemeente-pagina";
import { gemeentesIn } from "@/lib/gemeentes";
import { gemeenteInhoud, gemeenteMetadata, gemeenteSchema } from "@/lib/gemeente-inhoud";

export const dynamicParams = false;

export function generateStaticParams() {
  return gemeentesIn("vlaams-brabant").filter((g) => g.slug !== "herentals").map((g) => ({ gemeente: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ gemeente: string }> }) {
  return gemeenteMetadata((await params).gemeente);
}

export default async function Page({ params }: { params: Promise<{ gemeente: string }> }) {
  const { gemeente } = await params;
  const inhoud = gemeenteInhoud(gemeente);
  if (!inhoud) notFound();
  return (
    <>
      <JsonLd data={gemeenteSchema(gemeente)} />
      <GemeentePagina r={inhoud} />
    </>
  );
}
