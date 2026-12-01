"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Tm } from "@/components/tm";

const punten = [
  { titel: "Werkwijze", tekst: "Vaste stappen in een vaste volgorde, niet wat die dag het best uitkomt." },
  { titel: "Kwaliteitseisen", tekst: "Dezelfde strenge eisen voor de uitvoering, op elk dak dat we behandelen." },
  { titel: "Materialen", tekst: "Producten die we kiezen volgens de ondergrond waarop ze terechtkomen." },
  { titel: "Documentatie", tekst: "De staat van je dak en het uitgevoerde werk, met foto’s van voor en na." },
  { titel: "Garantie", tekst: "Zwart op wit in je offerte, met de looptijd en alles wat eronder valt." },
  { titel: "Uitvoering", tekst: "Yannick is je vaste aanspreekpunt en volgt je dak van begin tot eind op." },
];

/** Dakcoating-pagina: waarom de methode MOS-MAX heet (tekst links, uitklapbare punten rechts). */
export default function MosmaxNaam() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="do-sectie do-zacht mn-sectie" aria-labelledby="mn-titel">
      <style>{`
        .mn-sectie::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(620px 420px at 12% 40%, rgba(155,203,108,0.06), transparent 70%); }
        .mn-wrap { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); gap: 72px; align-items: center; }
        .mn-tekst .do-h2 { text-wrap: balance; max-width: 440px; }
        .mn-tekst .do-p { margin-top: 20px; max-width: 400px; text-wrap: pretty; }
        .mn-tekst .do-knop { margin-top: 30px; }
        .mn-tekst .do-knop:focus-visible { outline: 2px solid #1A1A1A; outline-offset: 3px; }
        .mn-tekst .do-knop:active { transform: scale(0.98); }
        .mn-lijst { margin: 0; padding: 0; list-style: none; border-top: 1px solid #E5E7EB; }
        .mn-item { border-bottom: 1px solid #E5E7EB; }
        .mn-knop { width: 100%; display: flex; align-items: center; gap: 16px; padding: 20px 4px; border: 0; background: none; cursor: pointer; text-align: left; color: #1A1A1A; transition: color .2s ease; }
        .mn-knop:hover { color: #7AB54E; }
        .mn-knop:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; border-radius: 8px; }
        .mn-nr { flex: none; width: 26px; font: 700 12px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .08em; color: #9BCB6C; }
        .mn-titel { flex: 1; margin: 0; font: 700 17px/1.3 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.015em; color: inherit; }
        .mn-pijl { flex: none; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: #FFFFFF; border: 1px solid #E5E7EB; color: #545454; transition: transform .25s ease, background-color .2s ease, color .2s ease, border-color .2s ease; }
        .mn-item.open .mn-pijl { transform: rotate(180deg); background: #9BCB6C; border-color: #9BCB6C; color: #FFFFFF; }
        .mn-paneel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }
        .mn-item.open .mn-paneel { grid-template-rows: 1fr; }
        .mn-paneel > div { overflow: hidden; }
        .mn-paneel p { margin: 0; padding: 0 50px 20px 46px; font: 400 15px/1.6 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: pretty; }
        @media (prefers-reduced-motion: reduce) { .mn-paneel, .mn-pijl { transition: none; } }
        @media (max-width: 1000px) {
          .mn-wrap { grid-template-columns: minmax(0, 1fr); gap: 40px; }
          .mn-tekst .do-h2, .mn-tekst .do-p { max-width: 560px; }
        }
        @media (max-width: 640px) {
          .mn-knop { gap: 12px; padding: 18px 0; }
          .mn-nr { width: 22px; }
          .mn-titel { font-size: 16px; }
          .mn-paneel p { padding: 0 40px 18px 34px; font-size: 14.5px; }
        }
      `}</style>
      <div className="do-wrap mn-wrap">
        <div className="mn-tekst">
          <p className="do-oog">Over de naam</p>
          <h2 id="mn-titel" className="do-h2">Daarom heet onze methode <span><span style={{ whiteSpace: "nowrap" }}>MOS&#8209;MAX<Tm t="™" /></span> behandeling</span></h2>
          <p className="do-p">Dakrenovatie, dakbehandeling en dakcoating betekenen bij elke firma iets anders. Onze naam zegt precies wat je&nbsp;koopt.</p>
          <Link className="do-knop do-knop-g" href="/#calculator">Bereken je richtprijs<ChevronRight size={17} /></Link>
        </div>
        <ul className="mn-lijst">
          {punten.map((p, i) => {
            const isOpen = open === i;
            return (
              <li key={p.titel} className={isOpen ? "mn-item open" : "mn-item"}>
                <button type="button" className="mn-knop" aria-expanded={isOpen} aria-controls={`mn-paneel-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                  <span className="mn-nr">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mn-titel">{p.titel}</span>
                  <span className="mn-pijl" aria-hidden="true"><ChevronDown size={16} strokeWidth={2.5} /></span>
                </button>
                <div className="mn-paneel" id={`mn-paneel-${i}`}><div><p>{p.tekst}</p></div></div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
