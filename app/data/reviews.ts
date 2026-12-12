export type Review = {
  /** The review text, copied word for word from Google. */
  quote: string;
  /** Reviewer name as shown on Google (first name and initial is fine). */
  name: string;
  /** Optional: the project or business, e.g. "Anna Maia Art". */
  project?: string;
  /** Optional: matching project slug, to link the review to its case study. */
  slug?: string;
  /** Optional: star rating out of 5. */
  rating?: number;
};

/**
 * Fallback reviews, used only when the Google Places API is not configured
 * (GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID, see app/lib/googleReviews.ts) or returns nothing.
 * The reviews section stays hidden if both are empty. Only use real reviews, copied as written.
 */
const reviews: Review[] = [
  {
    name: "Laura Docherty",
    project: "Hillside House",
    slug: "hillside-house",
    rating: 5,
    quote:
      "Would highly reccommend!\n\nFrom start to finish, Lewis was an absolute pleasure to work with. I went with him to design and develop a website for my rental property on the Isle of Skye. He took the time to understand my ideas and vision and translated them into a website that I’m genuinely delighted with.\n\nLewis made the whole process easy, was always approachable and really understood what I was looking to achieve.\n\nI wouldn’t hesitate to recommend Lewis to anyone looking for a professional, friendly and talented website designer and developer. Thanks again, Lewis, for doing such a fantastic job!",
  },
  {
    name: "Anna Zaitseva",
    project: "Anna Maia Art",
    slug: "anna-maia-art",
    rating: 5,
    quote:
      "I honestly couldn’t recommend Lewis enough! He designed and built my artist website, and I’m absolutely delighted with the result. He really took the time to understand my work, my style and what I wanted the website to communicate, and managed to bring it all together in a way that feels completely true to me.\n\nThe whole process was so easy and enjoyable. Lewis is incredibly talented, creative and thoughtful, with a brilliant eye for detail. He was patient, approachable and genuinely invested in getting everything just right.\n\nAs an artist, having a website that represents both you and your work is so important, and Lewis has created something I’m really proud to share. I couldn’t be happier and would recommend him to anyone looking for a beautifully designed, considered and professional website!",
  },
  {
    name: "Helen Urquhart",
    project: "Cioch",
    slug: "cioch",
    rating: 5,
    quote:
      "Lewis has updated our website which was originally built in the early 2000s. He has been careful to listen to our needs and worked with us to develop this new website.",
  },
];

/** Fallback "Read all reviews on Google" link. The API provides its own link when configured. */
export const googleReviewsUrl = "";

export default reviews;
