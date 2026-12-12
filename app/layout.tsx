import type { Metadata } from "next";
import "./globals.css";
import LenisScroll from "./components/Functions/LenisScroll";
import { Analytics } from "@vercel/analytics/next";
import { siteUrl } from "./lib/site";




const title = "Lewis Scrimgeour | Web Designer & Developer, Isle of Skye";
const description =
  "Freelance web designer on the Isle of Skye, building online shops, booking sites and portfolios for artists, makers and independent businesses worldwide.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "web designer",
    "web design",
    "web development",
    "web developer",
    "freelance web developer",
    "web designer Isle of Skye",
    "web design Scotland",
    "web developer Scotland",
    "website design for artists",
    "online shop website",
    "holiday let website",
    "Shopify developer Scotland",
  ],
  authors: [{ name: "Lewis Scrimgeour", url: siteUrl }],
  creator: "Lewis Scrimgeour",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  
  icons: [
    { rel: "icon", url: "/favicon.ico" },
    { rel: "icon", type: "image/png", sizes: "32x32", url: "/favicon-32x32.png" },
    { rel: "icon", type: "image/png", sizes: "16x16", url: "/favicon-16x16.png" },
    { rel: "apple-touch-icon", sizes: "180x180", url: "/apple-touch-icon.png" },
    { rel: "icon", type: "image/png", sizes: "192x192", url: "/android-chrome-192x192.png" },
    { rel: "icon", type: "image/png", sizes: "512x512", url: "/android-chrome-512x512.png" },
  ],
  
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Lewis Scrimgeour Portfolio",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  
  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-black">
      <body
        className="bg-foreground overflow-x-hidden antialiased flex flex-col min-h-screen"
      >
        <LenisScroll />
        <div className="flex-1 flex flex-col bg-foreground/5">{children}</div>
        <Analytics />
      </body>
    </html>
  );
}
