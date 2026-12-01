import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Tm } from "@/components/tm";

const punten = [
  { titel: "Werkwijze", tekst: "Vaste stappen in een vaste volgorde, niet wat die dag het best uitkomt." },
  { titel: "Kwaliteitseisen", tekst: "Dezelfde strenge eisen voor de uitvoering, op elk dak dat we behandelen." },
  { titel: "Materialen", tekst: "Producten die we kiezen volgens de ondergrond waarop ze terechtkomen." },
  { titel: "Documentatie", tekst: "De staat van je dak en het uitgevoerde werk, met foto’s van voor en na." },
  { titel: "Garantie", tekst: "Zwart op wit in je offerte, met de looptijd en alles wat eronder valt." },
  { titel: "Uitvoering", tekst: "Yannick is je vaste aanspreekpunt en volgt je dak van begin tot eind op." },
];

/** Dakcoating-pagina: waarom de methode MOS-MAX heet (tekst links, raster van 6 punten rechts). */
export default function MosmaxNaam() {
  return (
    <section className="do-sectie do-zacht mn-sectie" aria-labelledby="mn-titel">
      <style>{`
        .mn-sectie::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(620px 420px at 12% 40%, rgba(155,203,108,0.06), transparent 70%); }
        .mn-wrap { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 72px; align-items: center; }
        .mn-tekst .do-h2 { max-width: none; }
        .mn-regel { display: block; }
        .mn-h2 .mn-regel:first-child { color: #1A1A1A; }
        .mn-naam { color: #9BCB6C; white-space: nowrap; }
        @media (min-width: 1141px) { .mn-h2 { font-size: min(2.35vw, 29px); } .mn-regel:first-child { white-space: nowrap; } }
        .mn-tekst .do-p { margin-top: 20px; max-width: 400px; }
        .mn-tekst .do-knop { margin-top: 30px; }
        .mn-tekst .do-knop:focus-visible { outline: 2px solid #1A1A1A; outline-offset: 3px; }
        .mn-tekst .do-knop:active { transform: scale(0.98); }
        .mn-raster { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; border-top: 1px solid #E5E7EB; border-bottom: 1px solid #E5E7EB; }
        .mn-punt { padding: 28px 22px 30px; border-left: 1px solid #E5E7EB; }
        .mn-punt:nth-child(3n + 1) { border-left: 0; padding-left: 0; }
        .mn-punt:nth-child(n + 4) { border-top: 1px solid #E5E7EB; }
        .mn-nr { display: block; font: 700 11px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .08em; color: #9BCB6C; }
        .mn-punt h3 { margin: 18px 0 8px; font: 700 15.5px/1.3 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.01em; color: #1A1A1A; }
        .mn-punt p { margin: 0; font: 400 14px/1.6 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
        @media (max-width: 1140px) {
          .mn-wrap { grid-template-columns: minmax(0, 1fr); gap: 44px; }
          .mn-tekst .do-h2, .mn-tekst .do-p { max-width: 560px; }
        }
        @media (max-width: 640px) {
          .mn-raster { grid-template-columns: minmax(0, 1fr); border-bottom: 0; }
          .mn-punt, .mn-punt:nth-child(3n + 1) { display: grid; grid-template-columns: 34px minmax(0, 1fr); column-gap: 8px; padding: 20px 0; border-left: 0; border-top: 0; border-bottom: 1px solid #E5E7EB; }
          .mn-nr { grid-row: span 2; padding-top: 3px; }
          .mn-punt h3 { margin: 0 0 4px; font-size: 15px; }
          .mn-punt p { font-size: 14px; text-wrap: pretty; }
        }
      `}</style>
      <div className="do-wrap mn-wrap">
        <div className="mn-tekst">
          <p className="do-oog">Over de naam</p>
          <h2 id="mn-titel" className="do-h2 mn-h2"><span className="mn-regel">Daarom heet onze methode</span> <span className="mn-regel mn-naam">MOS&#8209;MAX<Tm t="™" /></span></h2>
          <p className="do-p">Een dakrenovatie, dakbehandeling of dakcoating betekent bij elke firma iets anders. Onze naam zegt precies wat je&nbsp;koopt.</p>
          <Link className="do-knop do-knop-g" href="/#calculator">Bereken je richtprijs<ChevronRight size={17} /></Link>
        </div>
        <ol className="mn-raster">
          {punten.map((p, i) => (
            <li key={p.titel} className="mn-punt">
              <span className="mn-nr">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.titel}</h3>
              <p>{p.tekst}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
