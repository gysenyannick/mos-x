"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Verbergt sitebrede knoppen (contactbalk, WhatsApp-bol) in de klantenzone en het beheer. */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pad = usePathname() ?? "";
  // Zet .fab-aan op <html> zodra je voorbij ongeveer de hero scrolt (CSS verbergt de bol op gsm tot dan).
  useEffect(() => {
    const kijk = () => document.documentElement.classList.toggle("fab-aan", window.scrollY > window.innerHeight * 0.6);
    kijk();
    window.addEventListener("scroll", kijk, { passive: true });
    return () => window.removeEventListener("scroll", kijk);
  }, [pad]);
  if (pad === "/klant" || pad.startsWith("/klant/") || pad.startsWith("/beheer")) return null;
  return <>{children}</>;
}
