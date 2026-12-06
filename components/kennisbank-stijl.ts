/** Opmaak van de kennisbank (overzicht, kaarten en artikels). */
export const KENNISBANK_CSS = `
  .kb-oog { margin: 0 0 12px; font: 700 12.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: #7AB54E; }
  .kb-kruimel { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 22px; font: 400 14px var(--font-inter), system-ui, sans-serif; color: #8E8E89; }
  .kb-kruimel a { color: #545454; text-decoration: none; transition: color .2s ease; }
  .kb-kruimel a:hover { color: #7AB54E; }
  .kb-kruimel a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; border-radius: 2px; }

  /* ── Overzicht: kop ───────────────────────────────────────────── */
  .kb-held { position: relative; padding: 150px 24px 64px; background: radial-gradient(720px 380px at 88% 0%, rgba(155,203,108,0.14), transparent 70%), radial-gradient(520px 300px at 0% 100%, rgba(155,203,108,0.06), transparent 70%), #F7F8F6; border-bottom: 1px solid #E5E7EB; }
  .kb-held-in { max-width: 1180px; margin: 0 auto; }
  .kb-held h1 { margin: 0 0 18px; font: 800 clamp(2.2rem, 4.6vw, 3.5rem)/1.06 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }
  .kb-held h1 span { display: block; color: #9BCB6C; }
  .kb-held-p { max-width: 620px; margin: 0 0 32px; font: 400 17px/1.7 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: pretty; }
  .kb-zoek { position: relative; max-width: 760px; margin: 0 0 18px; }
  .kb-zoek svg { position: absolute; left: 20px; top: 50%; transform: translateY(-50%); color: #8E8E89; pointer-events: none; }
  .kb-zoek input { width: 100%; box-sizing: border-box; height: 60px; padding: 0 20px 0 54px; border-radius: 14px; border: 1px solid #E5E7EB; background: #FFFFFF; font: 400 16px var(--font-inter), system-ui, sans-serif; color: #1A1A1A;
    box-shadow: 0 2px 16px rgba(0,0,0,0.05); transition: border-color .2s ease, box-shadow .2s ease; }
  .kb-zoek input::placeholder { color: #8E8E89; }
  .kb-zoek input:hover { border-color: #C9DDB4; }
  .kb-zoek input:focus { outline: none; border-color: #9BCB6C; box-shadow: 0 0 0 4px rgba(155,203,108,0.18), 0 2px 16px rgba(0,0,0,0.05); }
  .kb-chips { display: flex; flex-wrap: wrap; gap: 10px; }
  .kb-chip { height: 42px; padding: 0 18px; border-radius: 999px; border: 1px solid #E5E7EB; background: #FFFFFF; cursor: pointer; font: 500 14.5px var(--font-inter), system-ui, sans-serif; color: #1A1A1A; white-space: nowrap;
    transition: background-color .2s ease, border-color .2s ease, color .2s ease, box-shadow .2s ease, transform .15s ease; }
  .kb-chip:hover { border-color: #9BCB6C; box-shadow: 0 6px 16px -10px rgba(122,181,78,0.6); }
  .kb-chip:active { transform: translateY(1px); }
  .kb-chip:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }
  .kb-chip[aria-pressed="true"] { background: #9BCB6C; border-color: #9BCB6C; color: #FFFFFF; font-weight: 600; box-shadow: 0 8px 20px -12px rgba(122,181,78,0.9); }
  .kb-chip[aria-pressed="true"]:hover { background: #7AB54E; border-color: #7AB54E; }

  /* ── Overzicht: lijst ─────────────────────────────────────────── */
  .kb-lijst { max-width: 1180px; margin: 0 auto; padding: 72px 24px 104px; }
  .kb-groep + .kb-groep { margin-top: 72px; }
  .kb-groep-kop { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin: 0 0 24px; }
  .kb-groep-kop h2 { margin: 0; font: 800 clamp(1.5rem, 2.4vw, 1.9rem)/1.15 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }
  .kb-groep-kop a { flex: none; font: 600 14.5px var(--font-inter), system-ui, sans-serif; color: #7AB54E; text-decoration: none; transition: color .2s ease; }
  .kb-groep-kop a:hover { color: #1A1A1A; }
  .kb-groep-kop a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; border-radius: 4px; }
  .kb-resultaat { margin: 0 0 24px; font: 500 15px var(--font-inter), system-ui, sans-serif; color: #545454; }
  .kb-leeg { padding: 48px 24px; border-radius: 16px; background: #F7F8F6; text-align: center; font: 400 16px/1.7 var(--font-inter), system-ui, sans-serif; color: #545454; }
  .kb-leeg a { color: #1A1A1A; font-weight: 600; text-decoration: underline; text-decoration-color: #9BCB6C; text-underline-offset: 3px; }

  .kb-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 22px; }
  .kb-grid > * { grid-column: span 2; }
  .kb-grid.uitgelicht > :nth-child(-n+2) { grid-column: span 3; }
  .kb-grid.drie { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .kb-grid.drie > * { grid-column: auto; }

  .kb-kaart { display: flex; flex-direction: column; overflow: hidden; border-radius: 16px; background: #FFFFFF; border: 1px solid #E5E7EB; text-decoration: none; color: inherit;
    box-shadow: 0 2px 16px rgba(0,0,0,0.07); transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
  .kb-kaart:hover { transform: translateY(-3px); border-color: rgba(155,203,108,0.55); box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 24px 44px -26px rgba(26,26,26,0.35); }
  .kb-kaart:active { transform: translateY(-1px); }
  .kb-kaart:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }
  .kb-kaart-beeld { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: #E8EDE2; }
  .kb-kaart-beeld img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .5s ease; }
  .kb-kaart:hover .kb-kaart-beeld img { transform: scale(1.04); }
  .kb-kaart-tekst { display: flex; flex-direction: column; flex: 1; padding: 20px 22px 22px; }
  .kb-kaart-cat { margin: 0 0 8px; font: 700 11.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: #7AB54E; }
  .kb-kaart-titel { margin: 0 0 8px; font: 800 18px/1.3 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; color: #1A1A1A; text-wrap: balance; }
  .kb-grid.uitgelicht > :nth-child(-n+2) .kb-kaart-titel { font-size: 21px; }
  .kb-kaart-p { margin: 0 0 16px; font: 400 14.5px/1.6 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
  .kb-kaart-meer { margin-top: auto; display: inline-flex; align-items: center; gap: 4px; font: 700 14px var(--font-montserrat), system-ui, sans-serif; color: #7AB54E; transition: gap .2s ease, color .2s ease; }
  .kb-kaart:hover .kb-kaart-meer { gap: 8px; color: #1A1A1A; }

  /* ── Artikel ──────────────────────────────────────────────────── */
  .ka-kop { padding: 140px 24px 40px; background: radial-gradient(640px 320px at 90% 0%, rgba(155,203,108,0.10), transparent 70%); }
  .ka-kop-in { max-width: 1180px; margin: 0 auto; }
  .ka-kop h1 { max-width: 860px; margin: 0 0 22px; font: 800 clamp(2rem, 4.2vw, 3.2rem)/1.08 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; text-wrap: balance; }
  .ka-auteur { display: flex; align-items: center; gap: 12px; font: 400 14.5px/1.4 var(--font-inter), system-ui, sans-serif; color: #545454; }
  .ka-auteur img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 2px solid #FFFFFF; box-shadow: 0 0 0 1px #E5E7EB; }
  .ka-auteur b { display: block; font: 700 15px var(--font-montserrat), system-ui, sans-serif; color: #1A1A1A; }
  .ka-beeld { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
  .ka-beeld img { display: block; width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 20px; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 30px 60px -34px rgba(26,26,26,0.4); }

  .ka-raster { max-width: 1180px; margin: 0 auto; padding: 56px 24px 96px; display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 64px; align-items: start; }
  .ka-tekst { max-width: 720px; font-family: var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }
  .ka-tekst .ka-intro p:not(.kb-oog) { font-size: 18.5px; line-height: 1.7; color: #1A1A1A; }
  .ka-intro { margin: 0 0 24px; }
  .ka-kort { margin: 0 0 44px; padding: 24px 26px; border-radius: 16px; background: linear-gradient(135deg, rgba(155,203,108,0.12), rgba(155,203,108,0.04)); border: 1px solid rgba(155,203,108,0.35); }
  .ka-kort .kb-oog { margin-bottom: 8px; }
  .ka-tekst .ka-kort p:not(.kb-oog) { margin: 0; font: 500 17.5px/1.7 var(--font-inter), system-ui, sans-serif; color: #1A1A1A; text-wrap: pretty; }
  .ka-tekst section + section { margin-top: 40px; }
  .ka-tekst h2 { margin: 0 0 14px; font: 800 clamp(1.3rem, 2vw, 1.55rem)/1.25 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; text-wrap: balance; scroll-margin-top: 110px; }
  .ka-tekst p:not(.kb-oog) { margin: 0 0 14px; font-size: 17px; line-height: 1.75; color: #3A3A3A; text-wrap: pretty; }
  .ka-tekst p a, .ka-tekst li a { color: #1A1A1A; font-weight: 600; text-decoration: underline; text-decoration-color: #9BCB6C; text-decoration-thickness: 2px; text-underline-offset: 3px; transition: color .2s ease, text-decoration-color .2s ease; }
  .ka-tekst p a:hover, .ka-tekst li a:hover { color: #7AB54E; text-decoration-color: #7AB54E; }
  .ka-tekst p a:active, .ka-tekst li a:active { color: #1A1A1A; }
  .ka-tekst p a:focus-visible, .ka-tekst li a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; border-radius: 2px; }
  .ka-tekst ul { margin: 4px 0 14px; padding: 0; list-style: none; display: grid; gap: 10px; }
  .ka-tekst li { position: relative; padding-left: 32px; font-size: 16.5px; line-height: 1.65; color: #3A3A3A; text-wrap: balance; }
  .ka-tekst li::before { content: ""; position: absolute; left: 0; top: 4px; width: 20px; height: 20px; border-radius: 50%;
    background: #9BCB6C url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") center / 12px no-repeat; }
  .ka-faq { margin-top: 48px; padding-top: 40px; border-top: 1px solid #E5E7EB; }
  .ka-faq details { border-bottom: 1px solid #E5E7EB; }
  .ka-faq summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 18px 0; cursor: pointer; list-style: none; font: 700 16.5px/1.4 var(--font-montserrat), system-ui, sans-serif; color: #1A1A1A; transition: color .2s ease; }
  .ka-faq summary::-webkit-details-marker { display: none; }
  .ka-faq summary::after { content: "+"; flex: none; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: #F7F8F6; color: #7AB54E; font-size: 20px; font-weight: 600; transition: transform .2s ease, background-color .2s ease; }
  .ka-faq details[open] summary::after { transform: rotate(45deg); background: rgba(155,203,108,0.18); }
  .ka-faq summary:hover { color: #7AB54E; }
  .ka-faq summary:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; border-radius: 4px; }
  .ka-faq details p { margin: 0 0 18px; }

  .ka-tekst .ka-bronnen { margin-top: 48px; padding-top: 28px; border-top: 1px solid #E5E7EB; }
  .ka-bronnen h2 { font-size: 15px; letter-spacing: 0; margin-bottom: 10px; color: #545454; }
  .ka-bronnen ul { gap: 6px; }
  .ka-bronnen li { padding-left: 0; font-size: 14px; }
  .ka-bronnen li::before { display: none; }
  .ka-bronnen a { color: #545454; text-decoration: underline; text-decoration-color: #9BCB6C; text-underline-offset: 3px; transition: color .2s ease; }
  .ka-bronnen a:hover { color: #7AB54E; }
  .ka-bronnen a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; border-radius: 2px; }
  .ka-zij { position: sticky; top: 110px; display: grid; gap: 16px; }
  .ka-cta { position: relative; overflow: hidden; isolation: isolate; padding: 28px 26px 24px; border-radius: 20px; color: #FFFFFF;
    background: radial-gradient(360px 220px at 100% 0%, rgba(155,203,108,0.22), transparent 70%), linear-gradient(160deg, #1E3324 0%, #0B0F0C 80%);
    border-top: 4px solid #9BCB6C; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 30px 60px -30px rgba(11,15,12,0.6); }
  .ka-cta h2 { margin: 0 0 8px; font: 800 21px/1.2 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.025em; text-wrap: balance; }
  .ka-cta p { margin: 0 0 20px; font: 400 15px/1.6 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.72); }
  .ka-knop { display: flex; align-items: center; justify-content: center; gap: 8px; height: 50px; padding: 0 18px; border-radius: 12px; text-decoration: none; white-space: nowrap;
    font: 700 15px var(--font-montserrat), system-ui, sans-serif; transition: background-color .2s ease, box-shadow .2s ease, border-color .2s ease, transform .15s ease; }
  .ka-knop + .ka-knop { margin-top: 10px; }
  .ka-knop-g { background: #9BCB6C; color: #FFFFFF; box-shadow: 0 12px 26px -12px rgba(122,181,78,0.9); }
  .ka-knop-g:hover { background: #7AB54E; box-shadow: 0 14px 30px -12px rgba(122,181,78,1); }
  .ka-knop-l { border: 1px solid rgba(155,203,108,0.55); color: #FFFFFF; }
  .ka-knop-l:hover { border-color: #9BCB6C; background: rgba(155,203,108,0.12); }
  .ka-knop:active { transform: translateY(1px); }
  .ka-knop:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 3px; }
  .ka-tel { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 16px; font: 700 15px var(--font-montserrat), system-ui, sans-serif; color: #FFFFFF; text-decoration: none; transition: color .2s ease; }
  .ka-tel:hover { color: #9BCB6C; }
  .ka-tel:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; border-radius: 4px; }
  .ka-dienst { display: block; padding: 20px 22px; border-radius: 16px; background: #F7F8F6; border: 1px solid #E5E7EB; text-decoration: none; color: inherit; transition: border-color .2s ease, box-shadow .2s ease, transform .2s ease; }
  .ka-dienst:hover { border-color: #9BCB6C; box-shadow: 0 16px 30px -22px rgba(26,26,26,0.35); transform: translateY(-2px); }
  .ka-dienst:active { transform: translateY(0); }
  .ka-dienst:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }
  .ka-dienst b { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; font: 800 16px var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.015em; color: #1A1A1A; }
  .ka-dienst b svg { color: #7AB54E; flex: none; }
  .ka-dienst small { display: block; font: 400 14px/1.55 var(--font-inter), system-ui, sans-serif; color: #545454; }

  .ka-verwant { padding: 80px 24px 96px; background: radial-gradient(640px 320px at 0% 100%, rgba(155,203,108,0.06), transparent 70%), #F7F8F6; border-top: 1px solid #E5E7EB; }
  .ka-verwant-in { max-width: 1180px; margin: 0 auto; }
  .ka-verwant h2 { margin: 0 0 26px; font: 800 clamp(1.5rem, 2.4vw, 1.9rem)/1.15 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }

  @media (max-width: 1024px) {
    .ka-raster { grid-template-columns: minmax(0, 1fr); gap: 48px; }
    .ka-tekst { max-width: none; }
    .ka-zij { position: static; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; }
  }
  @media (max-width: 960px) {
    .kb-grid, .kb-grid.drie { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .kb-grid > *, .kb-grid.uitgelicht > :nth-child(-n+2) { grid-column: auto; }
    .kb-grid.uitgelicht > :first-child { grid-column: 1 / -1; }
    .kb-grid.uitgelicht > :first-child .kb-kaart-beeld { aspect-ratio: 21 / 9; }
  }
  @media (max-width: 720px) {
    .ka-zij { grid-template-columns: minmax(0, 1fr); }
    .ka-beeld img { aspect-ratio: 16 / 10; border-radius: 16px; }
  }
  @media (max-width: 640px) {
    .kb-held { padding: 120px 16px 44px; }
    .kb-held-p { font-size: 16px; margin-bottom: 26px; }
    /* Titel netjes op 2 regels */
    header.kb-held .kb-held-in h1:not(.hero-title) { font-size: min(2.2rem, calc((100vw - 40px) / 12.4)) !important; white-space: nowrap; }
    .kb-zoek input { height: 54px; font-size: 16px; }
    .kb-chips { flex-wrap: nowrap; overflow-x: auto; margin: 0 -16px; padding: 2px 16px 6px; scrollbar-width: none; }
    .kb-chips::-webkit-scrollbar { display: none; }
    /* Groepskop: de link "Naar …" schuift onder de titel in plaats van buiten beeld */
    .kb-groep-kop { flex-wrap: wrap; row-gap: 6px; }
    .kb-lijst { padding: 48px 16px 80px; }
    .kb-groep + .kb-groep { margin-top: 56px; }
    .kb-grid, .kb-grid.drie { grid-template-columns: minmax(0, 1fr); gap: 18px; }
    .kb-grid.uitgelicht > :first-child .kb-kaart-beeld { aspect-ratio: 16 / 10; }
    .kb-grid.uitgelicht > :nth-child(-n+2) .kb-kaart-titel { font-size: 19px; }
    .ka-kop { padding: 116px 16px 32px; }
    .ka-beeld { padding: 0 16px; }
    .ka-raster { padding: 40px 16px 80px; }
    .ka-kort { padding: 20px; }
    .ka-tekst .ka-kort p:not(.kb-oog) { font-size: 16.5px; }
    .ka-tekst p:not(.kb-oog) { font-size: 16.5px; }
    .ka-tekst .ka-intro p:not(.kb-oog) { font-size: 17.5px; }
    .ka-verwant { padding: 64px 16px 80px; }
  }
`;
