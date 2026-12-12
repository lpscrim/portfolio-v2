/** Dropdown options for the contact form. The API route only accepts these values. */
export const projectTypes = [
  "Online shop",
  "Booking website",
  "Portfolio",
  "Shopify store",
  "Redesign of an existing site",
  "Something else",
] as const;

export const budgets = [
  "Under £1,000",
  "£1,000–£3,000",
  "£3,000–£6,000",
  "£6,000+",
  "Not sure yet",
] as const;

export const timelines = [
  "As soon as possible",
  "Within 1–3 months",
  "In 3+ months",
  "Flexible",
] as const;
