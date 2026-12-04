"use client";
import { type ReactNode } from "react";
import { useInView } from "./useInView";

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function AnimateIn({ children, delay = 0, className }: Props) {
  const { ref, hasEnteredView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`${className ?? ""} transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none ${
        hasEnteredView
          ? "translate-y-0 opacity-100"
          : "translate-y-12 opacity-0"
      }`}
      style={{ transitionDelay: hasEnteredView ? `${delay * 1000}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
