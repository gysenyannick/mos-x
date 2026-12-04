/**
 * De kennisbank: eerlijke antwoorden op de vragen die we elke dag krijgen.
 * Elk artikel: inleiding, kort antwoord, uitleg, wanneer wel en wanneer niet, wat adviseren wij, veelgestelde vragen.
 * De artikels zelf staan per categorie in lib/kb/.
 */
import type { Artikel, Categorie } from "@/lib/kennisbank-types";
import { DAKREINIGING } from "@/lib/kb/dakreiniging";
import { DAKCOATING } from "@/lib/kb/dakcoating";
import { HYDROFUGE } from "@/lib/kb/hydrofuge";
import { ONDERHOUD } from "@/lib/kb/onderhoud";
import { PRIJZEN } from "@/lib/kb/prijzen";

export type { Artikel, Categorie, Sectie, Bron } from "@/lib/kennisbank-types";

/** Zet op false om de kennisbank offline te halen (links, sitemap en pagina's). */
export const KENNISBANK_ONLINE = true;

/** Datum waarop de artikels gepubliceerd en voor het laatst nagekeken zijn. */
export const KENNISBANK_DATUM = "2026-11-29";

export const CATEGORIEEN: { id: Categorie; naam: string; dienst: { naam: string; href: string; tekst: string } }[] = [
  { id: "dakreiniging", naam: "Dakreiniging", dienst: { naam: "dakreiniging", href: "/dakreiniging", tekst: "Mos, algen en vuil weg, met een antimosbehandeling inbegrepen." } },
  { id: "dakcoating", naam: "Dakcoating", dienst: { naam: "MOS‑MAX™ dakcoating", href: "/mos-max-dakcoating", tekst: "Maximale bescherming en kleur: je dak ziet er weer als nieuw uit. Met 10 jaar garantie." } },
  { id: "hydrofuge", naam: "Hydrofuge", dienst: { naam: "MOS‑SELECT™ hydrofuge", href: "/mos-select-hydrofuge", tekst: "Kleurloos en waterafstotend, voor nieuwere daken in goede staat. Met 5 jaar garantie." } },
  { id: "onderhoud", naam: "Dakonderhoud", dienst: { naam: "MOS‑CARE™ onderhoudsplan", href: "/diensten/onderhoudsplan", tekst: "We volgen je dak op en houden het jaar na jaar verzorgd." } },
  { id: "prijzen", naam: "Prijzen", dienst: { naam: "Bereken je richtprijs", href: "/#calculator", tekst: "In 60 seconden weet je in welke orde van grootte je moet denken." } },
];

export const ARTIKELS: Artikel[] = [...DAKREINIGING, ...DAKCOATING, ...HYDROFUGE, ...ONDERHOUD, ...PRIJZEN];

export const artikelVoor = (slug: string) => ARTIKELS.find((a) => a.slug === slug);
export const categorieVoor = (id: Categorie) => CATEGORIEEN.find((c) => c.id === id)!;

/** Geschatte leestijd in minuten (200 woorden per minuut). */
export function leestijd(a: Artikel) {
  const tekst = [...a.intro, a.kortAntwoord, ...a.secties.flatMap((s) => [s.kop, ...s.tekst, ...(s.lijst ?? []), ...(s.naLijst ?? [])]), ...a.faq.flatMap((f) => [f.q, f.a])].join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  return Math.max(2, Math.round(tekst.split(/\s+/).length / 200));
}
