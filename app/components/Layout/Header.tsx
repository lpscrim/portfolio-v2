"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import NavIcon from "../UI/NavIcon";

export default function Header() {
  const [isFixed, setIsFixed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (pathname !== "/") {
        setIsFixed(true);
        return;
      }
      const about = document.getElementById("about");
      if (about) {
        const aboutTop = about.getBoundingClientRect().top;
        setIsFixed(aboutTop <= 0);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const scrollToBottom = () => {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    };

    if (pathname === "/") {
      // Already on main page, scroll immediately
      scrollToBottom();
    } else {
      // Navigate to main page, then scroll
      router.push("/");
      // Wait for page to load before scrolling
      setTimeout(scrollToBottom, 500);
    }
  };

  return (
    <header
      className={`${
        isFixed ? "fixed top-0 " : "absolute -bottom-13 "
      } left-0 z-999 w-lvw text-background bg-foreground transition-all duration-300`}
    >
      <nav
        aria-label="Global"
        className="relative max-w-8xl mx-auto flex w-full items-center overflow-hidden justify-between px-4 h-13 sm:px-8 "
      >
        {/* Name */}
        <div className="flex flex-1 text-base items-center">
          <Link href="/" className="header-link relative inline-block">
            <span className={`block capitalize whitespace-nowrap tracking-wide mt-0.5 text-background/90 hover:text-background transition-all duration-500`}>
              lewis scrimgeour
            </span>
            <span
              aria-hidden="true"
              className="header-link-line absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current"
            />
          </Link>
        </div>
        {/* Desktop links / Mobile menu */}
        <div className="flex-1 flex justify-end items-center">
          <div className="hidden md:flex capitalize text-background/90 tracking-wide">
            <div className=" gap-x-2 xl:gap-x-4 items-center mt-0.5 flex text-sm">
              <Link
                href="/projects"
                className="header-link relative inline-block hover:text-background rounded-xs px-2 transition-colors duration-500"
              >
                projects
                <span
                  aria-hidden="true"
                  className="header-link-line absolute right-2 -bottom-0.5 left-2 h-px origin-left bg-current"
                />
              </Link>
              <Link
                href="/#about-me"
                className="header-link relative inline-block hover:text-background rounded-xs px-2 transition-colors duration-500"
              >
                about
                <span
                  aria-hidden="true"
                  className="header-link-line absolute right-2 -bottom-0.5 left-2 h-px origin-left bg-current"
                />
              </Link>
              <Link
                href="#contact"
                onClick={handleContactClick}
                className="header-link relative inline-block hover:text-background rounded-xs px-2 xl:px-2 transition-colors duration-500"
              >
                contact
                <span
                  aria-hidden="true"
                  className="header-link-line absolute right-2 -bottom-0.5 left-2 h-px origin-left bg-current"
                />
              </Link>
            </div>
          </div>
          <div className="md:hidden flex mt-0.5">
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="ml-auto inline-flex items-center justify-end z-999 cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <span className="sr-only">Open main menu</span>
              <NavIcon
                open={mobileMenuOpen}
                color="background"
                hoverColor="background"
              />
            </button>
          </div>
        </div>
      </nav>
      {/* Mobile dropdown menu */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
        className={`md:hidden grid w-full bg-foreground transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
          mobileMenuOpen
            ? "grid-rows-[1fr] opacity-100 pointer-events-auto"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col gap-y-2 pb-2 pl-5 text-sm tracking-wide">
            <Link
              href="/projects"
              tabIndex={mobileMenuOpen ? undefined : -1}
              className={`relative self-start text-background/90 hover:text-background text-left active:translate-y-px transition-[opacity,transform,color] lowercase motion-reduce:transition-none ${
                mobileMenuOpen
                  ? "translate-y-0 opacity-100 duration-200"
                  : "-translate-y-2 opacity-0 duration-0"
              }`}
              style={{ transitionDelay: mobileMenuOpen ? "50ms" : "0ms" }}
            >
              projects
            </Link>

            <Link
              href="/#about-me"
              onClick={() => setMobileMenuOpen(false)}
              tabIndex={mobileMenuOpen ? undefined : -1}
              className={`relative self-start text-background/90 hover:text-background text-left active:translate-y-px transition-[opacity,transform,color] lowercase motion-reduce:transition-none ${
                mobileMenuOpen
                  ? "translate-y-0 opacity-100 duration-200"
                  : "-translate-y-2 opacity-0 duration-0"
              }`}
              style={{ transitionDelay: mobileMenuOpen ? "90ms" : "0ms" }}
            >
              about
            </Link>

            <Link
              href="#contact"
              onClick={handleContactClick}
              tabIndex={mobileMenuOpen ? undefined : -1}
              className={`relative self-start text-background/90 hover:text-background text-left active:translate-y-px transition-[opacity,transform,color] lowercase motion-reduce:transition-none ${
                mobileMenuOpen
                  ? "translate-y-0 opacity-100 duration-200"
                  : "-translate-y-2 opacity-0 duration-0"
              }`}
              style={{ transitionDelay: mobileMenuOpen ? "130ms" : "0ms" }}
            >
              contact
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
