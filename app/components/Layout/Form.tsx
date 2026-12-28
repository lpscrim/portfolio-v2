"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { track } from "@vercel/analytics";
import { projectTypes, timelines } from "../../data/contactOptions";
gsap.registerPlugin(ScrollTrigger);

const inputClass =
  "block w-full rounded-xs bg-background/80 px-2 py-1.5 text-sm text-foreground outline-1 -outline-offset-1 outline-secondary/60 placeholder:text-foreground/50 focus:outline-2 focus:-outline-offset-2 focus:outline-accent disabled:opacity-50";

function Select({
  id,
  name,
  placeholder,
  options,
  disabled,
}: {
  id: string;
  name: string;
  placeholder: string;
  options: readonly string[];
  disabled?: boolean;
}) {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const hiddenRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const form = hiddenRef.current?.form;
    const onReset = () => setValue("");
    document.addEventListener("pointerdown", onPointerDown);
    form?.addEventListener("reset", onReset);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      form?.removeEventListener("reset", onReset);
    };
  }, []);

  const toggle = () => {
    if (disabled) return;
    setActive(Math.max(0, options.indexOf(value)));
    setOpen((o) => !o);
  };

  const choose = (option: string) => {
    setValue(option);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return toggle();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + options.length) % options.length);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open && active >= 0) choose(options[active]);
      else toggle();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <input ref={hiddenRef} type="hidden" name={name} value={value} />
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        disabled={disabled}
        onClick={toggle}
        onKeyDown={onKeyDown}
        className={`${inputClass} pr-8 text-left ${value ? "" : "text-foreground/50"}`}
      >
        {value || placeholder}
      </button>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className={`pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-foreground/60 transition-transform duration-300 ease-out ${
          open ? "rotate-180" : ""
        }`}
      >
        <path
          fillRule="evenodd"
          d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
          clipRule="evenodd"
        />
      </svg>
      <ul
        id={`${id}-list`}
        role="listbox"
        className={`absolute left-0 right-0 top-full z-20 mt-1 max-h-60 origin-top overflow-auto rounded-xs bg-background py-1 text-sm text-foreground shadow-lg outline-1 outline-secondary/60 transition-all duration-200 ease-out ${
          open
            ? "visible translate-y-0 scale-y-100 opacity-100"
            : "invisible -translate-y-2 scale-y-95 opacity-0"
        }`}
      >
        {options.map((option, i) => (
          <li
            key={option}
            role="option"
            aria-selected={option === value}
            onPointerEnter={() => setActive(i)}
            onClick={() => choose(option)}
            className={`cursor-pointer px-2 py-1.5 transition-colors duration-150 ${
              i === active ? "bg-secondary/20" : ""
            } ${option === value ? "font-medium text-accent" : ""}`}
          >
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Form() {
  const formRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Sorry, your message couldn't be sent. Please try again.");
      }

      track("Contact form submitted", {
        projectType: String(data.projectType || "Not given"),
        timeline: String(data.timeline || "Not given"),
      });
      setStatus({ ok: true, text: "Thank you, your message has been sent. I'll be in touch soon." });
      form.reset();
    } catch (error) {
      setStatus({
        ok: false,
        text:
          error instanceof Error
            ? error.message
            : "Sorry, your message couldn't be sent. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
      <div className="flex min-h-[90lvh] w-vw items-center justify-center overflow-hidden bg-foreground pt-32 pb-6 sm:pt-44 sm:pb-24 z-65">
        <section
          id="contact"
          ref={formRef}
          className="form-container flex w-full flex-col items-center justify-center bg-foreground pb-6 text-white/90"
        >
          <h2 className="font-light text-xl sm:text-2xl pb-2 sm:pb-4">
            Let&apos;s Work Together
          </h2>

          <div id="contact-form" className="w-full px-12 md:px-32 lg:px-38">
            <div aria-live="polite">
              {status && (
                <p
                  className={`mx-auto mt-4 max-w-xl text-center text-sm px-4 py-3 rounded-xs border ${
                    status.ok
                      ? "border-primary/60 text-background"
                      : "border-secondary/80 text-accent"
                  }`}
                >
                  {status.text}
                </p>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              name="contact"
              className="mx-auto mt-8 max-w-xl"
            >
              {/* Honeypot: hidden from people, filled in by bots */}
              <input
                type="text"
                name="bot-field"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
              />
              <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="name"
                    className="block text-sm/6 font-semibold sr-only text-background"
                  >
                    Name
                  </label>
                  <div className="mt-2">
                    <input
                      id="name"
                      name="name"
                      placeholder="Name"
                      type="text"
                      required
                      autoComplete="name"
                      disabled={isSubmitting}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="company"
                    className="block text-sm/6 font-semibold sr-only text-background"
                  >
                    Company
                  </label>
                  <div className="mt-2">
                    <input
                      id="company"
                      name="company"
                      placeholder="Company"
                      type="text"
                      autoComplete="organization"
                      disabled={isSubmitting}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="email"
                    className="block text-sm/6 font-semibold sr-only text-background"
                  >
                    Email
                  </label>
                  <div className="mt-2">
                    <input
                      id="email"
                      name="email"
                      placeholder="Email"
                      type="email"
                      required
                      autoComplete="email"
                      disabled={isSubmitting}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="projectType" className="sr-only">
                    Project type
                  </label>
                  <div className="mt-2">
                    <Select
                      id="projectType"
                      name="projectType"
                      placeholder="Project type"
                      options={projectTypes}
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="timeline" className="sr-only">
                    Timeline
                  </label>
                  <div className="mt-2">
                    <Select
                      id="timeline"
                      name="timeline"
                      placeholder="Timeline"
                      options={timelines}
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="website" className="sr-only">
                    Current website (optional)
                  </label>
                  <div className="mt-2">
                    <input
                      id="website"
                      name="website"
                      placeholder="Current website (optional)"
                      type="text"
                      inputMode="url"
                      autoComplete="url"
                      disabled={isSubmitting}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-sm/6 font-semibold sr-only text-background"
                  >
                    Message
                  </label>
                  <div className="mt-2">
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Message"
                      rows={4}
                      required
                      disabled={isSubmitting}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-10 items-center flex flex-row justify-between gap-x-6 sm:gap-x-8">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="see-more-link relative inline-block  text-background uppercase tracking-[0.2em] text-xs transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:opacity-70 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send"}
                  <span
                    aria-hidden="true"
                    className="see-more-line absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current"
                  />
                </button>
                <a
                  href="mailto:hello@lewisscrimgeour.com"
                  className="cursor-pointer text-background/80 text-xs sm:text-sm hover:text-background transition-colors duration-300"
                >
                  hello@lewisscrimgeour.com
                </a>
              </div>
            </form>
          </div>
        </section>
      </div>
    </>
  );
}
