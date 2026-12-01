import { Check, X } from "lucide-react";
import { Tm } from "@/components/tm";

const nieuw = ["Afbraak en afval", "Nieuwe materialen en transport", "Weken werk en stellingen", "Grote CO₂-voetafdruk"];
const mosmax = ["Je houdt je bestaande dak", "Meestal in 1 dag klaar", "10 jaar garantie op de hechting", "Een fractie van de prijs en de uitstoot"];

/** Dakcoating-pagina: nieuw dak tegenover MOS-MAX, met orde van grootte per m². */
export default function RenovatieOfNieuw() {
  return (
    <section className="do-sectie do-zacht rn-sectie" aria-labelledby="rn-titel">
      <style>{`
        .rn-sectie::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(640px 420px at 88% 70%, rgba(155,203,108,0.06), transparent 70%); }
        .rn-wrap { max-width: 860px; margin: 0 auto; }
        .rn-wrap .do-h2 { max-width: 560px; text-wrap: balance; }
        .rn-wrap > .do-p { margin-top: 20px; max-width: 720px; text-wrap: pretty; }
        .rn-duo { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; margin-top: 40px; }
        .rn-kaart { padding: 26px 26px 28px; border-radius: 16px; background: #FFFFFF; border: 1px solid #E5E7EB; box-shadow: 0 2px 16px rgba(0,0,0,0.07); }
        .rn-kaart-mm { border: 2px solid #9BCB6C; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 24px 48px -28px rgba(122,181,78,0.55); }
        .rn-chip { display: inline-flex; align-items: center; height: 34px; padding: 0 14px; border-radius: 999px; background: #F7F8F6; border: 1px solid #E5E7EB; color: #1A1A1A; font: 600 13.5px var(--font-montserrat), system-ui, sans-serif; }
        .rn-kaart-mm .rn-chip { background: #9BCB6C; border-color: #9BCB6C; color: #FFFFFF; }
        .rn-prijs { margin: 18px 0 0; font: 800 clamp(1.35rem, 2.4vw, 1.6rem)/1.2 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }
        .rn-prijs small { font-size: 0.62em; font-weight: 700; letter-spacing: -0.01em; color: #545454; }
        .rn-lijst { margin: 20px 0 0; padding: 0; list-style: none; display: grid; gap: 12px; }
        .rn-lijst li { display: flex; align-items: center; gap: 12px; font: 400 15px/1.4 var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }
        .rn-ico { flex: none; width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; }
        .rn-ico-nee { background: #F7F8F6; border: 1px solid #E5E7EB; color: #545454; }
        .rn-ico-ja { background: #9BCB6C; color: #FFFFFF; }
        .rn-noot { margin: 22px auto 0; max-width: 760px; text-align: center; font: 400 13.5px/1.65 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
        @media (max-width: 720px) {
          .rn-duo { grid-template-columns: minmax(0, 1fr); gap: 16px; }
          .rn-kaart-mm { order: -1; }
          .rn-kaart { padding: 22px 20px 24px; }
          .rn-noot { text-align: left; }
        }
      `}</style>
      <div className="rn-wrap">
        <p className="do-oog">De grote vraag</p>
        <h2 id="rn-titel" className="do-h2">Dakrenovatie of een nieuw dak: <span>wat&nbsp;loont?</span></h2>
        <p className="do-p">Veel mensen denken dat een versleten dak vervangen moet worden. Zijn je dakpannen en de draagstructuur nog in goede staat, dan is renoveren een heel ander verhaal. De bedragen hieronder geven een orde van grootte per m² dakoppervlak, geen&nbsp;offerte.</p>
        <div className="rn-duo">
          <div className="rn-kaart">
            <span className="rn-chip">Nieuw dak</span>
            <p className="rn-prijs">ca. €175 – €350 <small>per m²</small></p>
            <ul className="rn-lijst">
              {nieuw.map((t) => <li key={t}><span className="rn-ico rn-ico-nee" aria-hidden="true"><X size={13} strokeWidth={2.8} /></span>{t}</li>)}
            </ul>
          </div>
          <div className="rn-kaart rn-kaart-mm">
            <span className="rn-chip">MOS&#8209;MAX<Tm t="™" />&nbsp;dakcoating</span>
            <p className="rn-prijs">ca. €20 – €40 <small>per m²</small></p>
            <ul className="rn-lijst">
              {mosmax.map((t) => <li key={t}><span className="rn-ico rn-ico-ja" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>{t}</li>)}
            </ul>
          </div>
        </div>
        <p className="rn-noot">Dit geldt als je dak echt geschikt is om te renoveren. Zijn de pannen doorgevroren, is het onderdak rot of de draagstructuur verzwakt, dan helpt geen enkele behandeling. Dan zeggen we dat eerlijk na de inspectie en raden we een nieuw dak aan, ook al verdienen we daar zelf niets&nbsp;aan.</p>
      </div>
    </section>
  );
}
