'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';

gsap.registerPlugin(ScrollTrigger);

export default function LenisScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const isBackForward = useRef(false);
  const isFirstPage = useRef(true);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // Back/forward navigation keeps the browser's restored scroll position
    const onPopState = () => {
      isBackForward.current = true;
    };
    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('popstate', onPopState);
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.remove(tickerFn);
    };
  }, []);

  // On a new page, stop any smooth scroll still in progress and start at the top.
  // Otherwise Lenis finishes its glide to the old page's position, which on a
  // shorter page lands at the bottom.
  useEffect(() => {
    // The first page load keeps the browser's own position (e.g. after a refresh)
    if (isFirstPage.current) {
      isFirstPage.current = false;
      return;
    }
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isBackForward.current) {
      isBackForward.current = false;
      return;
    }
    if (window.location.hash) return; // e.g. /#contact
    lenis.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
