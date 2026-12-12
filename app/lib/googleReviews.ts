/**
 * Fetches Google reviews for your Business Profile from the Places API (New).
 *
 * Runs on the server only, so the API key never reaches the browser.
 * Results are cached and refreshed at most once a day (see REVALIDATE_SECONDS).
 *
 * Env vars (set in .env.local and in Netlify > Site configuration > Environment variables):
 *   GOOGLE_PLACES_API_KEY  - a key restricted to "Places API (New)"
 *   GOOGLE_PLACE_ID        - your Business Profile's place ID, e.g. "ChIJ..."
 *
 * Google returns at most 5 reviews, picked by its own "most relevant" order.
 */

const REVALIDATE_SECONDS = 60 * 60 * 24;

export type GoogleReview = {
  author: string;
  authorUrl?: string;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime?: string;
};

export type GooglePlaceReviews = {
  reviews: GoogleReview[];
  rating?: number;
  total?: number;
  /** Link to all reviews on Google Maps. */
  reviewsUrl?: string;
};

type PlacesResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  googleMapsLinks?: { reviewsUri?: string };
  reviews?: {
    rating?: number;
    relativePublishTimeDescription?: string;
    publishTime?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    authorAttribution?: { displayName?: string; uri?: string };
  }[];
};

export async function getGoogleReviews(): Promise<GooglePlaceReviews | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) return null;

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask":
            "rating,userRatingCount,googleMapsUri,googleMapsLinks,reviews",
        },
        next: { revalidate: REVALIDATE_SECONDS, tags: ["google-reviews"] },
      }
    );

    if (!res.ok) {
      console.error(`Google reviews request failed: ${res.status} ${res.statusText}`);
      return null;
    }

    const data = (await res.json()) as PlacesResponse;

    const reviews: GoogleReview[] = (data.reviews ?? [])
      .map((r) => ({
        author: r.authorAttribution?.displayName ?? "Google user",
        authorUrl: r.authorAttribution?.uri,
        rating: r.rating ?? 0,
        text: (r.originalText?.text ?? r.text?.text ?? "").trim(),
        relativeTime: r.relativePublishTimeDescription ?? "",
        publishTime: r.publishTime,
      }))
      .filter((r) => r.text.length > 0);

    return {
      reviews,
      rating: data.rating,
      total: data.userRatingCount,
      reviewsUrl: data.googleMapsLinks?.reviewsUri ?? data.googleMapsUri,
    };
  } catch (error) {
    console.error("Google reviews request failed:", error);
    return null;
  }
}
