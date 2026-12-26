import Image from "next/image";
import ContactLink from "../../UI/ContactLink";
import Link from "next/link";
import AnimateIn from "../../UI/AnimateIn";

/** Replace with your own photo, e.g. "/about/lewis.webp" (portrait, roughly 4:5). */
const portrait = "/Me_Sun2.svg";

export default function AboutMe() {
  return (
    <section
      id="about-me"
      aria-labelledby="about-me-title"
      className="w-full pb-32 px-2 sm:px-10"
    >
      <div className="max-w-6xl mx-auto border-t border-foreground/20 pt-16 sm:pt-24 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-start">
        
        <AnimateIn className="md:col-span-5">
          <div className="relative aspect-[8/9] w-full max-w-sm mx-auto md:max-w-none overflow-hidden rounded-xs bg-foreground/5">
            
            <Image
              src={portrait}
              alt="Lewis Scrimgeour"
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1} className="md:col-span-7 pt-4 flex flex-col gap-6 text-foreground/80">
          <h2
            id="about-me-title"
            className="sr-only text-xs sm:text-sm uppercase tracking-[0.2em] text-foreground/60"
          >
            About me
          </h2>
          <p className="text-lg lg:text-xl leading-snug text-foreground">
            I&apos;m Lewis, a freelance web designer and developer based on the Isle of Skye.
          </p>
          <p className="text-sm lg:text-base leading-relaxed">
            I design and build websites for artists, makers and independent businesses: online
            shops, booking sites and portfolios. You deal with one person from the first
            conversation to launch, and the design and the code are both done by me. I work with
            clients across the UK and abroad, all remotely.
          </p>
          <p className="text-sm lg:text-base leading-relaxed">
            Most of my clients want to run their site themselves, so I build in the tools for
            that: admin areas for products, stock, bookings and page content, and payments that go
            straight to their own Stripe or Shopify account. If you&apos;d rather not deal with it,
            I can make the updates for you instead.
          </p>
          <p className="text-sm lg:text-base leading-relaxed">
            I&apos;m also a photographer. That shapes how I present visual work, with the images
            first and as little in their way as possible. You can see my photography on{" "}
            <Link
              href="/projects/daydreamteam"
              className="underline underline-offset-4 hover:text-foreground transition-colors duration-500"
            >
              Daydreamteam
            </Link>
            .
          </p>
          <div className="pt-4">
            <ContactLink
              className="see-more-link relative inline-block text-foreground uppercase tracking-[0.2em] text-xs transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:opacity-70"
            >
              Start a project
              <span
                aria-hidden="true"
                className="see-more-line absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current"
              />
            </ContactLink>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
