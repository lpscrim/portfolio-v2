// app/hooks/useParallax.ts
import { useEffect } from 'react';

export const useParallax = (containerId: string, speeds: number[], shouldReload: boolean = false) => {
  useEffect(() => {
    const handleResize = () => {
      if (shouldReload && window.innerWidth >= 640) {
        handleScroll();
      }
    };

    const container = document.getElementById(containerId);
    const layers = container
      ? (Array.from(container.getElementsByClassName('parallax-layer')) as HTMLElement[])
      : [];

    const update = () => {
      const y = window.scrollY;
      for (let i = 0; i < layers.length; i++) {
        layers[i].style.transform = `translateY(${-(y * speeds[i])}px)`;
      }
    };

    // Batch scroll events into one update per animation frame
    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    // Set initial positions immediately (e.g. when loading part-way down the page)
    update();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [containerId, speeds, shouldReload]);
};