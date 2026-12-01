import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Tm } from "@/components/tm";

const punten = [
  { titel: "Werkwijze", tekst: "Vaste stappen in een vaste volgorde. Niet wat die dag het best uitkomt." },
  { titel: "Kwaliteitseisen", tekst: "Dezelfde eisen voor de uitvoering, op elk dak dat we doen." },
  { titel: "Materialen", tekst: "Producten gekozen op de ondergrond waar ze op komen." },
  { titel: "Documentatie", tekst: "De staat van je dak en het uitgevoerde werk, met foto’s voor en na." },
  { titel: "Garantie", tekst: "Zwart op wit in de offerte, met de duur en wat eronder valt." },
  { titel: "Uitvoering", tekst: "Yannick doet het werk zelf. Geen onderaannemers." },
];

/** Dakcoating-pagina: waarom de methode MOS-MAX heet (tekst links, raster van 6 punten rechts). */
export default function MosmaxNaam() {
  return (
    <section className="do-sectie do-zacht mn-sectie" aria-labelledby="mn-titel">
      <style>{`
        .mn-sectie::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(620px 420px at 12% 40%, rgba(155,203,108,0.06), transparent 70%); }
        .mn-wrap { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 72px; align-items: center; }
        .mn-tekst .do-h2 { text-wrap: balance; max-width: 420px; }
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
        .mn-punt p { margin: 0; font: 400 14px/1.6 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: pretty; }
        @media (max-width: 1000px) {
          .mn-wrap { grid-template-columns: minmax(0, 1fr); gap: 44px; }
          .mn-tekst .do-h2, .mn-tekst .do-p { max-width: 560px; }
        }
        @media (max-width: 640px) {
          .mn-raster { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .mn-punt { padding: 22px 16px 24px; border-left: 1px solid #E5E7EB; border-top: 0; }
          .mn-punt:nth-child(3n + 1) { padding-left: 16px; border-left: 1px solid #E5E7EB; }
          .mn-punt:nth-child(odd) { border-left: 0; padding-left: 0; }
          .mn-punt:nth-child(n + 3) { border-top: 1px solid #E5E7EB; }
          .mn-punt h3 { margin-top: 12px; font-size: 15px; }
          .mn-punt p { font-size: 13.5px; }
        }
        @media (max-width: 360px) {
          .mn-punt { padding-right: 10px; }
          .mn-punt:nth-child(even) { padding-left: 12px; }
          .mn-punt h3 { font-size: 13.5px; }
          .mn-punt p { font-size: 13px; }
        }
      `}</style>
      <div className="do-wrap mn-wrap">
        <div className="mn-tekst">
          <p className="do-oog">Over de naam</p>
          <h2 id="mn-titel" className="do-h2">Daarom heet onze methode <span style={{ whiteSpace: "nowrap" }}>MOS&#8209;MAX<Tm t="™" /></span></h2>
          <p className="do-p">Dakrenovatie, dakbehandeling en dakcoating betekenen bij elke firma iets anders. Onze naam zegt precies wat je&nbsp;koopt.</p>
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
