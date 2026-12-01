"use client";

import { useEffect } from "react";
import { MM_ZWEVEN } from "@/components/mosmax-sfeer";

/** Laat titels, kaarten en stappen onder .mm-pagina zacht in beeld zweven bij het scrollen. */
export function useZweven() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(`.mm-pagina :is(${MM_ZWEVEN})`))
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
    const klaar = (el: HTMLElement) => (e: TransitionEvent) => { if (e.target !== el) return; el.classList.remove("mm-uit", "mm-in"); el.style.transitionDelay = ""; };
    els.forEach((el) => {
      const broers = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      el.style.transitionDelay = `${Math.min(broers, 5) * 70}ms`;
      el.classList.add("mm-uit");
      el.addEventListener("transitionend", klaar(el));
    });
    const io = new IntersectionObserver((items) => {
      items.forEach((it) => { if (it.isIntersecting) { it.target.classList.add("mm-in"); io.unobserve(it.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); els.forEach((el) => el.classList.remove("mm-uit", "mm-in")); };
  }, []);
}
