import type { Metadata } from "next";
import ContactLink from "../components/UI/ContactLink";
import Link from "next/link";
import Header from "../components/Layout/Header";
import Form from "../components/Layout/Form";
import Footer from "../components/Layout/Footer";
import Card from "../components/UI/Card";
import AnimateIn from "../components/UI/AnimateIn";
import projects from "../data/projects";
import { siteUrl } from "../lib/site";

const title = "Holiday Let & Direct Booking Websites | Lewis Scrimgeour";
const description =
  "Websites for holiday lets and vacation rentals anywhere: show your place properly and take direct bookings, synced with your channel manager.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/holiday-let-websites" },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/holiday-let-websites`,
    locale: "en_GB",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Holiday let website design",
  serviceType: "Website design and development for holiday lets",
  provider: { "@id": `${siteUrl}/#business` },
  areaServed: "Worldwide",
  url: `${siteUrl}/holiday-let-websites`,
};

const reasons = [
  {
    title: "Bookings without the commission",
    text: "Guests who find you through your own site can book with you directly, so you keep the fee a booking platform would take.",
  },
  {
    title: "Repeat guests come back to you",
    text: "Guests who loved their stay can find you again by name and book direct next time, instead of searching a platform full of alternatives.",
  },
  {
    title: "Your place, shown properly",
    text: "Large photos, each room, the view and the area around you, in a design made for your property rather than a listing template.",
  },
  {
    title: "Your reviews in one place",
    text: "Pull in your Google reviews automatically, so new guests see real feedback the moment they arrive.",
  },
];

const bookingOptions = [
  {
    title: "Link to your listings",
    text: "Your own site shows the property, and booking buttons go to the Airbnb or Booking.com listing you already manage. The simplest start.",
    example: { label: "Hillside House", slug: "hillside-house" },
  },
  {
    title: "Booking requests",
    text: "Guests pick dates and send a request through your site. You confirm and take payment your usual way.",
    example: { label: "Dun Caan Holidays", slug: "duncaan-holidays" },
  },
  {
    title: "Full direct booking",
    text: "Guests check availability, book and pay on your site through your own Stripe account. Bookings sync with your channel manager, such as Beds24, so your calendars stay in step and you avoid double bookings.",
    example: null,
  },
];

const features = [
  "A page for each property or room, with large photo galleries",
  "Availability, prices and booking, synced with your channel manager",
  "Live Google reviews",
  "A guide to the local area",
  "An admin area to change photos, prices, text and bookings yourself, or send me the changes and I'll make them",
  "Fast on phones, where most guests look first",
];

const examples = projects.filter((p) => ["duncaan-holidays", "hillside-house"].includes(p.slug));

export default function HolidayLetWebsites() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="w-full bg-background text-foreground px-4 sm:px-8 pt-32 pb-32">
        <div className="max-w-6xl mx-auto flex flex-col gap-24 sm:gap-32">
          {/* Intro */}
          <AnimateIn className="max-w-3xl mx-auto flex flex-col gap-6 sm:text-center">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-foreground/60">
              Holiday let websites
            </p>
            <h1 className="text-3xl sm:text-5xl leading-tight text-foreground">
              A website for your holiday let, so guests can book with you directly
            </h1>
            <p className="text-lg lg:text-xl leading-relaxed text-foreground/80">
              I design and build websites for holiday lets, self-catering and vacation rentals,
              wherever your property is. I&apos;m based on the Isle of Skye and work with owners
              across the UK and worldwide, all remotely. Your property shown properly, your reviews
              in one place, and bookings that come to you rather than only through Airbnb,
              Booking.com or Vrbo.
            </p>
            <div className="pt-2">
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
          </AnimateIn>

          {/* Why */}
          <section aria-labelledby="why-title" className="border-t border-foreground/20 pt-16 sm:pt-24">
            <h2
              id="why-title"
              className="text-xs sm:text-sm uppercase tracking-[0.2em] text-foreground/60 sm:text-center"
            >
              Why a site of your own
            </h2>
            <ul className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:gap-16">
              {reasons.map((r, i) => (
                <li key={r.title}>
                  <AnimateIn delay={0.08 * (i % 2)} className="flex flex-col gap-3">
                    <h3 className="text-xl text-foreground">{r.title}</h3>
                    <p className="text-base lg:text-lg leading-relaxed text-foreground/80">{r.text}</p>
                  </AnimateIn>
                </li>
              ))}
            </ul>
          </section>

          {/* Booking options */}
          <section aria-labelledby="booking-title" className="border-t border-foreground/20 pt-16 sm:pt-24">
            <h2
              id="booking-title"
              className="text-xs sm:text-sm uppercase tracking-[0.2em] text-foreground/60 sm:text-center"
            >
              Three ways to take bookings
            </h2>
            <p className="mt-6 max-w-2xl sm:mx-auto sm:text-center text-base lg:text-lg leading-relaxed text-foreground/80">
              Start simple and switch on more later. A site can begin with links to your listings
              and add direct booking once you&apos;re ready.
            </p>
            <ol className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
              {bookingOptions.map((o, i) => (
                <li key={o.title}>
                  <AnimateIn delay={0.08 * i} className="flex flex-col gap-3">
                    <span aria-hidden="true" className="text-sm text-foreground/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl text-foreground">{o.title}</h3>
                    <p className="text-base lg:text-lg leading-relaxed text-foreground/80">{o.text}</p>
                    {o.example && (
                      <p className="text-sm text-foreground/60">
                        Example:{" "}
                        <Link
                          href={`/projects/${o.example.slug}`}
                          className="underline underline-offset-4 hover:text-foreground transition-colors duration-500"
                        >
                          {o.example.label}
                        </Link>
                      </p>
                    )}
                  </AnimateIn>
                </li>
              ))}
            </ol>
          </section>

          {/* Features */}
          <section aria-labelledby="features-title" className="border-t border-foreground/20 pt-16 sm:pt-24">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
              <h2
                id="features-title"
                className="md:col-span-4 text-xs sm:text-sm uppercase tracking-[0.2em] text-foreground/60"
              >
                What your site can include
              </h2>
              <ul className="md:col-span-8 flex flex-col gap-4 text-base lg:text-lg leading-relaxed text-foreground/80">
                {features.map((f) => (
                  <li key={f} className="border-b border-foreground/10 pb-4">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Work */}
          <section aria-labelledby="work-title" className="border-t border-foreground/20 pt-16 sm:pt-24">
            <h2
              id="work-title"
              className="text-xs sm:text-sm uppercase tracking-[0.2em] text-foreground/60 sm:text-center"
            >
              Recent holiday let sites
            </h2>
            <div className="mt-12 flex flex-col gap-16 lg:gap-32">
              {examples.map((p) => (
                <div key={p.slug} className="max-w-5xl mx-auto w-full">
                  <Card content={p} main={true} />
                </div>
              ))}
            </div>
          </section>

          {/* Review */}
          <section aria-label="Client review" className="border-t border-foreground/20 pt-16 sm:pt-24">
            <AnimateIn>
              <figure className="max-w-3xl mx-auto flex flex-col gap-4 sm:text-center">
                <blockquote className="text-xl lg:text-2xl leading-relaxed text-foreground">
                  &ldquo;I went with him to design and develop a website for my rental property on
                  the Isle of Skye. He took the time to understand my ideas and vision and
                  translated them into a website that I&rsquo;m genuinely delighted with.&rdquo;
                </blockquote>
                <figcaption className="text-sm text-foreground/60">
                  Laura Docherty ·{" "}
                  <Link
                    href="/projects/hillside-house"
                    className="underline underline-offset-4 hover:text-foreground transition-colors duration-500"
                  >
                    Hillside House
                  </Link>
                </figcaption>
              </figure>
            </AnimateIn>
          </section>
        </div>
      </main>
      <div className="z-50 relative bg-foreground">
        <Form />
        <Footer />
      </div>
    </>
  );
}
