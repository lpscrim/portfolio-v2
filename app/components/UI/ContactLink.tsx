"use client";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

/**
 * "Start a project" link: smooth-scrolls to the contact form at the bottom of the page.
 * Scrolls to the bottom (like the header's contact link) because the form slides out from under the page.
 * On a page without the form, it goes to the homepage's form instead.
 */
export default function ContactLink({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!document.getElementById("contact")) {
      router.push("/#contact");
      return;
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <a href="#contact" onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
