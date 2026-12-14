import Card from "../../UI/Card";
import Link from "next/link";
import { featuredProjects } from "../../../data/projects";
import AnimateIn from "../../UI/AnimateIn";
import AboutMe from "./AboutMe";
import Reviews from "./Reviews";
import Process from "./Process";
const content = featuredProjects;

export default function About() {
  return (
    <div>
      <section
        id="about"
        className="flex  flex-col w-full bg-background bg-fixed min-h-svh z-50 relative px-2"
      >
        {/* About Section */}
        <div className="w-full pt-[9.25rem] sm:pt-[11.25rem] pb-24 sm:pb-32 px-2 sm:px-10">
          <AnimateIn className="max-w-6xl mx-auto text-foreground/80 text-2xl bg-background/0 py-6 text-left sm:text-center">
            <p
              className="mx-auto max-w-4xl text-lg lg:text-xl xl:leading-10 sm:text-center text-left"
            >
              I design and build websites for artists, makers and independent businesses: online shops, booking sites and portfolios that you can run yourself.
            </p>
          </AnimateIn>
        </div>
        {/* Projects Section */}
        <div className="w-full pb-32 sm:px-6 lg:px-10">
          <div>
            <div className="hidden max-w-6xl mx-auto text-foreground bg-background/0">
              <h2 className="sr-only">Selected work</h2>
            </div>
            <div className="max-w-6xl mx-auto text-foreground flex flex-col gap-16 lg:gap-32">
              {content.map((item) => (
                <div
                  key={item.slug}
                  className="max-w-5xl mx-auto rounded-sm"
                >
                  <Card content={item} main={true} />
                </div>
              ))}
              <div className="mt-16 flex justify-center">
                <Link
                  href="/projects"
                  className="see-more-link relative inline-block text-foreground uppercase tracking-[0.2em] text-xs sm:text-sm transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:opacity-70"
                >
                  All projects
                  <span className="sr-only"> by Lewis Scrimgeour</span>
                  <span
                    aria-hidden="true"
                    className="see-more-line absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <AboutMe />
        <Reviews />
        <Process />
      </section>
    </div>
  );
}
