"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { bewaarCookieKeuze, COOKIE_EVENT, leesCookieKeuze } from "@/lib/cookie-keuze";

/** Google Maps laadt pas als de bezoeker cookies aanvaardde, of op de knop klikt. */
export default function KaartToestemming({ src, titel }: { src: string; titel: string }) {
  const [mag, setMag] = useState(false);

  useEffect(() => {
    setMag(leesCookieKeuze() === "ja");
    const kijk = (e: Event) => setMag((e as CustomEvent).detail === "ja");
    window.addEventListener(COOKIE_EVENT, kijk);
    return () => window.removeEventListener(COOKIE_EVENT, kijk);
  }, []);

  if (mag) return <iframe title={titel} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;

  return (
    <div className="kt-plaats">
      <style>{`
        .kt-plaats { width: 100%; height: 100%; min-height: 180px; display: grid; place-items: center; align-content: center; gap: 10px; padding: 20px; text-align: center;
          background: radial-gradient(320px 200px at 50% 40%, rgba(155,203,108,0.12), transparent 70%), #F7F8F6; }
        .kt-plaats p { margin: 0; max-width: 300px; font: 400 13.5px/1.5 var(--font-inter), system-ui, sans-serif; color: #545454; }
        .kt-knop { display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 18px; border: 0; border-radius: 10px; cursor: pointer;
          background: #9BCB6C; color: #fff; font: 700 14px var(--font-montserrat), system-ui, sans-serif;
          transition: background-color .2s ease, box-shadow .2s ease, transform .15s ease; box-shadow: 0 10px 24px -12px rgba(155,203,108,0.9); }
        .kt-knop:hover { background: #7AB54E; }
        .kt-knop:active { transform: translateY(1px); }
        .kt-knop:focus-visible { outline: 2px solid #1A1A1A; outline-offset: 3px; }
      `}</style>
      <button type="button" className="kt-knop" onClick={() => bewaarCookieKeuze("ja")}>
        <MapPin size={16} /> Toon de kaart
      </button>
      <p>De kaart komt van Google Maps, dat eigen cookies plaatst.</p>
    </div>
  );
}
