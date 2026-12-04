"use client";

import Link from "next/link";
import { useRef, useState, useEffect, useCallback } from "react";
import { Droplets, PaintRoller, Shield, ShieldCheck, CalendarCheck, ChevronRight, Star, Sun, type LucideIcon } from "lucide-react";
import { BtnPress } from "@/components/btn-press";
import { Tm } from "@/components/tm";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";

const services: Dienst[] = [
  {
    id: "dak-reinigen",
    title: "Dakreiniging",
    href: "/dakreiniging",
    img: "/images/dakreiniging-dienst-poster.jpg",
    video: "/videos/dakreiniging-dienst.mp4",
    videoEinde: 0, // geen knippunt: het volledige filmpje speelt in een lus
    videoPosition: "60% center",
    Icon: Droplets,
    desc: "Verwijder mos, algen en aanslag. Je dak krijgt zijn verzorgde uitstraling weer terug.",
    link: "Ontdek dakreiniging",
  },
  {
    id: "dak-coaten",
    title: "MOS‑MAX™ dakcoating",
    sticker: { groot: "10", klein: "garantie" },
    href: "/mos-max-dakcoating",
    img: "/images/dakcoating-kaart-poster.webp",
    video: "/videos/dakcoating-kaart.mp4",
    Icon: Shield,
    desc: "Maximale bescherming en kleur.|Je dak ziet er weer als nieuw uit.",
    link: "Ontdek MOS‑MAX",
  },
  {
    id: "hydrofuge",
    title: "MOS‑SELECT™ hydrofuge",
    sticker: { groot: "5", klein: "garantie" },
    href: "/mos-select-hydrofuge",
    img: "/images/hydrofuge-kaart.webp",
    imgPosition: "46% center",
    Icon: ShieldCheck,
    desc: "Onze kleurloze hydrofuge beschermt|je pannen tegen vocht, vorst en mos.",
    link: "Ontdek MOS‑SELECT",
  },
];

/** Zelfde kaarten voor de B2B-pagina, met de zakelijke diensten. */
export const ZAKELIJKE_DIENSTEN: Dienst[] = [
  {
    id: "coolroofing",
    title: "Coolroofing",
    href: "#offerte",
    img: "/images/coolroofing-kaart.webp",
    imgPosition: "38% 50%",
    Icon: Sun,
    desc: "Een reflecterende coating houdt|de hitte buiten en bespaart energie.",
    link: "Vraag een offerte aan",
  },
  {
    id: "dakbeheer",
    title: "Dakbeheer & management",
    href: "#offerte",
    img: "/images/dakbeheer-kaart.webp",
    imgPosition: "50% 50%",
    Icon: CalendarCheck,
    desc: "Vaste controles en planmatig|onderhoud, zonder verrassingen.",
    link: "Vraag een offerte aan",
  },
  {
    id: "zakelijk-reiniging",
    title: "Dakreiniging",
    href: "#offerte",
    img: "/images/Foto%20realisatie.jpg",
    imgPosition: "50% 45%",
    Icon: Droplets,
    desc: "Mos, algen en vuil grondig weg.|Je gebouw oogt weer verzorgd.",
    link: "Vraag een offerte aan",
  },
  {
    id: "industriele-coatings",
    title: "Industriële coatings",
    href: "#offerte",
    img: "/images/industrie-coating-kaart.webp",
    imgPosition: "62% 45%",
    Icon: PaintRoller,
    desc: "Een beschermende coating voor|metalen en platte bedrijfsdaken.",
    link: "Vraag een offerte aan",
  },
];

type Dienst = { id: string; title: string; href: string; img: string; Icon: LucideIcon; desc: string; link: string; video?: string; videoEinde?: number; videoPosition?: string; imgPosition?: string; sticker?: { groot: string; klein: string }; populair?: boolean; pakket?: string };

function ServiceCard({ s, isActive, onMount }: { s: Dienst; isActive: boolean; onMount: (id: string, el: HTMLDivElement | null) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const { Icon } = s;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !s.video) return;
    // Pas laden wanneer de kaart bijna in beeld is, zodat de pagina snel opent.
    const bron = s.video;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      video.muted = true;
      video.src = bron;
      video.play().catch(() => {});
    }, { rootMargin: "200px" });
    io.observe(video);
    const einde = s.videoEinde;
    const knip = () => { if (einde && video.currentTime >= einde) video.currentTime = 0; };
    video.addEventListener("timeupdate", knip);
    return () => { io.disconnect(); video.removeEventListener("timeupdate", knip); };
  }, [s.video, s.videoEinde]);

  const cardBoxShadow = isActive
    ? "0 4px 24px rgba(0,0,0,0.13), 0 1px 4px rgba(0,0,0,0.06), 0 0 0 2px #9BCB6C"
    : "0 4px 24px rgba(0,0,0,0.13), 0 1px 4px rgba(0,0,0,0.06)";

  return (
    <div ref={(el) => onMount(s.id, el)} data-card-id={s.id} className={s.populair ? "sv-populair" : undefined} style={{ position: "relative", transform: hovered ? "translateY(-4px)" : "translateY(0)", transition: "transform 300ms ease" }}>
    {s.populair && <span className="sv-gloed" aria-hidden="true" />}
    {s.populair && <span className="sv-badge"><Star size={13} strokeWidth={2.5} fill="currentColor" aria-hidden="true" />Meest gekozen</span>}
    <Link
      href={s.href}
      data-service={s.id}
      className={`group flex flex-col service-card${s.populair ? " sv-populair-kaart" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0B0F0C",
        borderRadius: "16px",
        overflow: "hidden",
        textDecoration: "none",
        boxShadow: s.populair ? undefined : cardBoxShadow,
        transition: "box-shadow 300ms ease",
        position: "relative", zIndex: 1,
        display: "flex", flexDirection: "column",
      }}
    >
      {/* Media area */}
      <div className="relative overflow-hidden service-card-media" style={{ height: "460px", borderRadius: "16px" }}>
        {!s.video && (
          <img loading="lazy" decoding="async"
            src={s.img}
            alt={s.id === "hydrofuge" ? "Een kleurloze hydrofuge wordt op een pannendak gespoten" : s.id === "coolroofing" ? "Plat bedrijfsdak, half behandeld met een witte coolroofing-coating" : s.id === "industriele-coatings" ? "Coating wordt gespoten op een metalen industriedak" : s.id === "dakbeheer" ? "Luchtfoto van een groot bedrijventerrein met platte daken" : s.title}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: s.imgPosition ?? "center", transition: "transform 400ms ease" }}
          />
        )}
        {s.video && (
          <video
            ref={videoRef}
            poster={s.img}
            muted
            loop
            playsInline
            preload="none"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: s.videoPosition ?? "center 65%", opacity: 1 }}
          />
        )}
        <div className="sv-verloop" style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: "75%",
          background: "linear-gradient(to top, rgba(8,12,9,0.92) 0%, rgba(8,12,9,0.7) 40%, transparent 100%)",
          zIndex: 1,
        }} />
        <div className="absolute bottom-0 left-0 right-0 z-10 service-card-tekst" style={{ padding: "24px" }}>
          <style>{`
            /* Titel zo veel mogelijk op één regel: lange namen worden iets kleiner */
            .sv-titel-p { font-size: clamp(17px, calc((100cqi - 48px) / 14), 22px) !important; text-wrap: balance; }
            @media (min-width: 1280px) { .sv-titel-p { font-size: clamp(17px, calc((100cqi - 48px) / 14), 19.5px) !important; } }
            .sv-titel { display: flex; flex-direction: column; gap: 4px; }
            .sv-dienst { font: 700 11.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: 0.16em; text-transform: uppercase; color: #9BCB6C; }
          `}</style>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              flexShrink: 0, width: "36px", height: "36px", background: "#9BCB6C", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Icon size={18} color="#FFFFFF" strokeWidth={2} />
            </div>
            <p className="font-bold text-xl leading-tight sv-titel-p"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif", color: hovered ? "#9BCB6C" : "#FFFFFF", transition: "color 200ms ease", letterSpacing: "-0.02em" }}>
              <span className="sv-titel">
                {s.pakket && <span className="sv-dienst">{s.title}</span>}
                <span><Tm t={s.pakket ?? s.title} /></span>
              </span>
            </p>
          </div>
          <p style={{
            margin: "12px 0 0", fontSize: "15px", lineHeight: 1.55, color: "rgba(255,255,255,0.82)",
            fontFamily: "var(--font-inter), system-ui, sans-serif", textWrap: "pretty",
          }}>
            {s.desc.includes("|") ? s.desc.split("|").map((r) => <span key={r} className="sv-regel">{r}</span>) : s.desc}
          </p>
          <span className="dk-link">
            <span>{s.pakket ? `Ontdek ${s.pakket}` : s.link}</span>
            <span className="dk-pijl" aria-hidden="true">
              <ChevronRight size={16} strokeWidth={2.75} style={{ transform: hovered ? "translateX(2px)" : "none", transition: "transform 200ms ease" }} />
            </span>
          </span>
        </div>
      </div>
    </Link>

    {/* Sticker over de rechterbovenhoek: cijfer + lint met de garantie */}
    {s.sticker && (
      <div aria-label={`${s.sticker.groot} jaar ${s.sticker.klein}`} style={{
        position: "absolute", top: "-18px", right: "-12px", zIndex: 20,
        width: "86px", height: "86px",
        transform: hovered ? "rotate(-3deg) scale(1.04)" : "rotate(-9deg)",
        transition: "transform 300ms ease", pointerEvents: "none",
        fontFamily: "var(--font-montserrat), system-ui, sans-serif", lineHeight: 1,
      }}>
        <div style={{
          position: "absolute", inset: 0, borderRadius: "50%",
          background: "radial-gradient(circle at 32% 26%, #B4DA8C 0%, #9BCB6C 58%, #86BC57 100%)",
          boxShadow: "0 8px 18px -6px rgba(0,0,0,0.55)",
        }} />
        <div style={{ position: "absolute", inset: "5px", borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.6)" }} />
        <div style={{ position: "absolute", top: "20px", left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "baseline", gap: "3px", color: "#0B0F0C" }}>
          <span style={{ fontSize: "30px", fontWeight: 800, letterSpacing: "-0.04em" }}>{s.sticker.groot}</span>
          <span style={{ fontSize: "9px", fontWeight: 800, letterSpacing: "0.1em" }}>JAAR</span>
        </div>
        <div style={{
          position: "absolute", left: "-15px", right: "-15px", bottom: "14px", height: "19px",
          background: "#0B0F0C", color: "#FFFFFF",
          clipPath: "polygon(0 0, 100% 0, 94% 50%, 100% 100%, 0 100%, 6% 50%)",
          display: "grid", placeItems: "center",
          fontSize: "7.5px", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap",
        }}>
          {s.sticker.klein}
        </div>
      </div>
    )}
    </div>
  );
}

export default function SiteServices({ zakelijk = false }: { zakelijk?: boolean } = {}) {
  const kaarten: Dienst[] = zakelijk ? ZAKELIJKE_DIENSTEN : services;
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [bezoekOpen, setBezoekOpen] = useState(false);
  const cardEls = useRef<Map<string, HTMLDivElement>>(new Map());

  const registerCard = useCallback((id: string, el: HTMLDivElement | null) => {
    if (el) cardEls.current.set(id, el);
    else cardEls.current.delete(id);
  }, []);

  useEffect(() => {
    if (window.innerWidth >= 1024) return;
    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const id = (entry.target as HTMLElement).dataset.cardId!;
          ratios.set(id, entry.intersectionRatio);
        });
        let bestId: string | null = null;
        let bestRatio = 0.75;
        ratios.forEach((ratio, id) => {
          if (ratio > bestRatio) { bestRatio = ratio; bestId = id; }
        });
        setActiveCardId(bestId);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 0.9, 1] }
    );

    cardEls.current.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="site-pad" id={zakelijk ? "b2b-diensten" : "diensten"} style={{ scrollMarginTop: 90,
      position: "relative",
      background: "#0B0F0C",
      overflow: "hidden",
    }}>
      {/* Moss texture - right side (zelfde stijl als de reviews) */}
      <img decoding="async"
        src="/images/mos-texture.jpg"
        alt=""
        aria-hidden="true"
        className="hidden lg:block"
        style={{
          position: "absolute",
          right: "0",
          top: "0",
          height: "100%",
          width: "auto",
          opacity: 0.35,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Moss texture - left side */}
      <img decoding="async"
        src="/images/mos-texture.jpg"
        alt=""
        className="diensten-mos-texture"
        style={{
          position: "absolute",
          left: "-40px",
          top: "0",
          width: "auto",
          pointerEvents: "none",
          zIndex: 2,
          transform: "scaleX(-1)",
        }}
      />
      {/* Moss texture - bottom right */}
      <img decoding="async"
        src="/images/mos-texture.jpg"
        alt=""
        className="diensten-mos-texture-bottom"
        style={{
          position: "absolute",
          left: "-40px",
          bottom: "0",
          width: "auto",
          pointerEvents: "none",
          zIndex: 2,
          transform: "scaleX(-1)",
        }}
      />

      {/* Fade right edge of moss into dark background */}
      <div className="diensten-mos-fade" style={{
        position: "absolute",
        left: 0,
        top: 0,
        height: "100%",
        width: "35%",
        background: "linear-gradient(to right, transparent 40%, #0B0F0C 90%)",
        pointerEvents: "none",
        zIndex: 3,
      }} />

      {/* Green radial glow */}
      <div style={{
        position: "absolute",
        width: "600px",
        height: "600px",
        background: "radial-gradient(circle, rgba(155,203,108,0.12) 0%, transparent 70%)",
        left: "-150px",
        top: "50%",
        transform: "translateY(-50%)",
        pointerEvents: "none",
        zIndex: 2,
      }} />

      {/* Gsm: titel en ondertitel met meer lucht, kaarten verder uit elkaar */}

      <style>{`
        .sv-populair { isolation: isolate; }
        .service-card-tekst { container-type: inline-size; }
        /* B2B: brede, liggende rechthoeken met strakke hoeken (2 x 2) */
        .sv-b2b .service-card { border-radius: 4px !important; }
        .sv-b2b .sv-verloop { height: 100% !important; background: linear-gradient(to top, rgba(8,12,9,0.95) 0%, rgba(8,12,9,0.85) 45%, rgba(8,12,9,0.35) 75%, rgba(8,12,9,0.1) 100%) !important; }
        @media (min-width: 1024px) { .sv-b2b .sv-verloop { background: linear-gradient(to right, rgba(8,12,9,0.92) 0%, rgba(8,12,9,0.75) 45%, rgba(8,12,9,0.1) 85%), linear-gradient(to top, rgba(8,12,9,0.6), transparent 60%) !important; } .sv-b2b .service-card-tekst { right: 12% !important; } }
        @media (min-width: 1280px) { .sv-b2b .service-card-tekst { right: 30% !important; } }
        .sv-b2b .service-card-media { height: 340px !important; border-radius: 4px !important; }
        @media (max-width: 1023px) { .sv-b2b { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 20px !important; } .sv-b2b .service-card-media { height: 300px !important; } }
        @media (max-width: 760px) { .sv-b2b { grid-template-columns: minmax(0, 1fr); } .sv-b2b .service-card-media { height: 270px !important; } }
        .sv-regel { display: block; white-space: nowrap; font-size: min(15px, 5.6cqi); }
        .sv-gloed { position: absolute; inset: -40px; z-index: 0; border-radius: 40px; pointer-events: none;
          background: radial-gradient(closest-side, rgba(155,203,108,0.5) 0%, rgba(155,203,108,0.2) 55%, rgba(155,203,108,0) 100%); filter: blur(20px); animation: sv-gloed 3.2s ease-in-out infinite; }
        @keyframes sv-gloed { 0%, 100% { opacity: 0.75; } 50% { opacity: 1; } }
        .sv-populair-kaart { box-shadow: 0 0 0 2px #9BCB6C, 0 0 46px 6px rgba(155,203,108,0.5), 0 24px 50px -24px rgba(0,0,0,0.8) !important; }
        .sv-badge { position: absolute; top: -15px; left: 50%; transform: translateX(-50%); z-index: 21; display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 14px; border-radius: 999px; white-space: nowrap;
          background: #9BCB6C; color: #0B0F0C; font: 800 12px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .08em; text-transform: uppercase; box-shadow: 0 8px 20px -8px rgba(122,181,78,0.9); pointer-events: none; }
        @media (prefers-reduced-motion: reduce) { .sv-gloed { animation: none; } }
        @media (max-width: 1023px) { .sv-populair { margin-top: 14px; } }
      `}</style>

      <style>{`@media (max-width: 1023px) { .services-grid { row-gap: 40px !important; } .diensten-kop { margin-bottom: 48px !important; } .diensten-kop h2 { line-height: 1.22 !important; } .diensten-kop p { margin-top: 18px !important; line-height: 1.65 !important; } .diensten-kop .dk-regel { display: block; } } @media (max-width: 400px) { .diensten-kop p { font-size: clamp(14.5px, 4.35vw, 16px) !important; } }
        .dk-link { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.12);
          color: #9BCB6C; font: 700 14px var(--font-montserrat), system-ui, sans-serif; white-space: nowrap; transition: color 200ms ease; }
        .dk-pijl { flex-shrink: 0; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; background: #9BCB6C; color: #0B0F0C;
          box-shadow: 0 6px 16px -8px rgba(122,181,78,0.9); transition: background-color 200ms ease, box-shadow 200ms ease; }
        .service-card:hover .dk-pijl { background: #7AB54E; box-shadow: 0 8px 20px -8px rgba(122,181,78,1); }
        .service-card:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 4px; }
        .service-card:active .dk-pijl { transform: scale(0.94); }
        @media (max-width: 520px) {
          .services-grid { margin-left: -20px !important; margin-right: -20px !important; }
          .services-grid .service-card-tekst { padding: 18px 16px !important; }
          .services-grid .service-card-tekst > p:not(.sv-titel-p) { font-size: 14.5px !important; }
          .services-grid .service-card-tekst > p .sv-regel { font-size: min(14.5px, 5.6cqi); }
        }`}</style>

      <div className="site-wrap" style={{ position: "relative", zIndex: 4 }}>

        {/* Header */}
        <div className="mb-14 diensten-kop" style={{ textAlign: "center" }}>
          <h2 className="font-bold leading-tight"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", lineHeight: 1.18, letterSpacing: "-0.028em", color: "#FFFFFF" }}>
            {zakelijk ? <>Eén partner <span style={{ color: "#9BCB6C" }}>voor al je daken.</span></> : <>Voor elk dak de <span style={{ color: "#9BCB6C" }}>juiste aanpak.</span></>}
          </h2>
          <p style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "16px", color: "rgba(255,255,255,0.7)", marginTop: "16px", lineHeight: 1.6 }}>
            {zakelijk
              ? <><span className="dk-regel">Voor één pand of een hele portefeuille.</span>{" "}<span className="dk-regel">We plannen alles in overleg.</span></>
              : <><span className="dk-regel">Niet zeker wat je dak nodig heeft?</span>{" "}<span className="dk-regel">We helpen je kiezen.</span></>}
          </p>
        </div>

        {/* 3-col grid */}
        <div className={zakelijk ? "grid lg:grid-cols-2 gap-6 mb-10 services-grid sv-b2b" : "grid lg:grid-cols-3 gap-6 mb-10 services-grid"}>
          {kaarten.map((s) => (
            <ServiceCard key={s.id} s={s} isActive={activeCardId === s.id} onMount={registerCard} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center" style={{ gap: "12px", flexWrap: "wrap" }}>
          <BtnPress
            href={zakelijk ? "#offerte" : "/#calculator"}
            className="inline-flex items-center"
            style={{ border: "none", color: "#FFFFFF", background: "#9BCB6C", borderRadius: "10px", padding: "14px 28px", fontFamily: "var(--font-montserrat), system-ui, sans-serif", fontWeight: 700, fontSize: "0.9375rem", textDecoration: "none", transition: "background-color 0.2s ease", gap: "10px", width: "min(100%, 330px)", justifyContent: "center", whiteSpace: "nowrap", paddingLeft: "16px", paddingRight: "16px" }}
            onMouseEnter={e => (e.currentTarget.style.background = "#7AB54E")}
            onMouseLeave={e => (e.currentTarget.style.background = "#9BCB6C")}
          >
            {zakelijk ? "Vraag een offerte aan" : "Bereken mijn richtprijs"}
            <ChevronRight size={16} strokeWidth={2.5} />
          </BtnPress>
          <button
            type="button"
            onClick={() => setBezoekOpen(true)}
            className="inline-flex items-center"
            style={{ cursor: "pointer", border: "1px solid rgba(155,203,108,0.5)", color: "#FFFFFF", background: "transparent", borderRadius: "10px", padding: "14px 28px", fontFamily: "var(--font-montserrat), system-ui, sans-serif", fontWeight: 700, fontSize: "0.9375rem", textDecoration: "none", transition: "border-color 0.2s ease, color 0.2s ease", gap: "8px", width: "min(100%, 330px)", justifyContent: "center", whiteSpace: "nowrap", paddingLeft: "16px", paddingRight: "16px" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#9BCB6C"; e.currentTarget.style.color = "#9BCB6C"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(155,203,108,0.5)"; e.currentTarget.style.color = "#FFFFFF"; }}
          >
            <CalendarCheck size={16} strokeWidth={2} />
            {zakelijk ? "Plan een gratis dakinspectie" : "Plan een gratis plaatsbezoek"}
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>
      <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} bron={zakelijk ? "Zakelijk diensten" : "Homepage diensten"} />

    </section>
  );
}
