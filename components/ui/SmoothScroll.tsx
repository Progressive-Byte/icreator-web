"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { stripLocale } from "@/lib/i18n/config";

/**
 * Lenis smooth scrolling for the site, plus the scroll reset on page change.
 *
 * Lenis keeps its own scroll position, so after a client navigation it would carry the previous
 * page's position over to the new page. On every forward navigation we jump to the top (or to
 * the #hash target when the link has one). Back/forward keeps the position the browser restores.
 */
export function SmoothScroll() {
  const pathname = stripLocale(usePathname() ?? "/");
  const lenisRef = useRef<Lenis | null>(null);
  const historyNavRef = useRef(false);
  const firstRenderRef = useRef(true);

  useEffect(() => {
    const onPopState = () => {
      historyNavRef.current = true;
    };
    window.addEventListener("popstate", onPopState);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("popstate", onPopState);
    }

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: true });
    lenisRef.current = lenis;
    let frame = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      window.removeEventListener("popstate", onPopState);
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    // The first page load keeps the browser's own behaviour (top, hash or restored position).
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }

    const lenis = lenisRef.current;

    if (historyNavRef.current) {
      historyNavRef.current = false;
      // Let Lenis pick up the position the browser restored instead of animating away from it.
      lenis?.resize();
      return;
    }

    const hash = window.location.hash;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;

    if (target) {
      if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
      else target.scrollIntoView();
      return;
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
      lenis.resize();
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
