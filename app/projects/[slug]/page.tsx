import type { Metadata } from "next";
import Footer from "../../components/Layout/Footer";
import Form from "../../components/Layout/Form";
import VideoPreview from "../../components/UI/VideoPreview";
import projects from "../../data/projects";
import reviews from "../../data/reviews";
import ContactLink from "@/app/components/UI/ContactLink";
import ExpandableTechList from "@/app/components/UI/ExpandableTechList";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteUrl } from "../../lib/site";

/** Case studies that link to the holiday let landing page */
const holidayLetSlugs = ["duncaan-holidays", "hillside-house"];

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((proj) => slug === proj.slug);
  if (!project) return {};
  const typeLabel = project.type.charAt(0).toUpperCase() + project.type.slice(1);
  const pageTitle = `${project.title}: ${project.type} | Lewis Scrimgeour`;
  const ogImage = `${siteUrl}/og/${project.slug}.jpg`;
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
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${typeLabel} for ${project.title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: project.brief,
      images: [ogImage],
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
        className="w-full max-w-8xl text-foreground mx-auto pt-16 pb-2 min-h-svh px-2 sm:px-8"
      >
        <div className=" flex mb-16 flex-col gap-y-6">
          <div className="relative w-full py-4 sm:py-12 rounded-xs overflow-hidden">
            {/* Background image */}
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center opacity-70"
              style={{ backgroundImage: `url(${project.img})` }}
            />
            {/* Color/blur overlay */}
            <div className="absolute inset-0 w-full h-full bg-background/75 backdrop-blur" />
            {project.vid ? (
              <VideoPreview
                src={project.vid}
                poster={project.img}
                label={`${project.title} project preview`}
                className="w-full rounded-xs"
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
          <div className="w-full flex px-0 flex-col gap-y-4">
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold">
                {project.title}
              </h1>
              
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="px-2 lg:col-span-7 flex flex-col gap-4 sm:text-lg opacity-80 text-justify hyphens-auto">
                <p className="text-xs lg:text-sm uppercase tracking-[0.1em] opacity-60">
                {project.type}
              </p>
                {paragraphs.map((para, i) => (
                  <p key={i} className="hyphens-auto">
                    {para}
                  </p>
                ))}
                {holidayLetSlugs.includes(project.slug) && (
                  <p>
                    Run a holiday let?{" "}
                    <Link
                      href="/holiday-let-websites"
                      className="underline underline-offset-4 hover:opacity-100 transition-opacity duration-500"
                    >
                      See how I build holiday let websites
                    </Link>
                    .
                  </p>
                )}
              </div>

              {project.highlights.length > 0 && (
                <div className="lg:col-span-5">
                  <h2 className="text-xs lg:text-sm uppercase tracking-[0.1em]! opacity-60 mb-4">
                    Key features
                  </h2>
                  <ul className="                                    flex flex-col gap-2 sm:text-lg opacity-80">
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
              <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-16">
                <figure className="px-2 text-justify my-10 lg:col-span-7 flex flex-col gap-3">
                  {review.rating && (
                    <span
                      role="img"
                      className="tracking-[0.15em] text-foreground/60"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      <span aria-hidden="true">{"★".repeat(review.rating)}</span>
                    </span>
                  )}
                  <blockquote className="sm:text-lg italic leading-snug opacity-80 whitespace-pre-line">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-xs lg:text-sm uppercase tracking-[0.2em] opacity-60">
                    {review.name}, Google review
                  </figcaption>
                </figure>
              </div>
            )}

            <div className="mt-6 px-2 flex w-full items-start justify-between gap-4 text-base sm:text-lg">
              <ul className="min-w-0 flex-1">
                {project.status && (
                  <li className="opacity-70 text-xs my-2 sm:text-sm uppercase tracking-[0.2em]">
                    {project.status}
                  </li>
                )}
                {project.url && (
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
                )}
                
                <li className="opacity-75">{formattedDate}</li>
                <li className="opacity-75">{project.role}</li>
                <li className="opacity-25 border w-1/2 my-2"></li>
                <ExpandableTechList tech={project.tech} />
              </ul>
              <div className="flex w-[46%] min-w-[170px] max-w-[240px] flex-col items-end justify-start gap-4 self-start pl-2 pr-1 tracking-wider sm:w-[220px] sm:min-w-[220px] sm:max-w-[220px]">
                <ContactLink
                  className="see-more-link relative inline-block uppercase tracking-[0.2em] text-xs lg:text-sm transition-opacity hover:opacity-70"
                >
                  Start a project
                  <span
                    aria-hidden="true"
                    className="see-more-line absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current"
                  />
                </ContactLink>
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="group flex flex-col items-end text-right text-base opacity-70 transition-all duration-500 hover:opacity-100 sm:text-lg"
                >
                  next project
                </Link>
                <Link
                  href="/projects"
                  className="text-base opacity-70 transition-all duration-500 hover:opacity-100 sm:text-lg"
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
