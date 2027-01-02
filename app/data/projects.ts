export type Project = {
  title: string;
  slug: string;
  /** What kind of site it is, used in page titles, e.g. "artist shop website". */
  type: string;
  /** One or two sentences, used on cards and as the meta description. */
  brief: string;
  /** The client, the problem and what was built. Paragraphs split on blank lines. */
  description: string;
  /** Key features, shown as a list on the project page. */
  highlights: string[];
  /** What Lewis did on the project. */
  role: string;
  img: string;
  vid?: string;
  /** Live site. Leave out to hide the link, e.g. while a site is unfinished. */
  url?: string;
  /** Shown next to the link when a project is not fully launched. */
  status?: string;
  date: string;
  tech: string[];
  /** Position on the homepage (1 = first). Leave out to keep it off the homepage. */
  featured?: number;
  /** Archived projects are hidden from the site, the sitemap and static paths. */
  archived?: boolean;
};

const allProjects: Project[] = [
  {
    title: "Boxed Forests",
    slug: "boxed-forests",
    type: "climate blog website",
    brief:
      "A climate blog about cities, culture and policy, with a full-screen forest hero and a calm layout made for reading.",
    description:
      "Boxed Forests is a climate blog with essays on how cities, culture and policy shape the way we live with a changing climate. The site needed to give long articles room to breathe, and still have a character of its own.\n\nThe homepage opens on a misty forest photograph with the name set large among the trees. On scroll, it moves up into the header. The rest is quieter: picture cards, a simple articles list, and pages built around the text and photographs.\n\nArticles are simple text files, with an editing screen for writing and adding images, so there is no database to look after. Each one has its own search title, description and sharing image.",
    highlights: [
      "Layered hero, with the title sitting behind a tree in the photograph",
      "Animated title that retypes itself in the header on scroll",
      "Articles page with list and thumbnail views",
      "Editing screen for articles, images and the About page",
      "Contact panel that slides up on any page",
      "Search descriptions, structured data and sharing images for each article",
    ],
    role: "Design and build",
    img: "/projects/bxf1.webp",
    vid: "/Vids/compressed/Box1.mp4",
    url: "https://www.boxedforests.com",
    date: "2026-12-31",
    tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Decap CMS", "Lenis"],
  },
  {
    title: "Daydreamteam",
    slug: "daydreamteam",
    type: "photography portfolio",
    brief:
      "My own photography portfolio. New work goes live by uploading a folder of images, without touching code.",
    description:
      "Daydreamteam is where I publish my own photography, so it doubles as a test bed for how I like to present visual work: large images, little clutter and nothing between the viewer and the photographs.\n\nEach project is a folder of images in cloud storage with a short description file alongside it. The site reads those folders, so adding or reordering a series is an upload rather than a code change, and a secure refresh link clears the cache straight afterwards.",
    highlights: [
      "Projects built automatically from cloud image folders",
      "Optional description file per project",
      "On-demand cache refresh after uploads",
      "Generated sitemap, robots.txt and social sharing tags",
    ],
    role: "Photography, design and build",
    img: "/projects/ddt2.webp",
    vid: "/Vids/compressed/Ddt2.mp4",
    url: "https://daydreamteam.co.uk",
    date: "2026-11-25",
    tech: ["Next.js 16", "TypeScript", "Vercel Blob"],
    featured: 5,
  },
  {
    title: "NAS",
    slug: "nas",
    type: "Shopify storefront",
    brief:
      "A Shopify storefront for a fashion label, with my own front end, customer accounts and a homepage the client runs from Shopify.",
    description:
      "NAS is a fashion label with a small, carefully chosen catalogue. They wanted a storefront that felt more like an editorial site than a standard Shopify theme, while keeping Shopify for products, stock and checkout.\n\nI built a custom Next.js front end on the Shopify Storefront API. Colour swatches, collections and an outfits section show each complete look and link to the individual pieces. The homepage hero carousel, editorial feature and collections are all edited in Shopify Admin, so the team never needs a separate CMS. Shoppers sign in with an emailed code and manage orders, addresses and returns without leaving the site.\n\nThe store is built ahead of the brand's launch; a separate coming-soon site is live in the meantime.",
    highlights: [
      "Custom storefront on the Shopify Storefront API",
      "Colour variant swatches and an outfits section linking each piece",
      "Hero carousel (image or video) and editorial blocks edited in Shopify Admin",
      "On-site customer accounts: orders, addresses and returns",
      "Shopify-hosted checkout and webhook-driven cache refresh",
      "Separate coming-soon site for the pre-launch period",
    ],
    role: "Design and build of the storefront and coming-soon site",
    img: "/projects/nas1.webp",
    url: "https://nas.studio",
    status: "Brand launching soon",
    date: "2026-11-26",
    tech: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS 4",
      "Shopify Storefront API",
      "Shopify Customer Account API",
    ],
  },
  {
    title: "Dun Caan Holidays",
    slug: "duncaan-holidays",
    type: "holiday let booking website",
    brief:
      "A booking site for holiday accommodation on the Isle of Skye, with direct booking built in and an admin area where the owners can run everything themselves.",
    description:
      "Dun Caan Holidays runs holiday accommodation on the Isle of Skye. The owners wanted guests to book direct rather than relying only on booking platforms, and to stop depending on a developer for every change to their site.\n\nThe site has a page for each property, grouped room listings and a booking system with Stripe payments, built in and ready to switch on. For now, at the owners' request, guests send booking requests through a form. Bookings stay in sync with their Beds24 channel manager. Behind a secure login, the owners edit every section of the site, upload and reorder photos, set prices, and view or cancel bookings from a dashboard.",
    highlights: [
      "Stripe booking system, ready to switch on without code changes",
      "Beds24 sync, so bookings match the channel manager",
      "Admin area for content, photos, prices and site settings",
      "Booking dashboard with cancellations",
      "Rich-text editing for property, room and host sections",
      "Contact form emails and a sitemap built from live properties",
    ],
    role: "Design and build, including the booking system and admin area",
    img: "/projects/Dch.webp",
    vid: "/Vids/compressed/Dch.mp4",
    url: "https://www.duncaanholidays.com",
    date: "2026-10-03",
    tech: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS 4",
      "Prisma",
      "PostgreSQL",
      "NextAuth",
      "Stripe",
      "Beds24",
      "Cloudinary",
      "Resend",
    ],
    featured: 3,
  },
  {
    title: "Anna Maia Art",
    slug: "anna-maia-art",
    type: "artist shop website",
    brief:
      "A shop and portfolio for an artist, with payments paid straight into her own Stripe account and an admin area to run it all herself.",
    description:
      "Anna Maia sells original artwork and prints. She needed a shop that showed the work beautifully and that she could run without help: adding new pieces, keeping stock right and following up orders.\n\nVisitors browse by category, open pieces in a swipeable viewer and pay through an embedded Stripe checkout. Payments go straight to Anna's own Stripe account. Stock is held as soon as checkout starts and released if a payment is cancelled, so nothing sells twice. Her admin area handles products, images, orders and the homepage and about text, and she gets an email for every sale.",
    highlights: [
      "Gallery with categories, filters and a swipeable photo viewer",
      "Embedded Stripe checkout, paid directly into the artist's own account",
      "Stock held during checkout and restored on cancellation",
      "Shipping recalculated by destination country",
      "Admin area for products, images, orders and page content",
      "Order notification emails",
    ],
    role: "Design and build",
    img: "/projects/ana1.webp",
    vid: "/Vids/compressed/Ana3.mp4",
    url: "https://annamaiaart.com",
    date: "2026-06-25",
    tech: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS 4",
      "Framer Motion",
      "Supabase",
      "Stripe Connect",
      "Resend",
    ],
    featured: 1,
  },
  {
    title: "John Sloan Pottery",
    slug: "john-sloan-pottery",
    type: "pottery shop website",
    brief:
      "An online shop for a potter, with a custom mug builder and stock kept in sync with his Etsy shop.",
    description:
      "John Sloan already sells on Etsy and wanted a shop of his own without having to keep two sets of stock up to date.\n\nThe site syncs with Etsy, so stock matches across both shops. Customers browse the collection, design their own mug by choosing shape, glaze and colour, and pay through an embedded Stripe checkout. From his admin area John manages products, images, the mug builder options, orders and page content.",
    highlights: [
      "Custom mug builder: shape, glaze and colour",
      "Etsy integration, so stock stays in sync across both shops",
      "Embedded Stripe checkout with stock held during payment",
      "Admin area for products, mug options, orders and page content",
      "Gallery with filters and a swipeable photo viewer",
    ],
    role: "Design and build",
    img: "/projects/jsp1.webp",
    vid: "/Vids/compressed/Jsp1.mp4",
    // Live link hidden until the client has added their product images
    // url: "https://john-sloan-pottery.vercel.app/",
    status: "Built, launching soon",
    date: "2026-04-21",
    tech: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS 4",
      "Framer Motion",
      "Supabase",
      "Stripe",
      "Resend",
      "Etsy API",
    ],
  },
  {
    title: "Hillside House",
    slug: "hillside-house",
    type: "holiday home website",
    brief:
      "A website for a holiday home in Elgol on the Isle of Skye, with live Google reviews and booking through Airbnb.",
    description:
      "Hillside House is a holiday home in Elgol on the Isle of Skye, looking out over the Cuillin. The owners wanted a site of their own that does justice to the house and its setting, instead of relying only on a listing page.\n\nThe site shows the house, each room and the area around it, and pulls in the latest Google reviews so guests see real feedback. Booking links go straight to the Airbnb listing the owners already manage.",
    highlights: [
      "Live Google reviews, with review structured data for search",
      "Rooms page and a guide to the setting",
      "Booking links to the existing Airbnb listing",
      "Smooth scrolling and a mobile-first layout",
    ],
    role: "Design and build",
    img: "/projects/hls.webp",
    vid: "/Vids/compressed/Hls.mp4",
    url: "https://hillsidehouseelgol.com",
    date: "2025-12-01",
    tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Lenis", "Google Reviews"],
  },
  {
    title: "Shopify Kiosk QR",
    slug: "shopify-kiosk",
    type: "Shopify kiosk with QR checkout",
    brief:
      "A kiosk mode for a university's Shopify shop: customers browse on an in-store screen, then scan a QR code to pay on their own phone.",
    description:
      "A university merchandise shop wanted an in-store screen where customers could browse the range, without the screen ever taking payments or exposing accounts.\n\nI added a kiosk mode to their Shopify theme. On the kiosk, customers can search, open products and fill a basket. At checkout a QR code appears instead, and scanning it moves the basket to the customer's own phone to pay. Account, contact, checkout and express-payment links are blocked on the kiosk, and the basket clears after a set time without use. Staff configure everything in the Shopify theme editor.\n\nI also packaged it as an install kit, so the same kiosk can be added to other Horizon themes.",
    highlights: [
      "QR handoff: the basket moves to the shopper's phone for checkout",
      "Account, contact and payment routes locked on the kiosk",
      "Inactivity timer that clears the basket",
      "Optional lock to a single collection or landing page",
      "Configured from the Shopify theme editor",
      "Reusable install kit for other Horizon themes",
    ],
    role: "Development of the kiosk feature and install kit",
    img: "/projects/kio1.webp",
    vid: "/Vids/compressed/Kio.mp4",
    url: "https://merch.herts.ac.uk",
    date: "2025-10-05",
    tech: ["Shopify Liquid", "JavaScript", "Horizon theme"],
    featured: 4,
  },
  {
    title: "Cioch",
    slug: "cioch",
    type: "outdoor clothing website",
    brief:
      "A new website for an established Scottish outdoor clothing brand, replacing their site from the early 2000s.",
    description:
      "Cioch makes outdoor clothing in Scotland, both made to measure and ready to wear. Their website dated from the early 2000s. The new one needed to explain both ways of ordering, and to cover the detail customers ask about, such as materials, sizing and aftercare.\n\nThe new site has product pages, separate Perfect Fit (made to measure) and Off The Peg ordering routes, a gallery, and guide pages on materials, sizes, aftercare and reproofing.",
    highlights: [
      "Product catalogue and detailed product pages",
      "Separate Perfect Fit and Off The Peg ordering routes",
      "Guide pages on materials, sizing, aftercare and reproofing",
      "Image gallery and a responsive layout",
    ],
    role: "Design and build",
    img: "/projects/cio1.webp",
    vid: "/Vids/compressed/Cio.mp4",
    url: "https://cioch-direct.co.uk",
    date: "2025-05-13",
    tech: ["Next.js 16", "TypeScript", "Lenis"],
    featured: 2,
  },

  // Archived: hidden from the site, kept for reference.
  {
    title: "No Grout About It",
    slug: "no-grout-about-it",
    type: "tiling business website",
    brief: "A website refresh for a tiling business.",
    description: "A website refresh for a tiling company, with content managed in Sanity CMS.",
    highlights: [],
    role: "Design and build",
    img: "/projects/gro1.webp",
    vid: "/Vids/compressed/Gro.mp4",
    url: "https://nogroutaboutit.netlify.app",
    date: "2025-09-09",
    tech: ["Next.js", "Sanity CMS"],
    archived: true,
  },
  {
    title: "Profile v.1",
    slug: "profile-v1",
    type: "personal portfolio",
    brief: "My first personal portfolio, in plain HTML, CSS and JavaScript.",
    description: "A lightweight personal portfolio built with plain HTML, CSS and JavaScript.",
    highlights: [],
    role: "Design and build",
    img: "/projects/prof1.webp",
    vid: "/Vids/compressed/Pro.mp4",
    url: "https://lpscrim.netlify.app",
    date: "2024-01-20",
    tech: ["HTML", "CSS", "JS"],
    archived: true,
  },
  {
    title: "Lampman",
    slug: "lampman",
    type: "antiques shop website",
    brief: "An online shop for an antique lighting business.",
    description: "An online shop for an antique lighting business, with Stripe payments.",
    highlights: [],
    role: "Design and build",
    img: "/projects/lmp1.webp",
    vid: "/Vids/compressed/Lmp.mp4",
    url: "https://lampman.netlify.app",
    date: "2023-06-06",
    tech: ["Next.js", "Stripe API"],
    archived: true,
  },
];

/** Live projects, newest first. Used by the projects page, project pages and sitemap. */
const projects = allProjects
  .filter((p) => !p.archived)
  .sort((a, b) => b.date.localeCompare(a.date));

/** Homepage projects, strongest first. */
export const featuredProjects = projects
  .filter((p) => p.featured !== undefined)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

export default projects;
