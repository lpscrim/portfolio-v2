import type { Metadata } from "next";
import Footer from "../../components/Layout/Footer";
import Form from "../../components/Layout/Form";
import projects from "../../data/projects";
import reviews from "../../data/reviews";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteUrl } from "../../lib/site";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((proj) => slug === proj.slug);
  if (!project) return {};
  const pageTitle = `${project.title} | Lewis Scrimgeour`;
  return {
    title: pageTitle,
    description: project.brief,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: project.brief,
      url: `${siteUrl}/projects/${project.slug}`,
      images: [{ url: `${siteUrl}${project.img}` }],
    },
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const project = projects.find((proj) => slug === proj.slug);

  if (!project) return notFound();

  const projectIndex = projects.findIndex((proj) => proj.slug === slug);
  const nextProject = projects[(projectIndex + 1) % projects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.brief,
    url: `${siteUrl}/projects/${project.slug}`,
    image: `${siteUrl}${project.img}`,
    dateCreated: project.date,
    keywords: project.tech.join(", "),
    creator: { "@type": "Person", name: "Lewis Scrimgeour", url: siteUrl },
    isPartOf: { "@type": "WebSite", url: siteUrl },
  };

  const formattedDate = new Date(project.date).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });
  const review = reviews.find((r) => r.slug === project.slug);
  const paragraphs = project.description.split(/\n\s*\n/);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section
        id="projectPage"
        className="w-full max-w-8xl text-foreground mx-auto pt-16 pb-2 min-h-svh px-4 sm:px-8"
      >
        <div className=" flex mb-16 flex-col gap-y-6">
          <div className="relative w-full py-6 sm:py-12 rounded-xs overflow-hidden">
            {/* Background image */}
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center opacity-70"
              style={{ backgroundImage: `url(${project.img})` }}
            />
            {/* Color/blur overlay */}
            <div className="absolute inset-0 w-full h-full bg-background/75 backdrop-blur" />
            {project.vid ? (
              <video
                src={project.vid}
                poster={project.img}
                aria-label={`${project.title} project preview`}
                playsInline
                autoPlay
                loop
                muted
                className="w-full max-w-6xl px-4 lg:px-12 rounded-xs  mx-auto z-10 relative"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.img}
                alt={`${project.title} website`}
                className="w-full max-w-6xl px-4 lg:px-12 rounded-xs  mx-auto z-10 relative"
              />
            )}
          </div>
          <div className="w-full flex flex-col gap-y-4">
            <h1 className="text-xl sm:text-xl font-bold">
              {project.title}
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-7 flex flex-col gap-4 sm:text-lg opacity-80">
                {paragraphs.map((para, i) => (
                  <p key={i} className="hyphens-auto">
                    {para}
                  </p>
                ))}
              </div>

              {project.highlights.length > 0 && (
                <div className="lg:col-span-5">
                  <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] opacity-60 mb-4">
                    Key features
                  </h2>
                  <ul className="flex flex-col gap-2 sm:text-lg opacity-80">
                    {project.highlights.map((item) => (
                      <li key={item} className="border-b border-foreground/10 pb-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {review && (
              <figure className="mt-10 lg:w-2/3 border-l border-foreground/20 pl-6 flex flex-col gap-3">
                {review.rating && (
                  <span
                    className="tracking-[0.15em] text-foreground/70"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    <span aria-hidden="true">{"★".repeat(review.rating)}</span>
                  </span>
                )}
                <blockquote className="sm:text-lg leading-relaxed opacity-80 whitespace-pre-line">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="text-sm opacity-60">
                  {review.name}, Google review
                </figcaption>
              </figure>
            )}

            <div className="mt-6 flex flex-row justify-between w-full text-lg ">
              <ul>
                <li className="hover:opacity-100 opacity-75 transition-all duration-500">
                  <Link
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-crosshair"
                  >
                    {project.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </Link>
                </li>
                {project.status && (
                  <li className="opacity-50 text-sm uppercase tracking-[0.2em]">
                    {project.status}
                  </li>
                )}
                <li className="opacity-75">{formattedDate}</li>
                <li className="opacity-75">{project.role}</li>
                <li className="opacity-25 border w-1/2 my-2"></li>
                {project.tech.map((tech) => (
                  <li key={tech} className="lowercase opacity-75">
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col justify-end items-end gap-4 text-lg tracking-wider">
                <Link
                  href="#contact"
                  className="see-more-link relative inline-block uppercase tracking-[0.2em] text-xs sm:text-sm transition-opacity hover:opacity-70"
                >
                  Start a project
                  <span
                    aria-hidden="true"
                    className="see-more-line absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current"
                  />
                </Link>
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="group flex flex-col items-end text-right opacity-40 transition-all duration-500 hover:opacity-100 "
                >
                  next project
                </Link>
                <Link
                  href="/projects"
                  className="opacity-40 transition-all duration-500 hover:opacity-100 "
                >
                  <p>all projects</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="z-50 relative bg-foreground">
        <Form />
        <Footer />
      </div>
    </div>
  );
}
