"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check, MapPin, Minus, Phone, Plus, RotateCcw } from "lucide-react";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";

/** Kaartdata: alle Belgische gemeentes, provinciegrenzen en postcodes (zie public/data). */
type Kaart = {
  w: number;
  h: number;
  g: { n: string; p: string; d: string; c: [number, number] }[];
  grens: string;
  labels: Record<string, [number, number]>;
  pc: Record<string, number>;
};

type View = { x: number; y: number; w: number; h: number };

const WERKGEBIED = new Set(["antwerpen", "limburg", "vlaams-brabant"]);

const PROV_NAAM: Record<string, string> = {
  "antwerpen": "Antwerpen",
  "limburg": "Limburg",
  "vlaams-brabant": "Vlaams-Brabant",
  "oost-vlaanderen": "Oost-Vlaanderen",
  "west-vlaanderen": "West-Vlaanderen",
  "brussel": "Brussel",
  "waals-brabant": "Waals-Brabant",
  "henegouwen": "Henegouwen",
  "namen": "Namen",
  "luik": "Luik",
  "luxemburg": "Luxemburg",
};

/** Labelposities die beter staan dan het zwaartepunt van de provincie. */
const LABEL_POS: Record<string, [number, number]> = {
  "vlaams-brabant": [600, 262],
  "waals-brabant": [528, 336],
  "west-vlaanderen": [112, 222],
  "oost-vlaanderen": [330, 206],
};

const MIN_W = 110;

type Antwoord =
  | { soort: "ja"; gemeente: string; provincie: string }
  | { soort: "nee"; gemeente: string; provincie: string }
  | { soort: "onbekend" };

/** "Komen we tot bij jou?": postcodecheck met een zoombare kaart van alle Belgische gemeentes. */
/** Optioneel: start ingezoomd op één gemeente (index in de kaartdata) of op een provincie. */
export default function WerkgebiedCheck({ focusGemeente, focusProvincie, titel, tekst, telling }: { focusGemeente?: number; focusProvincie?: string; titel?: React.ReactNode; tekst?: React.ReactNode; telling?: { naam: string; aantal: number }[] } = {}) {
  const [kaart, setKaart] = useState<Kaart | null>(null);
  const [postcode, setPostcode] = useState("");
  const [bezoekOpen, setBezoekOpen] = useState(false);
  const [antwoord, setAntwoord] = useState<Antwoord | null>(null);
  const [gevonden, setGevonden] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [view, setView] = useState<View | null>(null);
  /** Startuitsnede: ons werkgebied, niet heel België. */
  const [start, setStart] = useState<View | null>(null);
  const asp = start ? start.h / start.w : 0.66;
  const [sleept, setSleept] = useState(false);
  const [pxBreed, setPxBreed] = useState(590);
  const svgRef = useRef<SVGSVGElement>(null);
  const anim = useRef<number | null>(null);
  const sleep = useRef<{ px: number; py: number; v: View; moved: boolean } | null>(null);

  useEffect(() => {
    let weg = false;
    fetch("/data/belgie-gemeentes.json")
      .then((r) => r.json())
      .then((d: Kaart) => {
        if (weg) return;
        setKaart(d);
        const wg = d.g.filter((g) => WERKGEBIED.has(g.p)).map((g) => g.c);
        const wx0 = Math.min(...wg.map((c) => c[0])) - 40, wx1 = Math.max(...wg.map((c) => c[0])) + 64;
        const wy0 = Math.max(0, Math.min(...wg.map((c) => c[1])) - 32), wy1 = Math.max(...wg.map((c) => c[1])) + 36;
        const st: View = { x: Math.max(0, wx0), y: wy0, w: wx1 - wx0, h: wy1 - wy0 };
        const ratio = st.h / st.w;
        setStart(st);
        let v: View = st;
        const punten = focusGemeente !== undefined && d.g[focusGemeente]
          ? [d.g[focusGemeente].c]
          : focusProvincie ? d.g.filter((g) => g.p === focusProvincie).map((g) => g.c) : [];
        if (punten.length) {
          const xs = punten.map((c) => c[0]); const ys = punten.map((c) => c[1]);
          const cx = (Math.min(...xs) + Math.max(...xs)) / 2; const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
          const w = Math.min(st.w, Math.max(focusGemeente !== undefined ? 340 : 380, (Math.max(...xs) - Math.min(...xs)) * 1.4));
          const h = w * ratio;
          v = { x: Math.min(d.w - w, Math.max(0, cx - w / 2)), y: Math.min(d.h - h, Math.max(0, cy - h / 2)), w, h };
        }
        setView(v);
        if (focusGemeente !== undefined) setGevonden(focusGemeente);
      })
      .catch(() => {});
    return () => { weg = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Werkelijke breedte van de kaart op het scherm: tekst krijgt overal dezelfde grootte in pixels.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const ro = new ResizeObserver(([e]) => { if (e.contentRect.width) setPxBreed(e.contentRect.width); });
    ro.observe(svg);
    return () => ro.disconnect();
  }, [kaart]);

  const begrens = useCallback((v: View): View => {
    if (!kaart) return v;
    const w = Math.min(kaart.w, Math.max(MIN_W, v.w));
    const h = Math.min(kaart.h, w * asp);
    const x = Math.min(kaart.w - w, Math.max(0, v.x));
    const y = Math.min(kaart.h - h, Math.max(0, v.y));
    return { x, y, w, h };
  }, [kaart, asp]);

  /** Vloeiend naar een nieuwe uitsnede bewegen. */
  const gaNaar = useCallback((doel: View) => {
    if (!view) return;
    const eind = begrens(doel);
    const start = view;
    const t0 = performance.now();
    const duur = 450;
    if (anim.current) cancelAnimationFrame(anim.current);
    const stap = (t: number) => {
      const p = Math.min(1, (t - t0) / duur);
      const e = 1 - Math.pow(1 - p, 3);
      setView({
        x: start.x + (eind.x - start.x) * e,
        y: start.y + (eind.y - start.y) * e,
        w: start.w + (eind.w - start.w) * e,
        h: start.h + (eind.h - start.h) * e,
      });
      if (p < 1) anim.current = requestAnimationFrame(stap);
    };
    anim.current = requestAnimationFrame(stap);
  }, [view, begrens]);

  const zoom = useCallback((factor: number, cx?: number, cy?: number) => {
    if (!view) return;
    const mx = cx ?? view.x + view.w / 2;
    const my = cy ?? view.y + view.h / 2;
    gaNaar({ x: mx - (mx - view.x) * factor, y: my - (my - view.y) * factor, w: view.w * factor, h: view.h * factor });
  }, [view, gaNaar]);

  const reset = useCallback(() => { if (start) gaNaar(start); }, [start, gaNaar]);

  function naarKaartPunt(clientX: number, clientY: number) {
    const svg = svgRef.current;
    if (!svg || !view) return null;
    const r = svg.getBoundingClientRect();
    return { x: view.x + ((clientX - r.left) / r.width) * view.w, y: view.y + ((clientY - r.top) / r.height) * view.h };
  }

  function check(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cijfers = postcode.replace(/\D/g, "");
    const i = kaart && cijfers.length === 4 ? kaart.pc[cijfers] : undefined;
    if (!kaart || i === undefined) {
      setGevonden(null);
      setAntwoord({ soort: "onbekend" });
      return;
    }
    const g = kaart.g[i];
    setGevonden(i);
    setAntwoord({ soort: WERKGEBIED.has(g.p) ? "ja" : "nee", gemeente: g.n, provincie: PROV_NAAM[g.p] ?? "" });
    const w = 260;
    const h = w * asp;
    gaNaar({ x: g.c[0] - w / 2, y: g.c[1] - h / 2, w, h });
  }

  const actief = hover ?? gevonden;
  const label = useMemo(() => {
    if (!kaart || actief === null) return null;
    const g = kaart.g[actief];
    return { naam: g.n, prov: PROV_NAAM[g.p] ?? "", ons: WERKGEBIED.has(g.p) };
  }, [kaart, actief]);

  // Schaal t.o.v. de volledige kaart: tekst en speld blijven leesbaar als je inzoomt.
  const k = kaart && view ? view.w / kaart.w : 1;
  /** Aantal kaarteenheden per schermpixel. */
  const px = view ? view.w / pxBreed : 1;
  /** Provincienamen iets kleiner op een smal scherm, zodat ze niet over elkaar vallen. */
  const lblF = Math.min(1, Math.max(0.7, pxBreed / 590));
  const ingezoomd = !!(view && start && Math.abs(view.w - start.w) > 2) || !!(view && start && (Math.abs(view.x - start.x) > 2 || Math.abs(view.y - start.y) > 2));
  const toonGemeentes = k < 0.42;

  /** Gemeentenamen die in beeld passen zonder over elkaar te vallen. */
  const zichtbareGemeentes = useMemo(() => {
    if (!kaart || !view || !toonGemeentes) return [];
    const fs = 12 * px;
    const marge = view.w * 0.03;
    const kandidaten = kaart.g
      .map((g, i) => ({ g, i }))
      .filter(({ g }) => g.c[0] > view.x + marge && g.c[0] < view.x + view.w - marge && g.c[1] > view.y + marge && g.c[1] < view.y + view.h - marge);
    // eerst de gezochte/aangewezen gemeente, dan het werkgebied, dan de rest
    kandidaten.sort((a, b) => {
      const pa = a.i === gevonden ? 0 : a.i === hover ? 1 : WERKGEBIED.has(a.g.p) ? 2 : 3;
      const pb = b.i === gevonden ? 0 : b.i === hover ? 1 : WERKGEBIED.has(b.g.p) ? 2 : 3;
      return pa - pb;
    });
    const gezet: { x0: number; x1: number; y0: number; y1: number }[] = [];
    const uit: { g: Kaart["g"][number]; i: number }[] = [];
    for (const c of kandidaten) {
      const bw = c.g.n.length * fs * 0.56 + fs * 0.6;
      const bh = fs * 1.5;
      const cy = c.i === gevonden ? c.g.c[1] + 10 * px : c.g.c[1];
      const box = { x0: c.g.c[0] - bw / 2, x1: c.g.c[0] + bw / 2, y0: cy - bh / 2, y1: cy + bh / 2 };
      if (gezet.some((o) => box.x0 < o.x1 && box.x1 > o.x0 && box.y0 < o.y1 && box.y1 > o.y0)) continue;
      gezet.push(box);
      uit.push(c);
    }
    return uit;
  }, [kaart, view, toonGemeentes, px, gevonden, hover]);

  return (
    <section className="wg-sectie" aria-labelledby="wg-titel">
      <style>{`
        .wg-sectie { position: relative; padding: 80px 20px; background: radial-gradient(700px 420px at 85% 40%, rgba(155,203,108,0.10), transparent 70%), #F7F8F6; }
        .wg-wrap { max-width: 1120px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 48px; align-items: center; }
        .wg-titel { margin: 0; white-space: nowrap; font: 800 clamp(1.9rem, 3vw, 2.5rem)/1.1 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }
        .wg-titel span { color: #9BCB6C; }
        .wg-oog { margin: 0 0 12px; font: 700 12.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #9BCB6C; }
        .wg-tekst { margin: 14px 0 26px; max-width: 480px; text-wrap: balance; font: 400 16.5px/1.65 var(--font-inter), system-ui, sans-serif; color: #545454; }
        .wg-tekst b { font-weight: 500; color: #1A1A1A; }
        .wg-tekst span { display: block; }
        .wg-pc { padding: 24px; border-radius: 16px; background: #0B0F0C; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 30px 60px -34px rgba(11,15,12,0.6); }
        .wg-pc label { display: block; margin-bottom: 14px; font: 700 17px var(--font-montserrat), system-ui, sans-serif; color: #FFFFFF; }
        .wg-pc-rij { display: flex; gap: 10px; }
        .wg-pc input { flex: 1; min-width: 0; height: 54px; padding: 0 16px; border-radius: 10px; border: 2px solid transparent; background: #FFFFFF; color: #1A1A1A; font: 500 17px var(--font-inter), system-ui, sans-serif; letter-spacing: .06em; }
        .wg-pc input:focus { outline: none; border-color: #9BCB6C; }
        .wg-pc button { height: 54px; padding: 0 26px; border: 0; border-radius: 10px; cursor: pointer; background: #9BCB6C; color: #FFFFFF; font: 700 16px var(--font-montserrat), system-ui, sans-serif; transition: background-color .2s ease, box-shadow .2s ease, transform .15s ease; }
        .wg-pc button:hover { background: #7AB54E; box-shadow: 0 8px 20px -8px rgba(122,181,78,0.7); }
        .wg-pc button:active { transform: translateY(1px); }
        .wg-pc button:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 2px; }

        @media (min-width: 1180px) { .wg-tekst { max-width: 560px !important; } .wg-tekst > span { display: block; white-space: nowrap; } }
        .wg-ja { margin-top: 14px; padding: 22px 24px 24px; border-radius: 16px; background: #FFFFFF; border: 1px solid #E5E7EB; border-left: 4px solid #9BCB6C; box-shadow: 0 2px 16px rgba(0,0,0,0.07); animation: wg-in .3s ease; }
        .wg-ja-chip { display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 12px; border-radius: 8px; background: #9BCB6C; color: #FFFFFF; font: 800 11.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .1em; text-transform: uppercase; }
        .wg-ja-pc { margin: 14px 0 0; font: 500 13px var(--font-inter), system-ui, sans-serif; color: #545454; }
        .wg-ja-naam { margin: 6px 0 0; font: 800 26px/1.15 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }
        .wg-ja-prov { margin: 4px 0 0; font: 500 14px var(--font-inter), system-ui, sans-serif; color: #545454; }
        .wg-ja-tekst { margin: 14px 0 0; font: 400 15px/1.55 var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }
        .wg-ja-knoppen { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
        .wg-ja-knop { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 48px; padding: 0 20px; border-radius: 10px; font: 700 14.5px var(--font-montserrat), system-ui, sans-serif; text-decoration: none; cursor: pointer; transition: background-color .2s ease, border-color .2s ease, color .2s ease, box-shadow .2s ease, transform .15s ease; }
        .wg-ja-knop-g { border: 0; background: #9BCB6C; color: #FFFFFF; box-shadow: 0 10px 24px -12px rgba(122,181,78,0.9); }
        .wg-ja-knop-g:hover { background: #7AB54E; }
        .wg-ja-knop-l { background: #FFFFFF; color: #1A1A1A; border: 1px solid #E5E7EB; }
        .wg-ja-knop-l:hover { border-color: #9BCB6C; color: #7AB54E; }
        .wg-ja-knop:focus-visible { outline: 2px solid #1A1A1A; outline-offset: 3px; }
        .wg-ja-knop:active { transform: translateY(1px); }
        @media (max-width: 480px) { .wg-ja { padding: 18px 18px 20px; } .wg-ja-knop { width: 100%; } }
        .wg-uitslag { display: flex; gap: 12px; align-items: flex-start; margin-top: 16px; padding: 14px 16px; border-radius: 12px; background: rgba(255,255,255,0.06); border: 1px solid rgba(155,203,108,0.35); animation: wg-in .3s ease; }
        .wg-uitslag.nee { border-color: rgba(255,255,255,0.16); }
        .wg-uitslag-ico { flex: none; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: #9BCB6C; color: #FFFFFF; }
        .wg-uitslag.nee .wg-uitslag-ico { background: rgba(255,255,255,0.14); }
        .wg-uitslag b { display: block; text-wrap: balance; font: 700 15.5px/1.35 var(--font-montserrat), system-ui, sans-serif; color: #FFFFFF; }
        .wg-uitslag span { display: block; margin-top: 3px; text-wrap: pretty; font: 400 14px/1.5 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.72); }
        .wg-uitslag a { color: #9BCB6C; font-weight: 700; text-decoration: none; }
        .wg-uitslag a:hover { color: #B9DE95; text-decoration: underline; }
        @keyframes wg-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }

        .wg-met-paneel { display: grid; grid-template-columns: minmax(0, 1fr) 210px; gap: 0; padding: 0 !important; overflow: hidden; }
        .wg-met-paneel .wg-links { padding: 14px; }
        .wg-paneel { padding: 22px 18px; border-left: 1px solid #E5E7EB; display: flex; flex-direction: column; justify-content: flex-end; }
        .wg-paneel-oog { margin: 0 0 auto; font: 700 11px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #8E8E89; }
        .wg-paneel-tot { display: block; margin: 24px 0 10px; font: 800 15px/1.3 var(--font-montserrat), system-ui, sans-serif; color: #1A1A1A; }
        .wg-paneel ul { margin: 0; padding: 0; list-style: none; }
        .wg-paneel li { display: flex; justify-content: space-between; padding: 9px 0; border-top: 1px solid #E5E7EB; font: 400 14px var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }
        .wg-paneel li b { font-family: var(--font-montserrat), system-ui, sans-serif; }
        .wg-paneel-leg { display: grid; gap: 8px; margin-top: 18px; }
        .wg-paneel-leg span { display: flex; align-items: center; gap: 8px; white-space: nowrap; font: 400 12.5px var(--font-inter), system-ui, sans-serif; color: #545454; }
        .wg-paneel-leg i { flex: none; width: 13px; height: 13px; border-radius: 4px; }
        .wg-met-paneel .wg-legende { display: none; }
        @media (max-width: 620px) { .wg-met-paneel { grid-template-columns: minmax(0, 1fr); } .wg-paneel { border-left: 0; border-top: 1px solid #E5E7EB; } .wg-met-paneel .wg-links { padding: 8px; } }
        .wg-kaart { position: relative; padding: 14px; border-radius: 20px; background: #FFFFFF; border: 1px solid #E5E7EB;
          box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -48px rgba(30,51,36,0.35); }
        .wg-venster { position: relative; overflow: hidden; border-radius: 14px;
          background: radial-gradient(120% 90% at 55% 30%, #FFFFFF 0%, #F7F8F6 70%); border: 1px solid #EEF0EC; }
        .wg-svg { display: block; width: 100%; height: auto; touch-action: pan-y; user-select: none; -webkit-user-select: none; }
        .wg-svg.zoom { touch-action: none; cursor: grab; }
        .wg-svg.sleept { cursor: grabbing; }
        .wg-leeg { aspect-ratio: 1000 / 815; }
        .wg-gem { cursor: pointer; transition: fill .15s ease; }
        .wg-ons { filter: drop-shadow(0 6px 10px rgba(70,110,40,0.22)); }
        .wg-lbl { pointer-events: none; font-family: var(--font-montserrat), system-ui, sans-serif; font-weight: 800; letter-spacing: .02em; text-anchor: middle; dominant-baseline: middle; paint-order: stroke; stroke-linejoin: round; }
        .wg-lbl.ons { fill: #FFFFFF; stroke: rgba(70,110,40,0.5); }
        .wg-lbl.niet { fill: #8B9088; stroke: #EEF0EC; font-weight: 700; }
        .wg-glbl { pointer-events: none; font-family: var(--font-inter), system-ui, sans-serif; font-weight: 500; text-anchor: middle; dominant-baseline: middle; paint-order: stroke; stroke-linejoin: round; }
        .wg-glbl.ons { fill: #1A1A1A; stroke: rgba(255,255,255,0.85); }
        .wg-glbl.niet { fill: #545454; stroke: rgba(255,255,255,0.85); }
        .wg-glbl.actief { font-weight: 700; }
        .wg-glbl.gevonden { fill: #FFFFFF; stroke: #1A1A1A; font-weight: 700; }
        .wg-pin { pointer-events: none; animation: wg-pin .5s cubic-bezier(.2,1.4,.4,1); transform-box: fill-box; transform-origin: 50% 100%; }
        @keyframes wg-pin { from { opacity: 0; transform: translateY(-14px) scale(.7); } to { opacity: 1; transform: none; } }

        .wg-zoom { position: absolute; top: 12px; right: 12px; display: flex; flex-direction: column; border-radius: 12px; overflow: hidden; background: #FFFFFF; border: 1px solid #E5E7EB; box-shadow: 0 2px 16px rgba(0,0,0,0.07); }
        .wg-zoom button { width: 40px; height: 40px; display: grid; place-items: center; border: 0; background: #FFFFFF; color: #1A1A1A; cursor: pointer; transition: background-color .2s ease, color .2s ease; }
        .wg-zoom button + button { border-top: 1px solid #E5E7EB; }
        .wg-zoom button:hover:not(:disabled) { background: #F2F8EC; color: #7AB54E; }
        .wg-zoom button:active:not(:disabled) { background: #E6F2DA; }
        .wg-zoom button:focus-visible { outline: 2px solid #9BCB6C; outline-offset: -2px; }
        .wg-zoom button:disabled { color: #C9CCC5; cursor: default; }
        .wg-tip { position: absolute; left: 12px; bottom: 12px; padding: 6px 10px; border-radius: 999px; background: rgba(255,255,255,0.92); border: 1px solid #E5E7EB; font: 500 12px var(--font-inter), system-ui, sans-serif; color: #545454; pointer-events: none; }

        .wg-onder { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 14px 4px 2px; }
        .wg-naam { display: flex; align-items: center; gap: 8px; min-height: 20px; font: 700 14px var(--font-montserrat), system-ui, sans-serif; color: #1A1A1A; }
        .wg-naam small { font: 500 13px var(--font-inter), system-ui, sans-serif; color: #545454; }
        .wg-legende { display: flex; gap: 16px; }
        .wg-legende span { display: flex; align-items: center; gap: 8px; font: 400 13px var(--font-inter), system-ui, sans-serif; color: #545454; }
        .wg-legende i { width: 14px; height: 14px; border-radius: 4px; }

        @media (max-width: 960px) {
          .wg-sectie { padding: 64px 16px; }
          .wg-wrap { grid-template-columns: minmax(0, 1fr); gap: 28px; }
          .wg-tekst { max-width: 400px; }
          .wg-tekst { font-size: 15px; }
          .wg-tekst span { display: inline; }
        }
        @media (max-width: 620px) {
          .wg-titel { font-size: 8vw; }
          .wg-pc-rij { flex-direction: column; }
          .wg-pc input { flex: none; width: 100%; box-sizing: border-box; }
          .wg-pc button { width: 100%; }
          .wg-kaart { padding: 8px; }
          .wg-zoom { top: 8px; right: 8px; }
          .wg-zoom button { width: 36px; height: 36px; }
          .wg-tip { display: none; }
          .wg-legende { gap: 12px; }
        }
      `}</style>
      <div className="wg-wrap">
        <div>
          <p className="wg-oog">Werkgebied</p>
          <h2 id="wg-titel" className="wg-titel">{titel ?? <>Komen we <span>tot bij jou?</span></>}</h2>
          {tekst ? <p className="wg-tekst">{tekst}</p> : <p className="wg-tekst"><span>We werken in heel <b>Antwerpen</b>, <b>Limburg</b> en <b>Vlaams&#8209;Brabant</b>.</span> <span>Check hier je&nbsp;postcode.</span></p>}
          <form className="wg-pc" onSubmit={check}>
            <label htmlFor="wg-postcode">Vul je postcode in</label>
            <div className="wg-pc-rij">
              <input id="wg-postcode" inputMode="numeric" autoComplete="postal-code" maxLength={4} placeholder="Bv. 2590" value={postcode}
                onChange={(e) => { setPostcode(e.target.value); setAntwoord(null); setGevonden(null); }} />
              <button type="submit">Check</button>
            </div>
            {antwoord?.soort === "nee" && (
              <div className="wg-uitslag nee" role="status">
                <span className="wg-uitslag-ico"><Phone size={15} /></span>
                <div><b>{antwoord.gemeente} ligt buiten ons werkgebied.</b><span>Bel ons gerust even, soms kan het toch. <a href="tel:+32468352869">+32 468 35 28 69</a></span></div>
              </div>
            )}
            {antwoord?.soort === "onbekend" && (
              <div className="wg-uitslag nee" role="status">
                <span className="wg-uitslag-ico"><MapPin size={15} /></span>
                <div><b>Die postcode vinden we niet.</b><span>Kijk ze even na: een Belgische postcode heeft 4 cijfers.</span></div>
              </div>
            )}
          </form>
          {antwoord?.soort === "ja" && (
            <div className="wg-ja" role="status">
              <span className="wg-ja-chip"><Check size={13} strokeWidth={3.2} />In ons werkgebied</span>
              <p className="wg-ja-pc">{postcode.trim()} {antwoord.gemeente}</p>
              <p className="wg-ja-naam">{antwoord.gemeente}</p>
              <p className="wg-ja-prov">Provincie {antwoord.provincie}</p>
              <p className="wg-ja-tekst">Gratis plaatsbezoek en een vaste prijs voor we&nbsp;starten.</p>
              <div className="wg-ja-knoppen">
                <Link className="wg-ja-knop wg-ja-knop-g" href="/#calculator">Bekijk de prijs van je dak<ArrowRight size={16} strokeWidth={2.5} /></Link>
                <button type="button" className="wg-ja-knop wg-ja-knop-l" onClick={() => setBezoekOpen(true)}><CalendarCheck size={16} />Plan een gratis plaatsbezoek</button>
              </div>
            </div>
          )}
          <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} bron="Werkgebied-check" />
        </div>

        <div className={telling ? "wg-kaart wg-met-paneel" : "wg-kaart"}>
          <div className="wg-links">
          <div className="wg-venster">
            {kaart && view ? (
              <svg ref={svgRef} className={`wg-svg${ingezoomd ? " zoom" : ""}${sleept ? " sleept" : ""}`} viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} role="img"
                aria-label="Kaart van België met alle gemeentes. Ons werkgebied: Antwerpen, Limburg en Vlaams-Brabant"
                onMouseLeave={() => setHover(null)}
                onPointerDown={(e) => {
                  if (!ingezoomd) return;
                  if (anim.current) cancelAnimationFrame(anim.current);
                  sleep.current = { px: e.clientX, py: e.clientY, v: view, moved: false };
                }}
                onPointerMove={(e) => {
                  const s = sleep.current;
                  const svg = svgRef.current;
                  if (!s || !svg) return;
                  const dx = e.clientX - s.px;
                  const dy = e.clientY - s.py;
                  if (!s.moved && Math.hypot(dx, dy) < 4) return;
                  if (!s.moved) { s.moved = true; setSleept(true); svg.setPointerCapture(e.pointerId); }
                  const r = svg.getBoundingClientRect();
                  setView(begrens({ ...s.v, x: s.v.x - (dx / r.width) * s.v.w, y: s.v.y - (dy / r.height) * s.v.h }));
                }}
                onPointerUp={() => { setTimeout(() => { sleep.current = null; }, 0); setSleept(false); }}
                onPointerCancel={() => { sleep.current = null; setSleept(false); }}
                onDoubleClick={(e) => { const p = naarKaartPunt(e.clientX, e.clientY); if (p) zoom(0.5, p.x, p.y); }}>
                {(["niet", "ons"] as const).map((laag) => (
                  <g key={laag} className={laag === "ons" ? "wg-ons" : undefined}>
                    {kaart.g.map((g, i) => {
                      const ons = WERKGEBIED.has(g.p);
                      if ((laag === "ons") !== ons) return null;
                      const isGevonden = gevonden === i;
                      const isHover = hover === i;
                      const fill = isGevonden ? "#1A1A1A" : ons ? (isHover ? "#7AB54E" : "#9BCB6C") : (isHover ? "#CFD2CB" : "#E2E4DF");
                      return (
                        <path key={i} className="wg-gem" d={g.d} fill={fill} stroke="#FFFFFF" strokeWidth={0.7} vectorEffect="non-scaling-stroke" strokeLinejoin="round"
                          onMouseEnter={() => setHover(i)} onClick={() => { if (!sleep.current?.moved) setHover(i); }}>
                          <title>{g.n}</title>
                        </path>
                      );
                    })}
                  </g>
                ))}
                <path d={kaart.grens} fill="none" stroke="#FFFFFF" strokeWidth={2.4} vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" pointerEvents="none" />
                {!toonGemeentes && Object.entries(kaart.labels).filter(([p]) => p !== "brussel").map(([p, pos]) => {
                  const [x, y] = LABEL_POS[p] ?? pos;
                  const ons = WERKGEBIED.has(p);
                  return (
                    <text key={p} className={ons ? "wg-lbl ons" : "wg-lbl niet"} x={x} y={y} fontSize={(ons ? 14 : 11.5) * px * lblF} strokeWidth={2.4 * px * lblF}>{PROV_NAAM[p]}</text>
                  );
                })}
                {zichtbareGemeentes.map(({ g, i }) => (
                  <text key={i} className={`wg-glbl ${WERKGEBIED.has(g.p) ? "ons" : "niet"}${i === actief ? " actief" : ""}${i === gevonden ? " gevonden" : ""}`}
                    x={g.c[0]} y={i === gevonden ? g.c[1] + 10 * px : g.c[1]} fontSize={12 * px} strokeWidth={3 * px}>{g.n}</text>
                ))}
                {gevonden !== null && (() => {
                  const [x, y] = kaart.g[gevonden].c;
                  const s = 0.8 * px;
                  return (
                    <g key={gevonden} transform={`translate(${x} ${y})`}>
                      <g className="wg-pin">
                        <g transform={`scale(${s})`}>
                          <path d="M0 0C-3-9-15-15-15-27a15 15 0 0 1 30 0C15-15 3-9 0 0Z" fill="#1A1A1A" stroke="#FFFFFF" strokeWidth={3} />
                          <circle cx={0} cy={-27} r={5.5} fill="#9BCB6C" />
                        </g>
                      </g>
                    </g>
                  );
                })()}
              </svg>
            ) : (
              <div className="wg-leeg" aria-hidden="true" style={{ aspectRatio: `1 / ${asp}` }} />
            )}
            <div className="wg-zoom">
              <button type="button" aria-label="Inzoomen" onClick={() => zoom(0.6)} disabled={!view || view.w <= MIN_W + 1}><Plus size={18} /></button>
              <button type="button" aria-label="Uitzoomen" onClick={() => zoom(1 / 0.6)} disabled={!ingezoomd}><Minus size={18} /></button>
              <button type="button" aria-label="Volledige kaart" onClick={reset} disabled={!ingezoomd}><RotateCcw size={16} /></button>
            </div>
            {!ingezoomd && <span className="wg-tip">Zoom in met + of dubbelklik</span>}
          </div>
          <div className="wg-onder">
            <span className="wg-naam" aria-live="polite">
              {label ? (<><MapPin size={15} color={label.ons ? "#7AB54E" : "#545454"} />{label.naam}<small>{label.prov}{label.ons ? " · werkgebied" : " · bel ons eerst"}</small></>) : "Wijs een gemeente aan op de kaart"}
            </span>
            <div className="wg-legende">
              <span><i style={{ background: "#9BCB6C" }} />Werkgebied</span>
              <span><i style={{ background: "#E2E4DF" }} />Bel ons eerst</span>
            </div>
          </div>
          </div>
          {telling && (
            <aside className="wg-paneel">
              <p className="wg-paneel-oog">België</p>
              <b className="wg-paneel-tot">{telling.reduce((a, t) => a + t.aantal, 0)} gemeentes in {telling.length} provincies</b>
              <ul>
                {telling.map((t) => <li key={t.naam}><span>{t.naam}</span><b>{t.aantal}</b></li>)}
              </ul>
              <div className="wg-paneel-leg">
                <span><i style={{ background: "#9BCB6C" }} />Vast werkgebied</span>
                <span><i style={{ background: "#E2E4DF" }} />Daarbuiten: bel ons eerst</span>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
