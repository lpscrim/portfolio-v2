"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { track } from "@vercel/analytics";
import { budgets, projectTypes, timelines } from "../../data/contactOptions";
gsap.registerPlugin(ScrollTrigger);

const inputClass =
  "block w-full rounded-xs bg-background/80 px-2 py-1.5 text-sm text-foreground outline-1 -outline-offset-1 outline-secondary/60 placeholder:text-foreground/50 focus:outline-2 focus:-outline-offset-2 focus:outline-accent disabled:opacity-50";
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
        budget: String(data.budget || "Not given"),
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
      <div className="flex min-h-[90lvh] w-vw items-center justify-center overflow-hidden bg-foreground pt-24 pb-6 sm:pt-44 sm:pb-24 z-65">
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

                <div className="sm:col-span-2">
                  <label htmlFor="projectType" className="sr-only">
                    Project type
                  </label>
                  <div className="mt-2">
                    <select
                      id="projectType"
                      name="projectType"
                      defaultValue=""
                      disabled={isSubmitting}
                      className={inputClass}
                    >
                      <option value="">Project type</option>
                      {projectTypes.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="budget" className="sr-only">
                    Budget
                  </label>
                  <div className="mt-2">
                    <select
                      id="budget"
                      name="budget"
                      defaultValue=""
                      disabled={isSubmitting}
                      className={inputClass}
                    >
                      <option value="">Budget</option>
                      {budgets.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="timeline" className="sr-only">
                    Timeline
                  </label>
                  <div className="mt-2">
                    <select
                      id="timeline"
                      name="timeline"
                      defaultValue=""
                      disabled={isSubmitting}
                      className={inputClass}
                    >
                      <option value="">Timeline</option>
                      {timelines.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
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
