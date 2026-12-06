import { Check, X } from "lucide-react";
import { Tm } from "@/components/tm";

const nieuw = ["Afbraak en afval", "Weken werk en stellingen", "Veel lawaai", "Nieuwe materialen en transport"];
const mosmax = ["Je houdt je bestaande dak", "Meestal in 1 à 2 dagen klaar", "10 jaar garantie", "Een fractie van de prijs"];

/** Dakcoating-pagina: nieuw dak tegenover MOS-MAX, met een richtprijs per m². */
export default function RenovatieOfNieuw() {
  return (
    <section className="do-sectie do-zacht rn-sectie" aria-labelledby="rn-titel">
      <style>{`
        .rn-sectie::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
          background:
            radial-gradient(520px 360px at 72% 62%, rgba(155,203,108,0.12), transparent 70%),
            radial-gradient(480px 320px at 18% 30%, rgba(155,203,108,0.06), transparent 70%),
            radial-gradient(rgba(26,26,26,0.07) 1px, transparent 1.4px) 0 0 / 22px 22px;
          -webkit-mask-image: radial-gradient(ellipse 75% 70% at 50% 55%, #000 35%, transparent 100%);
          mask-image: radial-gradient(ellipse 75% 70% at 50% 55%, #000 35%, transparent 100%); }
        .rn-wrap { max-width: 880px; margin: 0 auto; text-align: center; }
        .rn-wrap .do-h2 { margin: 0 auto; text-wrap: balance; }
        .rn-wrap .do-h2 .rn-zwart { color: #1A1A1A; }
        @media (min-width: 640px) { .rn-wrap .do-h2 > .rn-zwart { display: block; white-space: nowrap; } }
        .rn-wrap > .do-p { margin: 18px auto 0; max-width: 660px; text-wrap: balance; }
        .rn-duo { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-top: 48px; align-items: center; text-align: left; }
        .rn-kaart { padding: 28px 28px 30px; border-radius: 16px; background: #FFFFFF; border: 1px solid #E5E7EB; box-shadow: 0 2px 16px rgba(0,0,0,0.07);
          transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
        .rn-kaart:hover { transform: translateY(-4px); box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 22px 44px -26px rgba(26,26,26,0.35); }
        .rn-nieuw { background: #FBFBFA; }
        .rn-nieuw .rn-prijs, .rn-nieuw li { color: #545454; }
        .rn-mm { position: relative; padding: 34px 30px 36px; border: 2px solid #9BCB6C;
          background: radial-gradient(360px 220px at 100% 0%, rgba(155,203,108,0.14), transparent 70%), #FFFFFF;
          box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 30px 60px -30px rgba(122,181,78,0.65); }
        .rn-mm:hover { box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 36px 70px -30px rgba(122,181,78,0.8); }
        .rn-chip { display: inline-flex; align-items: center; height: 34px; padding: 0 14px; border-radius: 999px; background: #F7F8F6; border: 1px solid #E5E7EB; color: #545454; font: 600 13.5px var(--font-montserrat), system-ui, sans-serif; }
        .rn-mm .rn-chip { background: #9BCB6C; border-color: #9BCB6C; color: #FFFFFF; font-weight: 700; }
        .rn-prijs { margin: 18px 0 0; font: 800 clamp(1.35rem, 2.4vw, 1.6rem)/1.2 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }
        .rn-mm .rn-prijs { font-size: clamp(1.6rem, 3vw, 2rem); }
        .rn-prijs small { font-size: 0.55em; font-weight: 700; letter-spacing: -0.01em; color: #545454; }
        .rn-lijst { margin: 20px 0 0; padding: 0; list-style: none; display: grid; gap: 12px; }
        .rn-lijst li { display: flex; align-items: center; gap: 12px; font: 400 15px/1.4 var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }
        .rn-mm .rn-lijst li { font-weight: 500; }
        .rn-ico { flex: none; width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; }
        .rn-ico-nee { background: #F7F8F6; border: 1px solid #E5E7EB; color: #545454; }
        .rn-ico-ja { background: #9BCB6C; color: #FFFFFF; }
        @media (min-width: 760px) { .rn-noot { white-space: nowrap; max-width: none !important; } }
        .rn-noot { margin: 28px auto 0; max-width: 560px; font: 400 14px/1.6 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
        @media (prefers-reduced-motion: reduce) { .rn-kaart, .rn-kaart:hover { transition: none; transform: none; } }
        @media (max-width: 720px) {
          .rn-duo { grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 36px; }
          .rn-mm { order: -1; padding: 28px 22px 30px; }
          .rn-kaart { padding: 22px 20px 24px; }
        }
      `}</style>
      <div className="rn-wrap">
        <p className="do-oog">De grote vraag</p>
        <h2 id="rn-titel" className="do-h2"><span className="rn-zwart">MOS&#8209;MAX<Tm t="™" /> behandeling of</span> <span className="rn-zwart">een nieuw dak: <span>wat&nbsp;loont?</span></span></h2>
        <p className="do-p">Een versleten dak moet niet altijd vervangen worden. Zijn je pannen nog goed, dan kan het ook veel goedkoper. De prijzen zijn een richtlijn per&nbsp;m².</p>
        <div className="rn-duo">
          <div className="rn-kaart rn-nieuw">
            <span className="rn-chip">Nieuw dak</span>
            <p className="rn-prijs">ca. €175 – €350 <small>per m²</small></p>
            <ul className="rn-lijst">
              {nieuw.map((t) => <li key={t}><span className="rn-ico rn-ico-nee" aria-hidden="true"><X size={13} strokeWidth={2.8} /></span>{t}</li>)}
            </ul>
          </div>
          <div className="rn-kaart rn-mm">
            <span className="rn-chip">MOS&#8209;MAX<Tm t="™" />&nbsp;behandeling</span>
            <p className="rn-prijs">ca. €28 – €35 <small>per m²</small></p>
            <ul className="rn-lijst">
              {mosmax.map((t) => <li key={t}><span className="rn-ico rn-ico-ja" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>{t}</li>)}
            </ul>
          </div>
        </div>
        <p className="rn-noot">Is je dak niet meer te redden, dan zeggen we dat eerlijk. Ook als we er zelf niets aan&nbsp;verdienen.</p>
      </div>
    </section>
  );
}
