"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Form from "./Form";
gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const formRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!formRef.current || !triggerRef.current) return;

    gsap.set(formRef.current, { yPercent: -50 });

    const uncover = gsap
      .timeline({ paused: true })
      .to(formRef.current, { yPercent: 0, ease: "none" });

    const st = ScrollTrigger.create({
      trigger: triggerRef.current,
      start: "top bottom",
      end: "+=75%",
      animation: uncover,
      scrub: true,
      invalidateOnRefresh: true,
    });

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    const imgs = document.querySelectorAll("img");
    imgs.forEach((img) => {
      img.addEventListener("load", handleResize);
    });

    ScrollTrigger.refresh();

    // After a short delay, re-scroll to the anchor if present
    const anchorTimer = setTimeout(() => {
      if (window.location.hash === "#contact") {
        const el = document.getElementById("contact");
        if (el) el.scrollIntoView({ behavior: "auto" });
      }
    }, 650);

    return () => {
      clearTimeout(anchorTimer);
      uncover.kill();
      st.kill();
      window.removeEventListener("resize", handleResize);
      imgs.forEach((img) => {
        img.removeEventListener("load", handleResize);
      });
    };
  }, []);

  return (
    <>
      <div ref={triggerRef} id="trigger"></div>
      <div className="w-vw pt-32 sm:pt-32 pb-24 px-16 bg-foreground z-65 overflow-hidden">
        <section
          id="contact"
          ref={formRef}
          className="form-container pb-6 bg-foreground flex flex-col text-white justify-center items-center"
        >
          <h2 className="sr-only sm:text-3xl pb-4">Get in Touch</h2>
          <div id="details" className="w-full ">
            <ul>
              <li>
                <Link
                  href="mailto:hello@lewisscrimgeour.com"
                  className="cursor-pointer text-background/80 text-sm hover:text-background transition-colors duration-300"
                >
                  hello@lewisscrimgeour.com
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.linkedin.com/in/lewis-scrimgeour-13389b243/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Lewis Scrimgeour on LinkedIn"
                  className="hover:text-background text-sm text-background/80 transition-colors duration-500"
                >LinkedIn</Link>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
