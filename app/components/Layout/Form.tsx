"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export default function Form() {
  const formRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Convert FormData to URL-encoded string
    const formParams = new URLSearchParams();
    formData.forEach((value, key) => {
      if (typeof value === "string") {
        formParams.append(key, value);
      } else if (value instanceof File) {
        formParams.append(key, value.name);
      }
    });

    try {
      const response = await fetch("/contact.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formParams.toString(),
      });

      if (response.ok) {
        setSubmitMessage("Thank you! Your message has been sent.");
        form.reset();
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      setSubmitMessage(
        "Sorry, there was an error sending your message. Please try again."
      );
      console.log("error:" + error);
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
      <div className="flex min-h-[90lvh] w-vw items-center justify-center overflow-hidden bg-foreground py-24 pb-8 sm:pt-32 sm:pb-24 z-65">
        <section
          id="contact"
          ref={formRef}
          className="form-container flex w-full flex-col items-center justify-center bg-foreground pb-6 text-white/90"
        >
          <h2 className="font-light text-xl sm:text-2xl pb-4">
            Let&apos;s Work Together
          </h2>
          <div id="contact-form" className="w-full px-12 md:px-32 lg:px-38">
            {submitMessage && (
              <div
                className={`mx-auto mt-4 max-w-2xl text-center p-4 rounded-xs ${
                  submitMessage.includes("Thank you")
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {submitMessage}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              name="contact"
              className="mx-auto mt-8 max-w-2xl sm:mt-14"
            >
              <input type="hidden" name="form-name" value="contact" />
              {/* Netlify honeypot — hidden from humans, traps bots */}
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
                      className="block w-full rounded-xs bg-background/80 px-3.5 py-2 text-base text-foreground outline-1 -outline-offset-1 outline-secondary/60 placeholder:text-foreground/50 focus:outline-2 focus:-outline-offset-2 focus:outline-accent disabled:opacity-50"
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
                      className="block w-full rounded-xs bg-background/80 px-3.5 py-2 text-base text-foreground outline-1 -outline-offset-1 outline-secondary/60 placeholder:text-foreground/50 focus:outline-2 focus:-outline-offset-2 focus:outline-accent disabled:opacity-50"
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
                      className="block w-full rounded-xs bg-background/80 px-3.5 py-2 text-base text-foreground outline-1 -outline-offset-1 outline-secondary/60 placeholder:text-foreground/50 focus:outline-2 focus:-outline-offset-2 focus:outline-accent disabled:opacity-50"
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
                      className="block w-full rounded-xs bg-background/80 px-3.5 py-2 text-base text-foreground outline-1 -outline-offset-1 outline-secondary/60 placeholder:text-foreground/50 focus:outline-2 focus:-outline-offset-2 focus:outline-accent disabled:opacity-50"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-10 items-center flex flex-row justify-between gap-x-6 sm:gap-x-8">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="see-more-link relative inline-block  text-background uppercase tracking-[0.2em] text-xs sm:text-base transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:opacity-70 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send"}
                  <span
                    aria-hidden="true"
                    className="see-more-line absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current"
                  />
                </button>
                <a
                  href="mailto:Lpscrim@gmail.com"
                  className="cursor-pointer text-background/80 text-xs sm:text-base hover:text-background transition-colors duration-300"
                >
                  Lpscrim@gmail.com
                </a>
              </div>
            </form>
          </div>
        </section>
      </div>
    </>
  );
}
