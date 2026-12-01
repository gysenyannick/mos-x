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

/** Dakcoating-pagina: waarom de methode MOS-MAX heet (tekst links, raster van 6 uitklapbare punten rechts). */
export default function MosmaxNaam() {
  const [open, setOpen] = useState<number[]>([]);
  const wissel = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  return (
    <section className="do-sectie do-zacht mn-sectie" aria-labelledby="mn-titel">
      <style>{`
        .mn-sectie::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(620px 420px at 12% 40%, rgba(155,203,108,0.06), transparent 70%); }
        .mn-wrap { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 72px; align-items: center; }
        .mn-tekst .do-h2 { max-width: none; }
        .mn-regel { display: block; }
        .mn-naam { color: #9BCB6C; white-space: nowrap; }
        .mn-h2 > .mn-regel { color: #1A1A1A; white-space: nowrap; }
        @media (min-width: 375px) { .mn-sub .mn-regel { white-space: nowrap; } }
        @media (max-width: 479px) { .mn-tekst .mn-sub { font-size: clamp(14px, calc((100vw - 32px) / 24.6), 16.5px); } }
        .mn-tekst .do-p { margin-top: 20px; }
        .mn-tekst .do-knop { margin-top: 30px; }
        .mn-tekst .do-knop:focus-visible { outline: 2px solid #1A1A1A; outline-offset: 3px; }
        .mn-tekst .do-knop:active { transform: scale(0.98); }
        .mn-raster { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; border-top: 1px solid #E5E7EB; border-bottom: 1px solid #E5E7EB; }
        .mn-punt { padding: 24px 22px 26px; border-left: 1px solid #E5E7EB; }
        .mn-punt:nth-child(3n + 1) { border-left: 0; padding-left: 0; }
        .mn-punt:nth-child(n + 4) { border-top: 1px solid #E5E7EB; }
        .mn-nr { display: block; font: 700 11px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .08em; color: #9BCB6C; }
        .mn-knop { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 14px; padding: 0; border: 0; background: none; cursor: pointer; text-align: left; color: #1A1A1A; transition: color .2s ease; }
        .mn-knop:hover { color: #7AB54E; }
        .mn-knop:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 4px; border-radius: 6px; }
        .mn-titel { font: 700 15.5px/1.3 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.01em; }
        .mn-pijl { flex: none; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; background: #FFFFFF; border: 1px solid #E5E7EB; color: #545454; transition: transform .25s ease, background-color .2s ease, color .2s ease, border-color .2s ease; }
        .mn-knop:hover .mn-pijl { border-color: #9BCB6C; color: #7AB54E; }
        .mn-knop:active .mn-pijl { transform: scale(0.92); }
        .mn-punt.open .mn-pijl { transform: rotate(180deg); background: #9BCB6C; border-color: #9BCB6C; color: #FFFFFF; }
        .mn-paneel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }
        .mn-punt.open .mn-paneel { grid-template-rows: 1fr; }
        .mn-paneel > div { overflow: hidden; }
        .mn-punt p { margin: 0; padding-top: 10px; font: 400 14px/1.6 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
        @media (prefers-reduced-motion: reduce) { .mn-paneel, .mn-pijl { transition: none; } }
        @media (max-width: 1140px) {
          .mn-wrap { grid-template-columns: minmax(0, 1fr); gap: 44px; }
        }
        @media (max-width: 640px) {
          .mn-raster { grid-template-columns: minmax(0, 1fr); border-bottom: 0; }
          .mn-punt, .mn-punt:nth-child(3n + 1) { display: grid; grid-template-columns: 30px minmax(0, 1fr); align-items: center; padding: 16px 0; border-left: 0; border-top: 0; border-bottom: 1px solid #E5E7EB; }
          .mn-knop { margin-top: 0; }
          .mn-paneel { grid-column: 2; }
          .mn-titel { font-size: 15px; }
          .mn-punt p { font-size: 14px; text-wrap: pretty; padding-right: 36px; }
        }
      `}</style>
      <div className="do-wrap mn-wrap">
        <div className="mn-tekst">
          <p className="do-oog">Over de naam</p>
          <h2 id="mn-titel" className="do-h2 mn-h2"><span className="mn-regel">Daarom heet onze</span> <span className="mn-regel">methode <span className="mn-naam">MOS&#8209;MAX<Tm t="™" /></span></span></h2>
          <p className="do-p mn-sub"><span className="mn-regel">Een dakcoating betekent bij elke firma iets anders.</span> <span className="mn-regel">Onze naam zegt precies wat je koopt.</span></p>
          <Link className="do-knop do-knop-g" href="/#calculator">Bereken je richtprijs<ChevronRight size={17} /></Link>
        </div>
        <ol className="mn-raster">
          {punten.map((p, i) => {
            const isOpen = open.includes(i);
            return (
              <li key={p.titel} className={isOpen ? "mn-punt open" : "mn-punt"}>
                <span className="mn-nr">{String(i + 1).padStart(2, "0")}</span>
                <button type="button" className="mn-knop" aria-expanded={isOpen} aria-controls={`mn-paneel-${i}`} onClick={() => wissel(i)}>
                  <span className="mn-titel">{p.titel}</span>
                  <span className="mn-pijl" aria-hidden="true"><ChevronDown size={15} strokeWidth={2.5} /></span>
                </button>
                <div className="mn-paneel" id={`mn-paneel-${i}`}><div><p>{p.tekst}</p></div></div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
