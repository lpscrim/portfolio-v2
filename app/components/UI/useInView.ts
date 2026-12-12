"use client";

import { useEffect, useRef, useState } from "react";

export function useInView<T extends HTMLElement>(enabled = true) {
  const ref = useRef<T>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setHasEnteredView(true);
        observer.disconnect();
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.1,
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled]);

  return { ref, hasEnteredView: !enabled || hasEnteredView };
}
