"use client";

import Link from "next/link";
import { useRef, useState, useEffect, useCallback } from "react";
import { Droplets, Shield, ShieldCheck, CalendarCheck, ChevronRight, Star } from "lucide-react";
import type React from "react";
import { BtnPress } from "@/components/btn-press";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";

/** Druppel in een schild: het icoon van de Kristal-behandeling (anders dan het schild van Diamant). */
function DruppelSchild({ size = 18, color = "#FFFFFF", strokeWidth = 2 }: { size?: number; color?: string; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="M12 8.5c-1.4 1.9-2.4 3.3-2.4 4.6a2.4 2.4 0 0 0 4.8 0c0-1.3-1-2.7-2.4-4.6z" />
    </svg>
  );
}

type Icoon = (p: { size?: number; color?: string; strokeWidth?: number }) => React.ReactNode;

type Dienst = {
  id: string;
  title: string;
  label?: string;
  subtitel?: string;
  populair?: boolean;
  sticker: { groot: string; klein: string };
  href: string;
  img: string;
  alt: string;
  video?: string;
  videoEinde?: number;
  videoPosition?: string;
  Icon: Icoon;
  desc: string;
  garantie: string;
  link: string;
};

const services: Dienst[] = [
  {
    id: "dak-reinigen",
    title: "Dakreiniging",
    subtitel: "Snel weer een proper dak",
    sticker: { groot: "1", klein: "mosvrij" },
    href: "/dakreiniging",
    img: "/images/dakreiniging-dienst-poster.jpg",
    alt: "Dakreiniging door MOS-X",
    video: "/videos/dakreiniging-dienst.mp4",
    videoEinde: 0, // geen knippunt: het volledige filmpje speelt in een lus
    videoPosition: "60% center",
    Icon: Droplets,
    desc: "Verwijdert mos, algen en aanslag. Inclusief anti‑mosbehandeling.",
    garantie: "1 jaar mosvrij · 2 jaar met MOS‑X Shield",
    link: "Ontdek dakreiniging",
  },
  {
    id: "dak-coaten",
    populair: true,
    title: "Diamant-behandeling™",
    label: "Dakcoating · voor verweerde daken",
    sticker: { groot: "10", klein: "garantie" },
    href: "/diamant-behandeling",
    img: "/images/IMG_4468 (2).JPEG",
    alt: "Dakcoating wordt op het dak gespoten",
    video: "/videos/dakcoating-kaart.mp4",
    Icon: Shield,
    desc: "Nieuwe beschermlaag en kleur. Je dak ziet er weer als nieuw uit.",
    garantie: "10 jaar garantie · 15 jaar met MOS‑X Shield",
    link: "Ontdek de Diamant‑behandeling",
  },
  {
    id: "hydrofuge",
    title: "Kristal-behandeling™",
    label: "Hydrofuge · voor gezonde daken",
    sticker: { groot: "5", klein: "garantie" },
    href: "/kristal-behandeling",
    img: "/images/mos-plus-kaart.webp",
    alt: "Regendruppels parelen af op dakpannen behandeld met een hydrofuge",
    Icon: DruppelSchild,
    desc: "Onzichtbare bescherming. Regen parelt af, je dak houdt zijn natuurlijke uitzicht.",
    garantie: "5 jaar garantie · 8 jaar met MOS‑X Shield",
    link: "Ontdek de Kristal‑behandeling",
  },
];

/** Naam met een niet-afbreekbaar koppelteken, zodat "Diamant-behandeling" nooit op het streepje breekt. */
const heel = (t: string) => t.replace(/-/g, "‑");

/** Breekt een regel alleen na het puntje: "10 jaar garantie ·" / "15 jaar met MOS-X Shield". */
const knip = (t: string) => {
  const [a, b] = t.split(" · ");
  return b ? <><span style={{ whiteSpace: "nowrap" }}>{a} ·</span>{" "}<span style={{ whiteSpace: "nowrap" }}>{b}</span></> : t;
};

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
    <div ref={(el) => onMount(s.id, el)} data-card-id={s.id} className={`sv-kaart-wrap${s.populair ? " sv-populair" : ""}`} style={{ position: "relative", transform: hovered ? "translateY(-4px)" : "translateY(0)", transition: "transform 300ms ease" }}>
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
      <div className="relative overflow-hidden service-card-media" style={{ height: "520px", borderRadius: "16px" }}>
        {!s.video && (
          <img loading="lazy" decoding="async"
            src={s.img}
            alt={s.alt}
            className="absolute inset-0 w-full h-full object-cover"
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
            aria-label={s.alt}
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: s.videoPosition ?? "center 65%", opacity: 1 }}
          />
        )}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: "82%",
          background: "linear-gradient(to top, rgba(8,12,9,0.95) 0%, rgba(8,12,9,0.78) 45%, transparent 100%)",
          zIndex: 1,
        }} />
        <div className="absolute bottom-0 left-0 right-0 z-10 service-card-tekst" style={{ padding: "24px" }}>
          {s.label && <p className="sv-label">{knip(s.label)}</p>}
          <div className="sv-kop" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div className="sv-icoon" style={{
              flexShrink: 0, width: "36px", height: "36px", background: "#9BCB6C", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Icon size={18} color="#FFFFFF" strokeWidth={2} />
            </div>
            <div>
              <p className="sv-titel-p" style={{ color: hovered ? "#9BCB6C" : "#FFFFFF" }}>{heel(s.title)}</p>
              {s.subtitel && <p className="sv-sub">{s.subtitel}</p>}
            </div>
          </div>
          <p className="sv-desc">{s.desc}</p>
          <p className="sv-garantie">
            <ShieldCheck size={15} strokeWidth={2.25} color="#9BCB6C" aria-hidden="true" style={{ flexShrink: 0 }} />
            <span>{knip(s.garantie)}</span>
          </p>
          <span className="dk-link">
            {s.link}
            <ChevronRight size={15} strokeWidth={2.5} style={{ transform: hovered ? "translateX(3px)" : "none", transition: "transform 200ms ease" }} />
          </span>
        </div>
      </div>
    </Link>

    {/* Sticker over de rechterbovenhoek: cijfer + lint met de garantie */}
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
    </div>
  );
}

export default function SiteServices() {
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
    <section className="site-pad" id="diensten" style={{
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
        .sv-gloed { position: absolute; inset: -40px; z-index: 0; border-radius: 40px; pointer-events: none;
          background: radial-gradient(closest-side, rgba(155,203,108,0.5) 0%, rgba(155,203,108,0.2) 55%, rgba(155,203,108,0) 100%); filter: blur(20px); animation: sv-gloed 3.2s ease-in-out infinite; }
        @keyframes sv-gloed { 0%, 100% { opacity: 0.75; } 50% { opacity: 1; } }
        .sv-populair-kaart { box-shadow: 0 0 0 2px #9BCB6C, 0 0 46px 6px rgba(155,203,108,0.5), 0 24px 50px -24px rgba(0,0,0,0.8) !important; }
        .sv-badge { position: absolute; top: -15px; left: 50%; transform: translateX(-50%); z-index: 21; display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 14px; border-radius: 999px; white-space: nowrap;
          background: #9BCB6C; color: #0B0F0C; font: 800 12px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .08em; text-transform: uppercase; box-shadow: 0 8px 20px -8px rgba(122,181,78,0.9); pointer-events: none; }
        @media (prefers-reduced-motion: reduce) { .sv-gloed { animation: none; } }
        @media (max-width: 1023px) { .sv-populair { margin-top: 14px; order: -1; } }
        .sv-label { margin: 0 0 12px; font: 700 11px/1.3 var(--font-montserrat), system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #9BCB6C; }
        .service-card-tekst { container-type: inline-size; }
        .sv-titel-p { white-space: nowrap; margin: 0; font: 700 clamp(13px, calc(8.1cqi - 4px), 22px)/1.2 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; transition: color 200ms ease; }
        .sv-sub { margin: 3px 0 0; font: 600 13.5px/1.35 var(--font-montserrat), system-ui, sans-serif; color: #9BCB6C; }
        .sv-desc { margin: 12px 0 0; font: 400 15px/1.55 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.82); text-wrap: pretty; }
        .sv-garantie { display: flex; align-items: center; gap: 8px; margin: 14px 0 0; padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.12); font: 600 13.5px/1.4 var(--font-inter), system-ui, sans-serif; color: #FFFFFF; }
        .dk-link { white-space: nowrap; margin-top: 14px; color: #9BCB6C; font: 700 clamp(12.5px, 5.1cqi, 14px) var(--font-montserrat), system-ui, sans-serif; display: inline-flex; align-items: center; gap: 6px; }
        .service-card:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 4px; }
        .service-card:active { transform: scale(0.995); }

        .sv-shield { display: flex; align-items: center; gap: 24px; margin: 0 0 56px; padding: 26px 30px; border-radius: 16px;
          background: radial-gradient(120% 160% at 0% 0%, rgba(155,203,108,0.16) 0%, rgba(155,203,108,0) 60%), #15281B;
          border: 1px solid rgba(155,203,108,0.28); box-shadow: 0 24px 50px -28px rgba(0,0,0,0.8); }
        .sv-shield-icoon { flex-shrink: 0; width: 52px; height: 52px; border-radius: 14px; display: grid; place-items: center; background: rgba(155,203,108,0.14); border: 1px solid rgba(155,203,108,0.35); }
        .sv-shield-tekst { flex: 1; min-width: 0; }
        .sv-shield h3 { margin: 0; font: 800 19px/1.2 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; color: #FFFFFF; }
        .sv-shield p { margin: 6px 0 0; font: 400 15px/1.55 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.78); text-wrap: pretty; max-width: 720px; }
        .sv-shield-knop { flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; padding: 12px 20px; border-radius: 10px; border: 1px solid rgba(155,203,108,0.55); color: #FFFFFF; text-decoration: none; white-space: nowrap;
          font: 700 14.5px var(--font-montserrat), system-ui, sans-serif; transition: border-color 200ms ease, color 200ms ease, background-color 200ms ease, box-shadow 200ms ease; }
        .sv-shield-knop:hover { border-color: #9BCB6C; color: #9BCB6C; box-shadow: 0 8px 20px -10px rgba(122,181,78,0.6); }
        .sv-shield-knop:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }
        .sv-shield-knop:active { background: rgba(155,203,108,0.1); }
        .sv-twijfel { margin: 0 auto 22px; max-width: 560px; text-align: center; font: 400 16px/1.6 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.78); text-wrap: balance; }
        .sv-twijfel strong { color: #FFFFFF; font-weight: 600; }
        @media (max-width: 1023px) { .services-grid .service-card-media { height: 500px !important; } }
        @container (max-width: 240px) {
          .sv-icoon { width: 30px !important; height: 30px !important; }
          .sv-kop { gap: 9px !important; }
          .dk-link { white-space: normal; display: inline-block; }
          .dk-link svg { display: inline; vertical-align: -3px; margin-left: 4px; }
        }
        @media (max-width: 520px) {
          .sv-label { letter-spacing: .12em; }
          .sv-garantie { align-items: flex-start; }
          .sv-garantie svg { margin-top: 2px; }
        }
        @media (max-width: 760px) {
          .sv-shield { flex-direction: column; align-items: flex-start; gap: 16px; padding: 24px 22px; margin-bottom: 44px; }
          .sv-shield-knop { align-self: stretch; justify-content: center; }
        }
      `}</style>

      <style>{`@media (max-width: 1023px) { .services-grid { row-gap: 40px !important; } .diensten-kop { margin-bottom: 48px !important; } .diensten-kop h2 { line-height: 1.22 !important; } .diensten-kop p { margin-top: 18px !important; line-height: 1.65 !important; } .diensten-kop .dk-regel { display: block; } } @media (max-width: 400px) { .diensten-kop p { font-size: clamp(14.5px, 4.35vw, 16px) !important; } }`}</style>

      <div className="site-wrap" style={{ position: "relative", zIndex: 4 }}>

        {/* Header */}
        <div className="mb-14 diensten-kop" style={{ textAlign: "center" }}>
          <h2 className="font-bold leading-tight"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", lineHeight: 1.18, letterSpacing: "-0.028em", color: "#FFFFFF" }}>
            Voor elk dak de <span style={{ color: "#9BCB6C" }}>juiste aanpak.</span>
          </h2>
          <p style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "16px", color: "rgba(255,255,255,0.7)", marginTop: "16px", lineHeight: 1.6 }}>
            <span className="dk-regel">Niet zeker wat je dak nodig heeft?</span>{" "}<span className="dk-regel">We helpen je kiezen.</span>
          </p>
        </div>

        {/* 3-col grid */}
        <div className="grid lg:grid-cols-3 gap-6 services-grid" style={{ marginBottom: "48px" }}>
          {services.map((s) => (
            <ServiceCard key={s.id} s={s} isActive={activeCardId === s.id} onMount={registerCard} />
          ))}
        </div>

        {/* MOS-X Shield: langere garantie met jaarlijkse opvolging */}
        <div className="sv-shield">
          <div className="sv-shield-icoon"><ShieldCheck size={26} strokeWidth={2} color="#9BCB6C" aria-hidden="true" /></div>
          <div className="sv-shield-tekst">
            <h3>MOS&#8209;X Shield</h3>
            <p>Jaarlijkse controle met fotorapport, mosbehandeling waar nodig, stormcheck en vrijstelling tot&nbsp;€250. Je garantie loopt&nbsp;langer.</p>
          </div>
          <Link href="/diensten/onderhoudsplan" className="sv-shield-knop">Ontdek Shield<ChevronRight size={16} strokeWidth={2.5} aria-hidden="true" /></Link>
        </div>

        <p className="sv-twijfel">Twijfel je? Bij de <strong>gratis dakcheck (t.w.v.&nbsp;€150)</strong> zeggen we je eerlijk welke behandeling je dak&nbsp;nodig&nbsp;heeft.</p>

        {/* Bottom CTA */}
        <div className="flex justify-center" style={{ gap: "12px", flexWrap: "wrap" }}>
          <BtnPress
            href="https://wa.me/32468352869"
            target="_blank"
            className="inline-flex items-center"
            style={{ border: "none", color: "#FFFFFF", background: "#9BCB6C", borderRadius: "10px", padding: "14px 28px", fontFamily: "var(--font-montserrat), system-ui, sans-serif", fontWeight: 700, fontSize: "0.9375rem", textDecoration: "none", transition: "background-color 0.2s ease", gap: "10px", width: "min(100%, 330px)", justifyContent: "center", whiteSpace: "nowrap", paddingLeft: "16px", paddingRight: "16px" }}
            onMouseEnter={e => (e.currentTarget.style.background = "#7AB54E")}
            onMouseLeave={e => (e.currentTarget.style.background = "#9BCB6C")}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp Yannick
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
            Plan een gratis dakcheck
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>
      <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} bron="Homepage diensten (gratis dakcheck)" titel="Plan een gratis dakcheck" />

    </section>
  );
}
