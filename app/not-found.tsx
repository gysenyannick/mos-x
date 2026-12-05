import type { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/page-layout";

export const metadata: Metadata = {
  title: "Pagina niet gevonden",
  robots: { index: false, follow: true },
};

const CSS = `
  .nf { position: relative; padding: 170px 24px 110px; text-align: center; background: radial-gradient(640px 320px at 50% 0%, rgba(155,203,108,0.10), transparent 70%), #F7F8F6; }
  .nf > div { max-width: 640px; margin: 0 auto; }
  .nf .nf-oog { margin: 0 0 12px; font: 700 13px var(--font-montserrat), system-ui, sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: #9BCB6C; }
  .nf h1 { margin: 0 0 16px; font: 800 clamp(2rem, 4.4vw, 3rem)/1.1 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; text-wrap: balance; }
  .nf p { margin: 0 0 32px; font: 400 16.5px/1.7 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
  .nf-knoppen { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
  .nf-knop { display: inline-flex; align-items: center; justify-content: center; height: 50px; padding: 0 24px; border-radius: 12px; font: 700 15px var(--font-montserrat), system-ui, sans-serif; text-decoration: none;
    transition: background-color .2s ease, box-shadow .2s ease, transform .2s ease, border-color .2s ease; }
  .nf-knop-g { background: #9BCB6C; color: #FFFFFF; box-shadow: 0 8px 20px -10px rgba(122,181,78,0.7); }
  .nf-knop-g:hover { background: #7AB54E; box-shadow: 0 12px 26px -10px rgba(122,181,78,0.8); }
  .nf-knop-w { background: #FFFFFF; color: #1A1A1A; border: 1px solid #E5E7EB; }
  .nf-knop-w:hover { border-color: #9BCB6C; box-shadow: 0 8px 20px -12px rgba(26,26,26,0.25); }
  .nf-knop:active { transform: translateY(1px); }
  .nf-knop:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }
  @media (max-width: 560px) { .nf { padding: 130px 16px 80px; } .nf-knop { width: 100%; } }
`;

export default function NietGevonden() {
  return (
    <PageLayout>
      <style>{CSS}</style>
      <section className="nf">
        <div>
          <p className="nf-oog">Fout 404</p>
          <h1>Deze pagina bestaat niet (meer).</h1>
          <p>Misschien is de link verouderd of zit er een tikfout in het adres. Via de knoppen hieronder kom je snel terug op het juiste spoor.</p>
          <div className="nf-knoppen">
            <Link className="nf-knop nf-knop-g" href="/">Naar de homepage</Link>
            <Link className="nf-knop nf-knop-w" href="/contact">Contacteer ons</Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
