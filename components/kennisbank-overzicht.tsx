"use client";

import { Tm } from "@/components/tm";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import KennisbankKaart from "@/components/kennisbank-kaart";
import { ARTIKELS, CATEGORIEEN, type Categorie } from "@/lib/kennisbank";

const normaal = (t: string) => t.replace(/\u00AD/g, "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Kop met zoekbalk en filterknoppen, en daaronder de artikelkaarten van de kennisbank. */
export default function KennisbankOverzicht() {
  const [categorie, setCategorie] = useState<Categorie | "alle">("alle");
  const [zoek, setZoek] = useState("");

  // Een link als /kennisbank?categorie=dakcoating opent meteen die categorie.
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("categorie");
    if (c && CATEGORIEEN.some((x) => x.id === c)) setCategorie(c as Categorie);
  }, []);

  const kies = (c: Categorie | "alle") => {
    setCategorie(c);
    const url = new URL(window.location.href);
    if (c === "alle") url.searchParams.delete("categorie"); else url.searchParams.set("categorie", c);
    window.history.replaceState(null, "", url);
  };

  const term = normaal(zoek.trim());
  const gevonden = useMemo(() => {
    if (!term) return [];
    const woorden = term.split(/\s+/);
    return ARTIKELS.filter((a) => {
      const cat = CATEGORIEEN.find((c) => c.id === a.categorie)!.naam;
      const tekst = normaal([a.titel, a.omschrijving, a.kortAntwoord, cat, ...a.secties.map((s) => s.kop)].join(" "));
      return (categorie === "alle" || a.categorie === categorie) && woorden.every((w) => tekst.includes(w));
    });
  }, [term, categorie]);

  const groepen = CATEGORIEEN.filter((c) => categorie === "alle" || c.id === categorie);

  return (
    <>
      <header className="kb-held">
        <div className="kb-held-in">
          <nav className="kb-kruimel" aria-label="Kruimelpad">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Kennisbank</span>
          </nav>
          <p className="kb-oog">De MOS-X kennisbank</p>
          <h1>Alles wat je moet weten <span>over jouw dak.</span></h1>
          <p className="kb-held-p">Eerlijk advies, praktische uitleg en antwoorden op de vragen die we elke dag krijgen. Rechtstreeks uit de praktijk, zonder verkooppraatjes.</p>
          <div className="kb-zoek" role="search">
            <Search size={20} aria-hidden="true" />
            <input type="search" value={zoek} onChange={(e) => setZoek(e.target.value)} placeholder="Waar wil je meer over weten?" aria-label="Zoek in de kennisbank" />
          </div>
          <div className="kb-chips" role="group" aria-label="Kies een onderwerp">
            <button type="button" className="kb-chip" aria-pressed={categorie === "alle"} onClick={() => kies("alle")}>Alle artikels</button>
            {CATEGORIEEN.map((c) => (
              <button key={c.id} type="button" className="kb-chip" aria-pressed={categorie === c.id} onClick={() => kies(c.id)}>{c.naam}</button>
            ))}
          </div>
        </div>
      </header>

      <div className="kb-lijst">
        {term ? (
          <section aria-live="polite">
            <p className="kb-resultaat">{gevonden.length === 1 ? "1 artikel gevonden" : `${gevonden.length} artikels gevonden`}</p>
            {gevonden.length > 0 ? (
              <div className="kb-grid drie">
                {gevonden.map((a) => <KennisbankKaart key={a.slug} artikel={a} kop="h2" />)}
              </div>
            ) : (
              <p className="kb-leeg">Daar hebben we nog geen artikel over. Stel je vraag gerust via <a href="https://wa.me/32468352869">WhatsApp</a> of <Link href="/contact">contacteer ons</Link>, dan krijg je een eerlijk antwoord.</p>
            )}
          </section>
        ) : (
          groepen.map((c) => (
            <section key={c.id} className="kb-groep" aria-labelledby={`groep-${c.id}`}>
              <div className="kb-groep-kop">
                <h2 id={`groep-${c.id}`}>{c.naam}</h2>
                <Link href={c.dienst.href}>{c.id === "prijzen" ? "Bereken je richtprijs" : <Tm t={`Naar ${c.dienst.naam}`} />} ›</Link>
              </div>
              <div className="kb-grid uitgelicht">
                {ARTIKELS.filter((a) => a.categorie === c.id).map((a) => <KennisbankKaart key={a.slug} artikel={a} />)}
              </div>
            </section>
          ))
        )}
      </div>
    </>
  );
}
