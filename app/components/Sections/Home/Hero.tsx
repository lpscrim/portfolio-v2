"use client";
import { useEffect, useState } from "react";
import { useParallax } from "../../Functions/hooks/useParallax";

// One speed per .parallax-layer, in order: L1, L8, title, "web design" (L3), start a project, empty, L4.
// Defined outside the component so re-renders don't restart the parallax effect.
const speeds = [0.1, 0.2, 0.4, 0.3, 0.3, 1.4, 0.5];

export default function Hero() {
  useParallax("parallax-container", speeds, true);

  // "web design" fades out as soon as the page scrolls, and back in at the top
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="hero">
      {/* Parallax Container */}
      <div
        id="parallax-container"
        className="flex parallax-container relative overflow-x-hidden"
      >
        <div className="parallax-layer pointer-events-none fixed h-[150vh] bg-[url('/Layered/LayeredL1.webp')]">
          <div className="w-full h-full bg-foreground/0"></div>
        </div>

        <div className="parallax-layer pointer-events-none h-svh fixed bg-[url('/Layered/LayeredL8.webp')] mt-0.5 z-5"></div>
        <div className=" parallax-layer pointer-events-auto fixed top-0 left-0 w-full h-svh flex items-center justify-center z-7">
          {/* Title */}
          <h1
            className="home-title -mt-22 lg:-mt-32 brightness-200 text-background text-3xl sm:text-4xl lg:text-5xl pt-0 pb-1 px-2 sm:pt-1 sm:pb-2 lg:px-3 border-3 sm:border-4 lg:border-5 border-background/80 hover:border-background/0 transition-all rounded-md fade-in duration-700 cursor-pointer "
          >
            <a
              href="#about"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              lewis scrimgeour
            </a>
          </h1>
        </div>

        <div className="parallax-layer pointer-events-none h-svh fixed bg-[url('/Layered/LayeredL3.webp')] flex items-center justify-center z-10">
          <h2 className="home-title fade-in-2 brightness-180 ml-38 sm:ml-46 lg:ml-62 -mt-7 sm:-mt-3 lg:-mt-7  text-background/80 text-base sm:text-lg lg:text-2xl ">
            <span
              className={`inline-block transition-opacity duration-700 ${scrolled ? "opacity-0" : "opacity-100"}`}
            >
              web design
            </span>
          </h2>
        </div>
        {/* Start a project: moves at the same speed as the "web design" layer, but sits above the foreground hill so it stays visible */}
        <div className="hidden sm:block parallax-layer pointer-events-none fixed top-0 left-0 w-full h-svh z-20">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="see-more-link fade-in-2 pointer-events-auto absolute inline-block  right-6 bottom-[8svh] sm:right-12 lg:right-20 home-title brightness-180 text-background/90 text-sm sm:text-base lg:text-lg focus-visible:outline-none"
          >
            start a project
            <span
              aria-hidden="true"
              className="see-more-line absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current"
            />
          </a>
        </div>
        <div className="parallax-layer pointer-events-none fixed top-0 left-0 w-full h-svh flex items-center justify-center z-15"></div>
        <div className="parallax-layer pointer-events-none fixed z-15 w-full left-0 top-0 -mt-0.5">
          <div className="w-full h-svh bg-[url('/Layered/LayeredL4.webp')] bg-cover bg-center"></div>
          <div className="w-full h-[50vh] bg-foreground"></div>
        </div>
      </div>
    </section>
  );
}
