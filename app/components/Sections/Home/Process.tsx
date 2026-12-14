import ContactLink from "../../UI/ContactLink";
import AnimateIn from "../../UI/AnimateIn";

const steps = [
  {
    title: "Get in touch",
    text: "Tell me about your business and what you need. We talk it through, then I send you a quote and a timeline.",
  },
  {
    title: "Design",
    text: "I design the site around your work and your customers. You see it and give feedback before anything is built.",
  },
  {
    title: "Build",
    text: "I build the site to suit how you want to work. If you'd like to run it yourself, I add tools for products, bookings, payments and page content.",
  },
  {
    title: "Launch",
    text: "Your site goes live. If you're managing it yourself, I show you how. If not, send me your changes and I'll make them.",
  },
  {
    title: "Aftercare",
    text: "If you'd like me to keep looking after it, I offer ongoing maintenance: updates, fixes and content changes as your business grows.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="w-full pb-32 px-2 sm:px-10"
    >
      <div className="max-w-6xl mx-auto border-t border-foreground/20 pt-16 sm:pt-24">
        <AnimateIn className="flex flex-col gap-3 sm:items-center">
          <h2
            id="process-title"
            className="text-xs sm:text-sm uppercase tracking-[0.2em] text-foreground/60"
          >
            How it works
          </h2>
        </AnimateIn>

        <ol className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {steps.map((step, i) => (
            <li key={step.title}>
              <AnimateIn delay={0.08 * i} className="flex flex-col gap-3">
                <span aria-hidden="true" className="text-sm text-foreground/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg text-foreground">{step.title}</h3>
                <p className="text-base leading-relaxed text-foreground/80">{step.text}</p>
              </AnimateIn>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex justify-center">
          <ContactLink
            className="see-more-link relative inline-block text-foreground uppercase tracking-[0.2em] text-xs sm:text-sm transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:opacity-70"
          >
            Start a project
            <span
              aria-hidden="true"
              className="see-more-line absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current"
            />
          </ContactLink>
        </div>
      </div>
    </section>
  );
}
