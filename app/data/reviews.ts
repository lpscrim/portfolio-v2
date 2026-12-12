export type Review = {
  /** The review text, copied word for word from Google. */
  quote: string;
  /** Reviewer name as shown on Google (first name and initial is fine). */
  name: string;
  /** Optional: the project or business, e.g. "Anna Maia Art". */
  project?: string;
  /** Optional: matching project slug, to link the review to its case study. */
  slug?: string;
};

/**
 * Fallback reviews, used only when the Google Places API is not configured
 * (GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID, see app/lib/googleReviews.ts) or returns nothing.
 * The reviews section stays hidden if both are empty. Only use real reviews, copied as written.
 */
const reviews: Review[] = [];

/** Fallback "Read all reviews on Google" link. The API provides its own link when configured. */
export const googleReviewsUrl = "";

export default reviews;
