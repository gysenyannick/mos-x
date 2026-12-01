"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Check, ChevronRight, MessageCircle } from "lucide-react";
import BackLink from "@/components/back-link";
import PageLayout from "@/components/page-layout";
import BeforeAfterSlider from "@/components/before-after-slider";
import Realisatieboek from "@/components/realisatieboek";
import HeroVertrouwen from "@/components/hero-vertrouwen";
import SiteReviews from "@/components/site-reviews";
import { DIENST_CSS } from "@/components/dienst-stijl";
import { COATING_CSS } from "@/components/coating-stijl";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";

const projecten = [
  { voor: "/images/herentals-voor.png", na: "/images/herentals-na.png" },
  { voor: "/images/olen-voor.png", na: "/images/olen-na.png" },
  { voor: "/images/Before bevel.jpg", na: "/images/Na bevel.jpg" },
]

const feed = [
  { src: "/images/drone-dakreiniging-oranje.webp", pos: "center" },
  { src: "/images/IMG_5898.JPEG", pos: "center 30%" },
  { src: "/images/dak-zonnepanelen.webp", pos: "center 40%" },
  { src: "/images/15.JPEG", pos: "center" },
  { src: "/images/IMG_4496.JPEG", pos: "center" },
  { src: "/images/koningshooikt-na.jpg", pos: "center" },
  { src: "/images/12.jpg", pos: "center" },
  { src: "/images/rood-dak-na.jpg", pos: "center 45%" },
  { src: "/images/IMG_4584 Vooraanzicht dakcoating.JPEG", pos: "center" },
];

const INSTAGRAM = "https://www.instagram.com/mosx.be/";

function InstaIcoon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function RealisatiesPage() {
  const [bezoekOpen, setBezoekOpen] = useState(false);
  return (
    <PageLayout>
      <style>{DIENST_CSS + COATING_CSS + `
        .rz-oog { margin: 0 0 14px; font-size: 13px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #9BCB6C; font-family: var(--font-montserrat), system-ui, sans-serif; }
        .rz-h2 { margin: 0; font-size: clamp(1.9rem, 3.2vw, 2.6rem); font-weight: 800; line-height: 1.1; letter-spacing: -0.028em; color: #1A1A1A; font-family: var(--font-montserrat), system-ui, sans-serif; }
        .rz-h2 span { color: #9BCB6C; }
        .rz-p { margin: 0; font-size: 16.5px; line-height: 1.7; color: #545454; font-family: var(--font-inter), system-ui, sans-serif; }
        .rz-knop { display: inline-flex; align-items: center; gap: 8px; height: 52px; padding: 0 24px; border-radius: 10px; font-size: 15px; font-weight: 700; text-decoration: none; font-family: var(--font-montserrat), system-ui, sans-serif; transition: background-color .2s ease, border-color .2s ease, color .2s ease, transform .15s ease; }
        .rz-knop:active { transform: translateY(1px); }
        .rz-knop:focus-visible { outline: 2px solid #1A1A1A; outline-offset: 3px; }
        .rz-knop-g { background: #9BCB6C; color: #FFFFFF; box-shadow: 0 10px 24px -12px rgba(122,181,78,0.9); }
        .rz-knop-g:hover { background: #7AB54E; }
        .rz-knop-l { background: #FFFFFF; color: #1A1A1A; border: 1px solid #CFE5B8; }
        .rz-knop-l:hover { background: #F2F8EC; border-color: #9BCB6C; }

        /* Meer op Instagram, onder de projecten */
        .rz-meer { margin: 32px 0 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px 14px; text-align: center; font: 400 15.5px/1.5 var(--font-inter), system-ui, sans-serif; color: #545454; }
        .rz-meer a { display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; border-radius: 999px; border: 1px solid #E5E7EB; background: #FFFFFF; color: #1A1A1A; font: 700 14px var(--font-montserrat), system-ui, sans-serif; text-decoration: none; transition: border-color .2s ease, color .2s ease, box-shadow .2s ease; }
        .rz-meer a:hover { border-color: #9BCB6C; color: #7AB54E; box-shadow: 0 8px 20px -10px rgba(122,181,78,0.6); }
        .rz-meer a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }
        .rz-meer a:active { transform: translateY(1px); }
        /* Afsluiter: titel en zin elk op één regel */
        .dc-eind-tekst:has(.rz-eind-titel) { container-type: inline-size; }
        .dc-eind h2.rz-eind-titel { white-space: nowrap; font-size: min(2.4rem, 6cqi); }
        .dc-eind h2.rz-eind-titel span { display: inline; white-space: nowrap; }
        @media (min-width: 640px) { .dc-eind-p.rz-eind-p { max-width: none; white-space: nowrap; font-size: min(16.5px, 3.4cqi); } }

        /* Hero */
        .rz-hero { padding-bottom: 120px; }
        .rz-hero::after { display: none !important; }
        .rz-hero-bg { position: absolute; inset: 0; z-index: -1; pointer-events: none;
          background: linear-gradient(90deg, #0B0F0C 0%, rgba(11,15,12,0.92) 45%, rgba(11,15,12,0.5) 100%), url("/images/FullSizeRender.JPEG") right 55% / cover no-repeat; }
        .rz-hero-bg::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(155,203,108,0.6), transparent); }
        .rz-h1 { font-size: clamp(2.4rem, 4.4vw, 3.7rem) !important; line-height: 1.04 !important; }
        .rz-h1 span { display: block; color: #9BCB6C; }
        .rz-hero .do-p { max-width: 540px; text-wrap: balance; }
        @media (max-width: 1024px) { .rz-hero-bg { background: linear-gradient(180deg, rgba(11,15,12,0.9) 0%, rgba(11,15,12,0.96) 60%, #0B0F0C 100%), url("/images/FullSizeRender.JPEG") center 55% / cover no-repeat; } }

        .rz-bewijs { margin-top: 28px; padding-top: 24px; border-top: 1px solid #E5E7EB; display: flex; align-items: center; flex-wrap: wrap; gap: 12px 22px; font-size: 14.5px; color: #545454; font-family: var(--font-inter), system-ui, sans-serif; }
        .rz-bewijs b { color: #1A1A1A; font-family: var(--font-montserrat), system-ui, sans-serif; }


        /* Instagram */
        .rz-ig { padding: 96px 24px; background: #F7F8F6; }
        .rz-ig-raster { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 64px; align-items: center; }
        .rz-profiel { margin: 28px 0; display: flex; align-items: center; gap: 14px; }
        .rz-avatar { width: 58px; height: 58px; border-radius: 50%; padding: 3px; background: #9BCB6C; flex: none; }
        .rz-avatar span { display: grid; place-items: center; width: 100%; height: 100%; border-radius: 50%; background: #FFFFFF; border: 2px solid #F7F8F6; }
        .rz-avatar img { width: 38px; height: auto; display: block; }
        .rz-profiel b { display: block; font-size: 15.5px; font-weight: 800; color: #1A1A1A; font-family: var(--font-montserrat), system-ui, sans-serif; }
        .rz-profiel small { font-size: 13.5px; color: #545454; font-family: var(--font-inter), system-ui, sans-serif; }
        @media (max-width: 520px) { .rz-br { display: none; } }
        .rz-feed { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
        .rz-tegel { position: relative; aspect-ratio: 4 / 5; border-radius: 12px; overflow: hidden; display: block; background: #E5E7EB; }
        .rz-tegel img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .5s ease; }
        .rz-tegel::after { content: ""; position: absolute; inset: 0; background: rgba(11,15,12,0.35); opacity: 0; transition: opacity .25s ease; }
        .rz-tegel i { position: absolute; inset: 0; z-index: 1; display: grid; place-items: center; color: #FFFFFF; opacity: 0; transition: opacity .25s ease; }
        .rz-tegel:hover img { transform: scale(1.05); }
        .rz-tegel:hover::after, .rz-tegel:hover i { opacity: 1; }
        .rz-tegel:focus-visible { outline: 2px solid #1A1A1A; outline-offset: 2px; }


        @media (max-width: 960px) {
          .rz-ig-raster { grid-template-columns: minmax(0, 1fr); gap: 36px; }
        }
        @media (max-width: 520px) {
          .rz-p { font-size: clamp(15px, 4.2vw, 16.5px); }
          .rz-feed { gap: 6px; }
        }
      `}</style>

      {/* Hero */}
      <section className="do-hero rz-hero">
        <span className="rz-hero-bg" aria-hidden="true" />
        <div className="do-wrap">
          <div className="do-hero-tekst">
            <BackLink href="/" dark />
            <p className="do-kruimel"><Link href="/">Home</Link><ChevronRight size={13} color="#9BCB6C" />Realisaties</p>
            <p className="do-oog">Realisaties</p>
            <h1 className="do-h1 rz-h1">Onze realisaties <span>spreken voor zich.</span></h1>
            <p className="do-p">Echte daken, echte resultaten. Schuif over de foto&apos;s, blader door ons realisatieboek en zie het verschil.</p>
            <div className="do-hero-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken je richtprijs<ChevronRight size={17} /></Link>
              <a className="do-knop do-knop-d" href="https://wa.me/32468352869" target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />Vraag het via WhatsApp</a>
            </div>
            <HeroVertrouwen />
          </div>
        </div>
      </section>

      {/* Voor en na */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="do-kop">
            <div>
              <p className="do-oog">Voor en na</p>
              <h2 className="do-h2">Recente <span>projecten.</span></h2>
            </div>
            <p className="do-p" style={{ margin: 0 }}>Schuif over de foto om het verschil te zien.</p>
          </div>
          <div className="do-resultaten">
            {projecten.map((p) => (
              <div key={p.voor} className="dc-res">
                <BeforeAfterSlider beforeSrc={p.voor} afterSrc={p.na} borderRadius="0" aspectRatio="4/3" />
              </div>
            ))}
          </div>
          <p className="rz-meer">Nog meer realisaties zie je op Instagram. <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"><InstaIcoon />Bekijk ze op @mosx.be</a></p>
        </div>
      </section>

      {/* Realisatieboek */}
      <Realisatieboek />

      {/* Instagram */}
      <section className="rz-ig">
        <div className="rz-ig-raster">
          <div>
            <p className="rz-oog">Instagram</p>
            <h2 className="rz-h2">Meer realisaties <span>op Instagram.</span></h2>
            <div className="rz-profiel">
              <span className="rz-avatar"><span><img src="/images/logo.avif" alt="" /></span></span>
              <div><b>@mosx.be</b><small>Nieuwe werven, elke week</small></div>
            </div>
            <p className="rz-p" style={{ marginBottom: 28 }}>Voor en na, werven in beeld en tips voor een<br className="rz-br" /> verzorgd dak. Volg ons en zie elke week nieuwe&nbsp;daken.</p>
            <a className="rz-knop rz-knop-g" href={INSTAGRAM} target="_blank" rel="noopener noreferrer"><InstaIcoon />Volg ons op Instagram</a>
          </div>
          <div className="rz-feed">
            {feed.map((f, i) => (
              <a key={f.src} className="rz-tegel" href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label={`Realisatie ${i + 1}: bekijk meer op Instagram`}>
                <img src={f.src} alt="" loading="lazy" style={{ objectPosition: f.pos }} />
                <i><ArrowUpRight size={26} /></i>
              </a>
            ))}
          </div>
        </div>
      </section>

      <SiteReviews />

      {/* Afsluiter */}
      <section className="do-sectie do-wit dc-eind-sectie">
        <div className="do-wrap">
          <div className="dc-eind">
            <div className="dc-eind-tekst">
              <p className="do-oog">Jouw dak</p>
              <h2 className="rz-eind-titel">Wordt jouw dak <span>het volgende?</span></h2>
              <p className="dc-eind-p rz-eind-p">Bereken in 60 seconden je richtprijs. Gratis en vrijblijvend.</p>
              <ul className="dc-eind-lijst">
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Je ziet meteen je prijs, vrijblijvend</li>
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

      <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} bron="Realisaties pagina" />
    </PageLayout>
  );
}
