import { Check, Star } from "lucide-react";
import { GOOGLE_REVIEWS_URL } from "@/components/google-balk";

const cijfers = [
  { groot: "10 jaar", klein: "Garantie" },
  { groot: "5,0", klein: "Google-score", ster: true, href: GOOGLE_REVIEWS_URL },
  { groot: "VCA", klein: "Gecertificeerd" },
  { groot: "1", klein: "Vast aanspreekpunt" },
];

const beloften = ["Garantie zwart op wit in je offerte", "Foto’s van voor en na", "Vaste prijs na het plaatsbezoek"];

/** Dakcoating-pagina: de garantie, met de cijfers erachter. */
export default function GarantieBlok() {
  return (
    <section className="do-sectie do-zacht gb2-sectie" aria-labelledby="gb2-titel">
      <style>{`
        .gb2-sectie::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(640px 360px at 50% 0%, rgba(155,203,108,0.10), transparent 70%); }
        .gb2-wrap { max-width: 980px; margin: 0 auto; }
        .gb2-kop { text-align: center; max-width: 680px; margin: 0 auto; }
        .gb2-chip { display: inline-flex; align-items: center; height: 32px; padding: 0 16px; border-radius: 999px; background: rgba(155,203,108,0.16); color: #5E9A3A; font: 700 11.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; }
        .gb2-kop .do-h2 { margin-top: 18px; }
        .gb2-kop .do-h2 mark { background: linear-gradient(transparent 62%, rgba(155,203,108,0.45) 62%, rgba(155,203,108,0.45) 92%, transparent 92%); color: inherit; padding: 0 2px; }
        .gb2-kop .do-p { margin-top: 16px; text-wrap: balance; }
        @media (min-width: 480px) { .gb2-regel { display: block; white-space: nowrap; } }
        .gb2-kaart { margin-top: 44px; border-radius: 16px; background: #FFFFFF; border: 1px solid #E5E7EB; box-shadow: 0 2px 16px rgba(0,0,0,0.07); overflow: hidden; }
        .gb2-boven { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 22px 28px; border-bottom: 1px solid #E5E7EB; }
        .gb2-boven h3 { margin: 0; font: 700 17px/1.3 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.015em; color: #1A1A1A; }
        .gb2-boven h3 mark { background: linear-gradient(transparent 60%, rgba(155,203,108,0.45) 60%, rgba(155,203,108,0.45) 92%, transparent 92%); color: inherit; }
        .gb2-vink { flex: none; width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; background: #9BCB6C; color: #FFFFFF; box-shadow: 0 8px 18px -8px rgba(122,181,78,0.9); }
        .gb2-cijfers { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .gb2-cijfer { position: relative; display: block; padding: 26px 24px 28px; border-left: 1px solid #E5E7EB; color: inherit; text-decoration: none; transition: background-color .2s ease; }
        .gb2-cijfer:first-child { border-left: 0; }
        .gb2-cijfer:hover { background: #F7F8F6; }
        a.gb2-cijfer:focus-visible { outline: 2px solid #9BCB6C; outline-offset: -2px; }
        a.gb2-cijfer:active { background: #EEF6E6; }
        .gb2-cijfer::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 3px; background: #9BCB6C; transform: scaleX(0); transform-origin: left; transition: transform .3s ease; }
        .gb2-cijfer:hover::before { transform: scaleX(1); }
        .gb2-groot { display: flex; align-items: center; gap: 8px; font: 800 clamp(1.75rem, 3.2vw, 2.25rem)/1.1 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.03em; color: #1A1A1A; white-space: nowrap; }
        .gb2-groot svg { color: #9BCB6C; }
        .gb2-klein { display: block; margin-top: 10px; font: 600 11px/1.4 var(--font-montserrat), system-ui, sans-serif; letter-spacing: .1em; text-transform: uppercase; color: #545454; }
        .gb2-onder { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px 28px; padding: 16px 24px; border-top: 1px solid #E5E7EB; background: #F7F8F6; }
        .gb2-onder span { display: inline-flex; align-items: center; gap: 8px; font: 500 13.5px var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }
        .gb2-onder i { width: 18px; height: 18px; border-radius: 50%; display: grid; place-items: center; background: rgba(155,203,108,0.22); color: #5E9A3A; }
        @media (prefers-reduced-motion: reduce) { .gb2-cijfer::before { transition: none; } }
        @media (max-width: 820px) {
          .gb2-cijfers { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .gb2-cijfer:nth-child(3) { border-left: 0; }
          .gb2-cijfer:nth-child(n + 3) { border-top: 1px solid #E5E7EB; }
        }
        @media (max-width: 560px) {
          .gb2-boven { padding: 18px 18px; }
          .gb2-boven h3 { font-size: 15.5px; }
          .gb2-cijfer { padding: 20px 16px 22px; }
          .gb2-klein { letter-spacing: .05em; font-size: 10.5px; }
          .gb2-onder { flex-direction: column; align-items: flex-start; padding: 16px 18px; }
        }
      `}</style>
      <div className="gb2-wrap">
        <div className="gb2-kop">
          <span className="gb2-chip">Garantie</span>
          <h2 id="gb2-titel" className="do-h2">Wij dragen het risico, <mark>niet&nbsp;jij.</mark></h2>
          <p className="do-p"><span className="gb2-regel">Op de MOS&#8209;MAX behandeling krijg je 10&nbsp;jaar garantie.</span> <span className="gb2-regel">Zwart op wit, in je&nbsp;offerte.</span></p>
        </div>
        <div className="gb2-kaart">
          <div className="gb2-boven">
            <h3><mark>De cijfers</mark> achter de garantie</h3>
            <span className="gb2-vink" aria-hidden="true"><Check size={19} strokeWidth={3} /></span>
          </div>
          <div className="gb2-cijfers">
            {cijfers.map((c) => {
              const inhoud = (
                <>
                  <span className="gb2-groot">{c.groot}{c.ster && <Star size={22} fill="currentColor" strokeWidth={0} aria-hidden="true" />}</span>
                  <span className="gb2-klein">{c.klein}</span>
                </>
              );
              return c.href
                ? <a key={c.klein} className="gb2-cijfer" href={c.href} target="_blank" rel="noopener noreferrer">{inhoud}</a>
                : <div key={c.klein} className="gb2-cijfer">{inhoud}</div>;
            })}
          </div>
          <div className="gb2-onder">
            {beloften.map((b) => <span key={b}><i aria-hidden="true"><Check size={11} strokeWidth={3.2} /></i>{b}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
