"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarCheck, Check, ChevronDown, ChevronRight, MapPin, MessageCircle, Phone } from "lucide-react";
import BackLink from "@/components/back-link";
import { Tm } from "@/components/tm";
import PageLayout from "@/components/page-layout";
import BeforeAfterSlider from "@/components/before-after-slider";
import HeroVertrouwen from "@/components/hero-vertrouwen";
import SiteReviews from "@/components/site-reviews";
import SiteServices from "@/components/site-services";
import SiteDakcheck from "@/components/site-dakcheck";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";
import { REGIO_CSS } from "@/components/regio-pagina";
import { DIENST_CSS } from "@/components/dienst-stijl";
import { COATING_CSS } from "@/components/coating-stijl";

export type GemeenteInhoud = {
  /** Naam van de gemeente, zoals ze in de tekst staat. */
  naam: string;
  provincie: { naam: string; href: string };
  deelgemeenten: string[];
  voor: string;
  na: string;
  /** Uitleg over het klimaat en de daken in de gemeente (klikvragen). */
  lokaal: { titel: string; tekst: React.ReactNode }[];
  resultaten: { voor: string; na: string }[];
  buren: { naam: string; href?: string }[];
  faqs: { q: string; a: string }[];
};

const GEM_CSS = `
  /* Titel op twee regels; de grootte schaalt mee met de kolom zodat regel 1 altijd past naast de foto */
  .gp-hero-tekst { container-type: inline-size; min-width: 0; }
  main h1.rg-h1.gp-h1 { font-size: min(2.875rem, 6.25cqi) !important; line-height: 1.1 !important; }
  .rg-h1.gp-h1 span { display: block; white-space: nowrap; }
  @media (max-width: 640px) {
    main h1.rg-h1.gp-h1 { font-size: min(1.75rem, 7.6cqi) !important; }
    .rg-h1.gp-h1 span, .rg-h1.gp-h1 em { display: inline; white-space: normal; }
  }
  /* Intro: regels even lang verdeeld, geen los woord op het einde */
  .rg-intro.gp-intro-tekst { max-width: none; font-size: 16px; line-height: 1.65; }
  .rg-intro.gp-intro-tekst { text-wrap: balance; }
  @media (max-width: 640px) { .rg-intro.gp-intro-tekst { font-size: 15.5px; } }
  @media (max-width: 360px) { .rg-intro.gp-intro-tekst { font-size: 14.5px; line-height: 1.6; } }
  .rg-h1.gp-h1 em { overflow-wrap: anywhere; }
  .gp-intro { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: 72px; align-items: center; }
  .gp-intro .do-p { margin-top: 16px; }
  .gp-foto { position: relative; }
  .gp-foto img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 20px; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -44px rgba(30,51,36,0.45); }
  .gp-foto span { position: absolute; left: 16px; bottom: 16px; display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px; border-radius: 12px; background: rgba(11,15,12,0.85); color: #FFFFFF; font: 700 13.5px var(--font-montserrat), system-ui, sans-serif; }
  .gp-foto span svg { color: #9BCB6C; }
  .gp-buren { list-style: none; margin: 0 auto; padding: 0; max-width: 900px; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
  .gp-buren li { flex: 0 1 calc(25% - 7.5px); min-width: 0; }
  .gp-buren a, .gp-buren span { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 14px 16px; border-radius: 12px; background: #FFFFFF; border: 1px solid #E5E7EB; font: 700 14.5px var(--font-montserrat), system-ui, sans-serif; color: #1A1A1A; text-decoration: none; transition: border-color .15s ease, color .15s ease, transform .15s ease; }
  .gp-buren span { font-weight: 600; }
  .gp-buren svg { flex: none; color: #9BCB6C; }
  .gp-buren a:hover { border-color: #9BCB6C; color: #7AB54E; transform: translateY(-1px); }
  .gp-buren a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; }
  .gp-blok { display: block; }
  .gp-buren-meer { margin: 22px 0 0; text-align: center; font: 400 15px var(--font-inter), system-ui, sans-serif; color: #545454; }
  .gp-buren-meer a { color: #1A1A1A; font-weight: 600; text-decoration: none; background: linear-gradient(#9BCB6C, #9BCB6C) 0 100% / 100% 2px no-repeat; }
  .gp-buren-meer a:hover { color: #7AB54E; }
  @media (max-width: 960px) { .gp-intro { grid-template-columns: minmax(0, 1fr); gap: 36px; } .gp-foto img { aspect-ratio: 4 / 3; } .gp-buren li { flex-basis: calc(50% - 5px); } }
`;

/** Gemeentepagina: hero, lokale intro, diensten, realisaties, reviews, inspectie, omgeving, FAQ, richtprijs. */
export default function GemeentePagina({ r }: { r: GemeenteInhoud }) {
  const [openLokaal, setOpenLokaal] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [bezoekOpen, setBezoekOpen] = useState(false);
  const plaatsen = r.deelgemeenten.length ? `${r.naam}, ${r.deelgemeenten.join(" en ")}` : r.naam;

  return (
    <PageLayout>
      <style>{DIENST_CSS + COATING_CSS + REGIO_CSS + GEM_CSS}</style>

      {/* 1 · Hero */}
      <section className="rg-hero">
        <div className="do-wrap rg-hero-grid">
          <div className="gp-hero-tekst">
            <BackLink href={r.provincie.href} />
            <p className="do-kruimel" style={{ marginTop: 16 }}>
              <Link href="/">Home</Link><ChevronRight size={13} color="#9BCB6C" />
              <Link href={r.provincie.href}>{r.provincie.naam}</Link><ChevronRight size={13} color="#9BCB6C" />
              {r.naam}
            </p>
            <p className="rg-oog">{plaatsen}</p>
            <h1 className="rg-h1 gp-h1"><span>Dakontmossing en dakcoating</span> <em>in {r.naam}.</em></h1>
            <p className="rg-intro gp-intro-tekst"><span>Is je dak vervuild, begroeid met mos of toe aan een nieuwe uitstraling?</span> <span>MOS&#8209;X is gespecialiseerd in dakreiniging, dakontmossing, hydrofuge en dakcoating in&nbsp;{r.naam}.</span> <span>We geven je dak een tweede leven met een behandeling op&nbsp;maat.</span></p>
            <ul className="rg-vink">
              <li><i><Check size={14} strokeWidth={3.2} /></i><span>10 jaar garantie op MOS&#8209;MAX<Tm t="™" /> dakcoating</span></li>
              <li><i><Check size={14} strokeWidth={3.2} /></i><span>Gratis plaatsbezoek, vaste prijs vooraf</span></li>
              <li><i><Check size={14} strokeWidth={3.2} /></i><span>Je richtprijs online in 60 seconden</span></li>
            </ul>
            <div className="rg-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken je prijs in 60 seconden<ChevronRight size={17} /></Link>
              <a className="do-knop do-knop-tel" href="tel:+32468352869"><Phone size={16} />+32 468 35 28 69</a>
            </div>
            <HeroVertrouwen licht />
          </div>
          <div>
            <div className="rg-slider">
              <BeforeAfterSlider beforeSrc={r.voor} afterSrc={r.na} borderRadius="0" aspectRatio="5/4" />
            </div>
            <p className="rg-slider-tip"><b>← Sleep →</b>Sleep over de foto en zie het dak voor en na</p>
          </div>
        </div>
      </section>

      {/* 2 · Lokale introductie */}
      <section className="do-sectie do-zacht">
        <div className="do-wrap gp-intro">
          <div>
            <p className="do-oog">Jouw vertrouwde dakontmosser in {r.naam}</p>
            <h2 className="do-h2">Een verzorgd dak begint <span>bij de juiste aanpak.</span></h2>
            <p className="do-p">Woon je in {r.naam} en is je dak toe aan een grondige reiniging of extra bescherming? Bij MOS&#8209;X bekijken we eerst de staat van je dak. Afhankelijk van het materiaal en de slijtage adviseren we de behandeling die je dak echt nodig heeft.</p>
            <div className="dc-acc rg-acc">
              {r.lokaal.map((f, i) => {
                const open = openLokaal === i;
                return (
                  <div key={f.titel} className={open ? "dc-acc-item open" : "dc-acc-item"}>
                    <button type="button" aria-expanded={open} onClick={() => setOpenLokaal(open ? null : i)}>
                      {f.titel}
                      <ChevronDown size={20} className="do-pijl" aria-hidden="true" />
                    </button>
                    <div className="dc-acc-tekst"><div>{f.tekst}</div></div>
                  </div>
                );
              })}
            </div>
            <div className="dc-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={17} /></Link>
              <button type="button" className="do-knop do-knop-licht" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Gratis plaatsbezoek</button>
            </div>
          </div>
          <div className="gp-foto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/IMG_5900.JPEG" alt={`Dakreiniging door MOS-X, ook in ${r.naam}`} loading="lazy" decoding="async" style={{ objectPosition: "30% 30%" }} />
            <span><MapPin size={15} />Actief in {r.naam}</span>
          </div>
        </div>
      </section>

      {/* 3 · Onze behandelingen */}
      <SiteServices />

      {/* 4 · Realisaties */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="do-kop">
            <div>
              <p className="do-oog">Voor en na</p>
              <h2 className="do-h2">Onze <span>realisaties.</span></h2>
            </div>
            <Link className="do-knop do-knop-licht" href="/realisaties">Bekijk alle realisaties<ChevronRight size={17} /></Link>
          </div>
          <div className="do-resultaten">
            {r.resultaten.map((x) => (
              <div key={x.voor} className="dc-res">
                <BeforeAfterSlider beforeSrc={x.voor} afterSrc={x.na} borderRadius="0" aspectRatio="4/3" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · Google-reviews */}
      <SiteReviews />

      {/* 6 · Gratis dakinspectie */}
      <SiteDakcheck />

      {/* 7 · In jouw omgeving */}
      <section className="do-sectie do-zacht">
        <div className="do-wrap">
          <div className="dc-mv-kop">
            <p className="do-oog">Ook in jouw omgeving</p>
            <h2 className="do-h2">Niet alleen actief <span>in {r.naam}.</span></h2>
          </div>
          <ul className="gp-buren">
            {r.buren.map((b) => (
              <li key={b.naam}>
                {b.href ? <Link href={b.href}>{b.naam}<ChevronRight size={15} /></Link> : <span>{b.naam}<MapPin size={15} /></span>}
              </li>
            ))}
          </ul>
          <p className="gp-buren-meer">Bekijk alle gemeentes in <Link href={r.provincie.href}>de provincie {r.provincie.naam}</Link>.</p>
        </div>
      </section>

      {/* 8 · FAQ */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="dc-mv-kop">
            <p className="do-oog">Veelgestelde vragen</p>
            <h2 className="do-h2">Vragen over dakreiniging <span className="gp-blok">in {r.naam}.</span></h2>
          </div>
          <div className="dc-mv">
            {r.faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={open ? "dc-mv-item open" : "dc-mv-item"}>
                  <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : i)}>
                    <span className="dc-mv-q">{f.q}</span>
                    <span className="dc-mv-plus" aria-hidden="true" />
                  </button>
                  <div className="dc-acc-tekst"><div><p className="dc-faq-p"><Tm t={f.a} /></p></div></div>
                </div>
              );
            })}
            <div className="dc-faq-meer">
              <b>Staat je vraag er niet bij?</b>
              <a className="do-knop do-knop-g" href="https://wa.me/32468352869" target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />Stel je vraag via WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* 9 · Afsluitende CTA */}
      <section className="do-sectie do-zacht dc-eind-sectie">
        <div className="do-wrap">
          <div className="dc-eind">
            <div className="dc-eind-tekst">
              <p className="do-oog">Klaar in 60 seconden</p>
              <h2>Wat kost een dakreiniging <span>in {r.naam}?</span></h2>
              <p className="dc-eind-p">Bereken online meteen je richtprijs. Gratis en vrijblijvend.</p>
              <ul className="dc-eind-lijst">
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Je ziet meteen je prijs</li>
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Je bespaart tijd én geld</li>
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Je vergelijkt de opties voor je beslist</li>
              </ul>
              <div className="dc-eind-knoppen">
                <Link className="do-knop do-knop-g mx-glow dc-eind-hoofd" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={18} /></Link>
                <button type="button" className="do-knop do-knop-d" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Gratis plaatsbezoek</button>
              </div>
            </div>
            <div className="dc-eind-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="dc-eind-foto" src="/images/IMG_4584 Vooraanzicht dakcoating.JPEG" alt="Woning met een vers behandeld dak" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </section>

      <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} defaultDienst="Dakreiniging" bron={`Gemeentepagina ${r.naam}`} />
    </PageLayout>
  );
}
