export const REVIEW_CSS = `
// Sterrenpagina: /review
  .rv { position: relative; min-height: 100vh; padding: 170px 24px 110px; text-align: center; background: radial-gradient(640px 320px at 50% 0%, rgba(155,203,108,0.10), transparent 70%), #F7F8F6; }
  .rv-in { max-width: 560px; margin: 0 auto; }
  .rv-oog { margin: 0 0 12px; font: 700 13px var(--font-montserrat), system-ui, sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: #9BCB6C; }
  .rv h1 { margin: 0 0 14px; font: 800 clamp(1.9rem, 4.4vw, 2.8rem)/1.12 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; text-wrap: balance; }
  .rv-sub { margin: 0 0 36px; font: 400 16.5px/1.7 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: pretty; }
  .rv-kaart { background: #FFFFFF; border-radius: 16px; box-shadow: 0 2px 16px rgba(0,0,0,0.07); padding: 32px 24px; }
  .rv-sterren { display: flex; justify-content: center; gap: 6px; }
  .rv-ster { appearance: none; border: 0; background: transparent; padding: 6px; border-radius: 12px; cursor: pointer; color: #E5E7EB; line-height: 0;
    transition: color .15s ease, transform .15s ease, background-color .15s ease; }
  .rv-ster svg { width: clamp(42px, 13vw, 56px); height: clamp(42px, 13vw, 56px); }
  .rv-ster.aan { color: #F4B400; }
  .rv-ster:hover { transform: scale(1.08); }
  .rv-ster:active { transform: scale(0.96); }
  .rv-ster:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; }
  .rv-label { min-height: 24px; margin: 14px 0 0; font: 500 15px var(--font-inter), system-ui, sans-serif; color: #545454; }
  .rv-form { display: grid; gap: 16px; text-align: left; }
  .rv-veld label { display: block; margin: 0 0 6px; font: 600 14px var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }
  .rv-veld label small { font-weight: 400; color: #545454; }
  .rv-veld input, .rv-veld textarea { width: 100%; box-sizing: border-box; border: 1px solid #E5E7EB; border-radius: 12px; padding: 13px 14px; font: 400 16px var(--font-inter), system-ui, sans-serif; color: #1A1A1A; background: #FFFFFF;
    transition: border-color .15s ease, box-shadow .15s ease; }
  .rv-veld textarea { min-height: 140px; resize: vertical; }
  .rv-veld input:focus, .rv-veld textarea:focus { outline: none; border-color: #9BCB6C; box-shadow: 0 0 0 3px rgba(155,203,108,0.2); }
  .rv-knop { display: inline-flex; align-items: center; justify-content: center; width: 100%; height: 52px; border: 0; border-radius: 12px; cursor: pointer; background: #9BCB6C; color: #FFFFFF;
    font: 700 15.5px var(--font-montserrat), system-ui, sans-serif; box-shadow: 0 8px 20px -10px rgba(122,181,78,0.7); text-decoration: none;
    transition: background-color .2s ease, box-shadow .2s ease, transform .2s ease; }
  .rv-knop:hover { background: #7AB54E; box-shadow: 0 12px 26px -10px rgba(122,181,78,0.8); }
  .rv-knop:active { transform: translateY(1px); }
  .rv-knop:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }
  .rv-knop:disabled { opacity: .6; cursor: default; }
  .rv-fout { margin: 0; font: 500 14px var(--font-inter), system-ui, sans-serif; color: #B42318; }
  .rv-ok { margin: 0; font: 400 16.5px/1.7 var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }
  .rv-hp { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
  @media (max-width: 560px) { .rv { padding: 130px 16px 80px; } .rv-kaart { padding: 26px 18px; } .rv-sterren { gap: 0; } }
`;
