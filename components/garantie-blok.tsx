/** Dakcoating-pagina: de garantie, met het ronde 10-jaar-zegel. */
export default function GarantieBlok() {
  return (
    <section className="do-sectie do-zacht gb2-sectie" aria-labelledby="gb2-titel">
      <style>{`
        .gb2-sectie::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(560px 360px at 50% 30%, rgba(155,203,108,0.10), transparent 70%); }
        .gb2-kop { max-width: 680px; margin: 0 auto; text-align: center; }
        .gb2-chip { display: inline-flex; align-items: center; height: 32px; padding: 0 16px; border-radius: 999px; background: rgba(155,203,108,0.16); color: #5E9A3A; font: 700 11.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; }
        .gb2-kop .do-h2 { margin-top: 18px; text-wrap: balance; }
        .gb2-kop .do-h2 mark { background: linear-gradient(transparent 62%, rgba(155,203,108,0.45) 62%, rgba(155,203,108,0.45) 92%, transparent 92%); color: inherit; padding: 0 2px; }
        .gb2-kop .do-p { margin-top: 16px; text-wrap: balance; }
        .gb2-zegel { width: 140px; height: 140px; margin: 36px auto 0; border-radius: 50%; display: grid; place-items: center; text-align: center; color: #FFFFFF;
          background: radial-gradient(circle at 30% 25%, #B8DC94, #9BCB6C 60%);
          box-shadow: 0 0 0 10px rgba(155,203,108,0.15), 0 22px 44px -20px rgba(122,181,78,0.8);
          font-family: var(--font-montserrat), system-ui, sans-serif; }
        .gb2-zegel b { display: block; font-size: 50px; font-weight: 800; line-height: 1; letter-spacing: -0.04em; }
        .gb2-zegel small { display: block; margin-top: 4px; font-size: 10.5px; font-weight: 800; line-height: 1.35; letter-spacing: 0.1em; text-transform: uppercase; }
        @media (max-width: 560px) {
          .gb2-zegel { width: 124px; height: 124px; margin-top: 30px; }
          .gb2-zegel b { font-size: 44px; }
        }
      `}</style>
      <div className="gb2-kop">
        <span className="gb2-chip">Garantie</span>
        <h2 id="gb2-titel" className="do-h2">Wij dragen het risico, <mark>niet&nbsp;jij.</mark></h2>
        <p className="do-p">Op de MOS&#8209;MAX behandeling krijg je 10&nbsp;jaar garantie.</p>
        <div className="gb2-zegel" role="img" aria-label="10 jaar garantie"><div><b>10</b><small>jaar<br />garantie</small></div></div>
      </div>
    </section>
  );
}
