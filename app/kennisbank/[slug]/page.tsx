import type { Metadata } from "next";
import { Tm } from "@/components/tm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, ChevronRight, Phone } from "lucide-react";
import PageLayout from "@/components/page-layout";
import JsonLd from "@/components/json-ld";
import KennisbankKaart from "@/components/kennisbank-kaart";
import KbTekst, { kaal } from "@/components/kennisbank-tekst";
import { KENNISBANK_CSS } from "@/components/kennisbank-stijl";
import { ARTIKELS, KENNISBANK_DATUM, KENNISBANK_ONLINE, artikelVoor, categorieVoor, leestijd, type Artikel } from "@/lib/kennisbank";
import { SITE, faqSchema, kruimelSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTIKELS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = artikelVoor((await params).slug);
  if (!a) return {};
  return {
    title: a.seoTitel,
    description: a.omschrijving,
    alternates: { canonical: `/kennisbank/${a.slug}` },
    openGraph: {
      type: "article", title: `${a.seoTitel} | MOS-X`, description: a.omschrijving, url: `/kennisbank/${a.slug}`,
      images: [{ url: encodeURI(a.beeld) }], publishedTime: KENNISBANK_DATUM, modifiedTime: KENNISBANK_DATUM, authors: ["Yannick Gysen"],
    },
  };
}

const anker = (t: string) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function KennisbankArtikel({ params }: Props) {
  const a = artikelVoor((await params).slug);
  if (!a || !KENNISBANK_ONLINE) notFound();
  const cat = categorieVoor(a.categorie);
  const verwant = a.verwant.map(artikelVoor).filter((x): x is Artikel => !!x);
  const url = `${SITE}/kennisbank/${a.slug}`;

  return (
    <PageLayout>
      <style>{KENNISBANK_CSS}</style>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.titel.replace(/\u00AD/g, ""),
            description: a.omschrijving,
            abstract: a.kortAntwoord,
            image: `${SITE}${encodeURI(a.beeld)}`,
            url,
            mainEntityOfPage: url,
            inLanguage: "nl-BE",
            articleSection: cat.naam,
            datePublished: KENNISBANK_DATUM,
            dateModified: KENNISBANK_DATUM,
            ...(a.bronnen ? { citation: a.bronnen.map((b) => b.url) } : {}),
            author: { "@type": "Person", name: "Yannick Gysen", jobTitle: "Zaakvoerder en dakspecialist", url: `${SITE}/over-ons`, worksFor: { "@id": `${SITE}/#bedrijf` } },
            publisher: { "@id": `${SITE}/#bedrijf` },
          },
          kruimelSchema([["Kennisbank", "/kennisbank"], [a.titel.replace(/\u00AD/g, ""), `/kennisbank/${a.slug}`]]),
          ...(a.faq.length ? [faqSchema(a.faq.map((f) => ({ q: f.q, a: kaal(f.a) })))] : []),
        ]}
      />

      <header className="ka-kop">
        <div className="ka-kop-in">
          <nav className="kb-kruimel" aria-label="Kruimelpad">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/kennisbank">Kennisbank</Link><span aria-hidden="true">/</span>
            <Link href={`/kennisbank?categorie=${cat.id}`}>{cat.naam}</Link>
          </nav>
          <p className="kb-oog">{cat.naam}</p>
          <h1>{a.titel}</h1>
          <div className="ka-auteur">
            <img src="/images/yannick-avatar.jpg" alt="" width={44} height={44} />
            <div>
              <b>Geschreven door Yannick</b>
              Dakspecialist bij MOS-X · {leestijd(a)} min leestijd
            </div>
          </div>
        </div>
      </header>

      <div className="ka-beeld">
        <img src={encodeURI(a.beeld)} alt={a.beeldAlt} fetchPriority="high" />
      </div>

      <div className="ka-raster">
        <article className="ka-tekst">
          <div className="ka-intro">
            {a.intro.map((t) => <p key={t}><KbTekst t={t} /></p>)}
          </div>
          <div className="ka-kort">
            <p className="kb-oog">Kort antwoord</p>
            <p>{a.kortAntwoord}</p>
          </div>
          {a.secties.map((s) => (
            <section key={s.kop} aria-labelledby={anker(s.kop)}>
              <h2 id={anker(s.kop)}>{s.kop}</h2>
              {s.tekst.map((t) => <p key={t}><KbTekst t={t} /></p>)}
              {s.lijst && <ul>{s.lijst.map((l) => <li key={l}><KbTekst t={l} /></li>)}</ul>}
              {s.naLijst?.map((t) => <p key={t}><KbTekst t={t} /></p>)}
            </section>
          ))}
          {a.faq.length > 0 && (
            <section className="ka-faq" aria-labelledby="veelgestelde-vragen">
              <h2 id="veelgestelde-vragen">Veelgestelde vragen</h2>
              {a.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p><KbTekst t={f.a} /></p>
                </details>
              ))}
            </section>
          )}
          {a.bronnen && (
            <section className="ka-bronnen" aria-labelledby="bronnen">
              <h2 id="bronnen">Bronnen</h2>
              <ul>
                {a.bronnen.map((b) => <li key={b.url}><a href={b.url} target="_blank" rel="noopener nofollow">{b.naam}</a></li>)}
              </ul>
            </section>
          )}
        </article>

        <aside className="ka-zij" aria-label="Advies voor jouw dak">
          <div className="ka-cta">
            <h2>Wat heeft jouw dak nodig?</h2>
            <p>Ontvang persoonlijk advies van MOS-X. Het plaatsbezoek is gratis en je krijgt vooraf een vaste prijs.</p>
            <Link className="ka-knop ka-knop-g" href="/#dakcontrole"><CalendarCheck size={17} aria-hidden="true" />Gratis dakinspectie</Link>
            <Link className="ka-knop ka-knop-l" href="/#calculator">Bereken je richtprijs<ChevronRight size={16} aria-hidden="true" /></Link>
            <a className="ka-tel" href="tel:+32468352869"><Phone size={15} aria-hidden="true" />+32 468 35 28 69</a>
          </div>
          {cat.id !== "prijzen" && (
            <Link className="ka-dienst" href={cat.dienst.href}>
              <b>Meer over <Tm t={cat.dienst.naam} /><ChevronRight size={18} aria-hidden="true" /></b>
              <small>{cat.dienst.tekst}</small>
            </Link>
          )}
        </aside>
      </div>

      {verwant.length > 0 && (
        <section className="ka-verwant" aria-labelledby="verwant">
          <div className="ka-verwant-in">
            <h2 id="verwant">Gerelateerde artikels</h2>
            <div className="kb-grid drie">
              {verwant.map((v) => <KennisbankKaart key={v.slug} artikel={v} />)}
            </div>
          </div>
        </section>
      )}
    </PageLayout>
  );
}
