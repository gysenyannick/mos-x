"use client";

import { Tm } from "@/components/tm";
import { ChevronRight } from "lucide-react";
import { BtnPress } from "@/components/btn-press";

const usps = [
  "We komen onze afspraken na.",
  "We behandelen je dak met de grootste zorg.",
  "We communiceren helder en snel.",
  "We blijven ook na de werken bereikbaar.",
];

export default function SiteAboutYannick() {

  return (
    <section className="ay-sectie" style={{
      padding: "80px 0", overflow: "hidden", position: "relative",
      background: "radial-gradient(700px 420px at 12% 20%, rgba(155,203,108,0.10), transparent 65%), radial-gradient(640px 400px at 92% 85%, rgba(155,203,108,0.08), transparent 65%), #F7F8F6",
      borderTop: "1px solid #EEF0EA", borderBottom: "1px solid #EEF0EA",
    }}>
      <div className="about-yannick-wrap" style={{ maxWidth: "1300px", margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>

        <div className="flex flex-col lg:flex-row" style={{ gap: "32px", alignItems: "stretch" }}>

          {/* ── LINKS: foto ── */}
          <div className="about-yannick-photo-wrap" style={{ flex: "0 0 45%", position: "relative" }}>
            <style>{`
              .ay-body { margin-bottom: 40px; max-width: 630px; }
              @media (max-width: 767px) { .ay-sectie { padding-bottom: 56px !important; } }
              .ay-body p { margin: 0; font: 400 16px/1.7 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
              .ay-body p + p { margin-top: 14px; }
              .ay-body b { font-weight: 600; color: #1A1A1A; }
              .ay-naam { position: absolute; z-index: 3; left: 22px; bottom: 24px; display: flex; align-items: flex-end; gap: 8px; pointer-events: none; }
              .ay-naam-n { margin: 0; color: #FFFFFF; font: 800 18px/1.15 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; text-shadow: 0 2px 10px rgba(0,0,0,0.45); }
              .ay-naam-r { margin: 3px 0 0; color: rgba(255,255,255,0.88); font: 500 13px/1.3 var(--font-inter), system-ui, sans-serif; white-space: nowrap; text-shadow: 0 2px 10px rgba(0,0,0,0.45); }
              .ay-pijl { flex: none; width: 54px; height: 50px; margin-bottom: 18px; color: #9BCB6C; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.4)); }
              .ay-schaduw { position: absolute; inset: auto 0 0 0; height: 45%; z-index: 2; pointer-events: none; border-radius: 0 0 16px 16px;
                background: linear-gradient(to top, rgba(11,15,12,0.72), rgba(11,15,12,0) 100%); }
              @media (max-width: 1023px) { .ay-naam { left: 16px; bottom: 18px; } .ay-naam-n { font-size: 16.5px; } }
              @media (min-width: 1024px) {
                .about-yannick-photo-wrap { flex: 0 0 38% !important; margin-right: 56px; align-self: center; }
                .about-yannick-photo-inner { min-height: 420px !important; }
              }
              @media (max-width: 1023px) {  .about-yannick-photo-inner { min-height: 340px !important; } }
            `}</style>
            {/* Naamlabel */}
            <span className="ay-schaduw" aria-hidden="true" />
            <div className="ay-naam">
              <div>
                <p className="ay-naam-n">Yannick</p>
                <p className="ay-naam-r">Oprichter &amp; zaakvoerder</p>
              </div>
              <svg className="ay-pijl" viewBox="0 0 54 50" fill="none" aria-hidden="true">
                <path d="M4 44C22 42 38 32 44 10" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M36.5 15.5L44 7.5L50 16.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="about-yannick-photo-inner" style={{
              position: "relative",
              zIndex: 1,
              height: "100%",
              minHeight: "460px",
              boxShadow: "0 30px 60px -30px rgba(30,51,36,0.45)",
              borderRadius: "16px",
            }}>
              <img loading="lazy" decoding="async"
                src="/images/yannick-op-dak-srgb.JPEG"
                alt="Yannick van MOS-X aan het werk op een dak"
                className="about-yannick-photo"
                style={{
                  position: "absolute",
                  top: 0, left: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 70%",
                  borderRadius: "16px",
                }}
              />

            </div>
          </div>

          {/* ── RECHTS: tekst ── */}
          <div style={{ flex: "1 1 0" }}>

            {/* Headline */}
            <p style={{
              fontFamily: "var(--font-montserrat), system-ui, sans-serif",
              fontWeight: 600, fontSize: "12px", color: "#9BCB6C",
              letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "12px",
            }}>
              WAAROM MOS-X
            </p>
            <h2 style={{
              fontFamily: "var(--font-montserrat), system-ui, sans-serif",
              fontWeight: 800, fontSize: "clamp(1.5rem, 2.6vw, 2rem)", lineHeight: 1.15,
              color: "#1A1A1A", marginBottom: "16px", letterSpacing: "-0.028em",
            }}>
              Kiezen voor MOS-X<br />is kiezen voor <span style={{ color: "#9BCB6C" }}>gemoedsrust.</span>
            </h2>

            {/* Green accent line */}
            <div style={{ width: "48px", height: "3px", background: "#9BCB6C", borderRadius: "2px", marginBottom: "20px" }} />

            {/* Body */}
            <div className="ay-body">
              <p>Een dak reinigen vraagt vakmanschap. Een zorgeloze ervaring vraagt meer. Daarom staan bij <span style={{ whiteSpace: "nowrap" }}>MOS-X</span> <b>kwaliteit, duidelijke afspraken en persoonlijke service</b> centraal. Zo weet je precies waar je aan toe&nbsp;bent.</p>
              <p>Bij <span style={{ whiteSpace: "nowrap" }}>MOS-X</span> doen we één ding, en dat doen we goed: daken onderhouden. Vanuit onze ervaring ontwikkelden we drie eigen behandelingen: <b><span style={{ whiteSpace: "nowrap" }}>MOS‑MAX<Tm t="™" /></span>, <span style={{ whiteSpace: "nowrap" }}>MOS‑SELECT<Tm t="™" /></span> en <span style={{ whiteSpace: "nowrap" }}>MOS‑CARE<Tm t="™" /></span></b>. Elk afgestemd op wat jouw dak écht nodig&nbsp;heeft.</p>
            </div>

            {/* USPs */}
            <p style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif", fontWeight: 700, fontSize: "clamp(14px, 3.9vw, 15px)", color: "#1A1A1A", marginBottom: "12px" }}>
              Vier beloftes die we aan elke klant maken.
            </p>
            <div className="sm:w-fit" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "8px" }}>
              {usps.map((title) => (
                <div key={title} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <span style={{ flexShrink: 0, display: "inline-flex", alignItems: "center", height: "27px" }}>
                    <span style={{
                      width: "20px", height: "20px",
                      background: "#9BCB6C",
                      borderRadius: "50%",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      fontSize: "13px", color: "#FFFFFF", fontWeight: 700,
                    }}>✓</span>
                  </span>
                  <p style={{
                    fontFamily: "var(--font-inter), system-ui, sans-serif",
                    fontWeight: 400, fontSize: "clamp(13px, 3.65vw, 14px)", lineHeight: 1.7, color: "#666666",
                    margin: 0,
                  }}>{title}</p>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="about-btns" style={{ display: "flex", gap: "12px", marginTop: "36px", flexWrap: "wrap" }}>
              <BtnPress
                href="/over-ons"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  border: "2px solid #9BCB6C", color: "#9BCB6C",
                  background: "transparent", borderRadius: "8px",
                  padding: "12px 24px", fontSize: "15px", fontWeight: 700,
                  fontFamily: "var(--font-montserrat), system-ui, sans-serif",
                  textDecoration: "none", transition: "background 200ms ease, color 200ms ease",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "#9BCB6C"; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#9BCB6C"; }}
              >
                Meer over ons
              </BtnPress>
              <BtnPress
                href="/#calculator"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  background: "#9BCB6C", color: "#FFFFFF",
                  border: "none", borderRadius: "8px",
                  padding: "12px 24px", fontSize: "15px", fontWeight: 700,
                  fontFamily: "var(--font-montserrat), system-ui, sans-serif",
                  textDecoration: "none", transition: "background 200ms ease",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "#7AB54E")}
                onMouseLeave={e => (e.currentTarget.style.background = "#9BCB6C")}
              >
                Bereken mijn richtprijs
                <ChevronRight size={14} strokeWidth={2.5} />
              </BtnPress>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
