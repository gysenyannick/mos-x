/**
 * Sfeer voor de MOS-MAX-pagina: krachtigere groene achtergronden, zwevende ringen en zachte overgangen.
 * Alles hangt onder .mm-pagina, zodat andere pagina's niet veranderen.
 */
export const MM_CSS = `
  .mm-pagina .do-zacht + .do-wit, .mm-pagina .do-wit + .do-zacht { border-top: 0; }

  /* Witte secties: grote groene gloed rechtsboven, ring en tweede gloed linksonder */
  .mm-pagina .do-wit::before { top: -260px; right: -220px; width: 900px; height: 900px;
    background: radial-gradient(closest-side, rgba(155,203,108,0.24), rgba(155,203,108,0.08) 55%, transparent);
    animation: mm-drijf 22s ease-in-out infinite; }
  .mm-pagina .do-wit::after { inset: 0;
    background:
      radial-gradient(circle at 8% 88%, transparent 150px, rgba(155,203,108,0.28) 151px, rgba(155,203,108,0.28) 152.5px, transparent 154px),
      radial-gradient(circle at 8% 88%, transparent 210px, rgba(155,203,108,0.14) 211px, rgba(155,203,108,0.14) 212px, transparent 213px),
      radial-gradient(620px 420px at 0% 100%, rgba(155,203,108,0.14), transparent 70%); }

  /* Zachte secties: groenig verloop, gloed linksonder en een ring rechtsboven */
  .mm-pagina .do-zacht { background: linear-gradient(170deg, #F7F8F6 0%, #EEF6E6 55%, #F7F8F6 100%); }
  .mm-pagina .do-zacht::before { left: -260px; bottom: -300px; width: 960px; height: 960px;
    background: radial-gradient(closest-side, rgba(155,203,108,0.26), rgba(155,203,108,0.08) 55%, transparent);
    animation: mm-drijf 26s ease-in-out infinite reverse; }
  .mm-pagina .do-zacht::after {
    background:
      radial-gradient(circle at 92% 14%, transparent 120px, rgba(122,181,78,0.30) 121px, rgba(122,181,78,0.30) 122.5px, transparent 124px),
      radial-gradient(rgba(94,143,56,0.16) 1px, transparent 1.3px) 0 0 / 22px 22px; }

  /* Donkere werkwijze: diepere groene lichtvlekken */
  .mm-pagina .do-donker { background:
      radial-gradient(800px 520px at 0% 0%, rgba(155,203,108,0.26), transparent 62%),
      radial-gradient(700px 480px at 100% 100%, rgba(155,203,108,0.18), transparent 62%),
      linear-gradient(160deg, #1E3324 0%, #0B0F0C 70%); }

  /* Hero-titel: langere zin, mooi verdeeld over de regels */
  .mm-pagina .mm-h1 { max-width: 600px; font-size: clamp(1.9rem, 2.7vw, 2.4rem); line-height: 1.08; text-wrap: balance; }
  @media (max-width: 640px) { .mm-pagina .mm-h1 { font-size: clamp(1.75rem, 8.2vw, 2.4rem); } }

  /* Garantie: het zegel zweeft zacht */
  .mm-pagina .do-zegel { animation: mm-zweef 6s ease-in-out infinite; }

  @keyframes mm-drijf { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(-40px, 30px) scale(1.06); } }
  @keyframes mm-zweef { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

  /* Inzweven bij het scrollen (alleen als JavaScript het element markeert) */
  .mm-pagina .mm-uit { opacity: 0; transform: translateY(22px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1); }
  .mm-pagina .mm-uit.mm-in { opacity: 1; transform: none; }

  @media (prefers-reduced-motion: reduce) {
    .mm-pagina .do-wit::before, .mm-pagina .do-zacht::before, .mm-pagina .do-zegel { animation: none; }
    .mm-pagina .mm-uit { opacity: 1; transform: none; transition: none; }
  }
  @media (max-width: 767px) {
    .mm-pagina .do-wit::before { width: 620px; height: 620px; right: -260px; top: -200px; }
    .mm-pagina .do-zacht::before { width: 640px; height: 640px; }
  }
`;

/** Elementen die bij het scrollen inzweven. */
export const MM_ZWEVEN = [
  ".do-sectie .do-oog", ".do-sectie h2", ".do-sectie .do-p", ".do-garantie", ".do-stap", ".dc-acc-item",
  ".mn-punt", ".rn-kaart", ".rn-noot", ".dc-nu-kaart", ".dc-res", ".dc-mv-item", ".dc-faq-item", ".dc-bel",
].join(", ");
