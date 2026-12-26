import Link from "next/link";
import manualReviews, { googleReviewsUrl } from "../../../data/reviews";
import { getGoogleReviews } from "../../../lib/googleReviews";
import AnimateIn from "../../UI/AnimateIn";

type DisplayReview = {
  quote: string;
  name: string;
  nameUrl?: string;
  rating?: number;
  meta?: string;
  project?: string;
  slug?: string;
};

function Stars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <span role="img" className="tracking-[0.15em] text-foreground/70" aria-label={`${rating} out of 5 stars`}>
      <span aria-hidden="true">
        {"★".repeat(rounded)}
        <span className="text-foreground/20">{"★".repeat(5 - rounded)}</span>
      </span>
    </span>
  );
}

export default async function Reviews() {
  // Google reviews when the API is configured; otherwise the manual list in data/reviews.ts.
  const google = await getGoogleReviews();
  const fromGoogle = Boolean(google && google.reviews.length > 0);

  const reviews: DisplayReview[] = fromGoogle
    ? google!.reviews.map((r) => ({
        quote: r.text,
        name: r.author,
        nameUrl: r.authorUrl,
        rating: r.rating,
        meta: r.relativeTime,
      }))
    : manualReviews.map((r) => ({
        quote: r.quote,
        name: r.name,
        rating: r.rating,
        project: r.project,
        slug: r.slug,
      }));

  if (reviews.length === 0) return null;

  const allReviewsUrl = (fromGoogle && google?.reviewsUrl) || googleReviewsUrl;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="w-full pb-32 px-2 sm:px-10"
    >
      <div className="max-w-6xl mx-auto border-t border-foreground/20 pt-16 sm:pt-24">
        <AnimateIn className="flex flex-col gap-3 sm:items-center">
          <h2
            id="reviews-title"
            className="text-xs sm:text-sm uppercase tracking-[0.2em] text-foreground/60"
          >
            Client reviews
          </h2>
          {fromGoogle && google?.rating !== undefined && (
            <p className="text-sm text-foreground/70 flex items-center gap-2">
              <Stars rating={google.rating} />
              <span>
                {google.rating.toFixed(1)}
                {google.total ? ` from ${google.total} Google review${google.total === 1 ? "" : "s"}` : " on Google"}
              </span>
            </p>
          )}
        </AnimateIn>

        <ul className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-16">
          {reviews.map((review, i) => (
            <li key={`${review.name}-${i}`}>
              <AnimateIn delay={0.1 * (i % 2)}>
                <figure className="flex flex-col gap-4">
                  {review.rating !== undefined && <Stars rating={review.rating} />}
                  <blockquote className="text-sm lg:text-base leading-relaxed text-foreground/80 whitespace-pre-line">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="text-sm text-foreground/60">
                    {review.nameUrl ? (
                      <a
                        href={review.nameUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-foreground transition-colors duration-500"
                      >
                        {review.name}
                      </a>
                    ) : (
                      review.name
                    )}
                    {review.meta && <> · {review.meta}</>}
                    {review.project && (
                      <>
                        {" · "}
                        {review.slug ? (
                          <Link
                            href={`/projects/${review.slug}`}
                            className="underline underline-offset-4 hover:text-foreground transition-colors duration-500"
                          >
                            {review.project}
                          </Link>
                        ) : (
                          review.project
                        )}
                      </>
                    )}
                  </figcaption>
                </figure>
              </AnimateIn>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col items-center gap-4">
          {allReviewsUrl && (
            <a
              href={allReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="see-more-link relative inline-block text-foreground uppercase tracking-[0.2em] text-xs sm:text-sm transition-opacity hover:opacity-70"
            >
              Read all reviews on Google
              <span
                aria-hidden="true"
                className="see-more-line absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current"
              />
            </a>
          )}
          {fromGoogle && (
            <p className="text-xs text-foreground/60">Reviews from Google</p>
          )}
        </div>
      </div>
    </section>
  );
}
