import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categorieVoor, type Artikel } from "@/lib/kennisbank";

export default function KennisbankKaart({ artikel, kop = "h3" }: { artikel: Artikel; kop?: "h2" | "h3" }) {
  const Kop = kop;
  return (
    <Link href={`/kennisbank/${artikel.slug}`} className="kb-kaart">
      <div className="kb-kaart-beeld">
        <img src={encodeURI(artikel.beeld)} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="kb-kaart-tekst">
        <p className="kb-kaart-cat">{categorieVoor(artikel.categorie).naam}</p>
        <Kop className="kb-kaart-titel">{artikel.titel}</Kop>
        <p className="kb-kaart-p">{artikel.omschrijving}</p>
        <span className="kb-kaart-meer">Lees het artikel<ChevronRight size={16} strokeWidth={2.5} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}
