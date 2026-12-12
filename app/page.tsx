import Header from "./components/Layout/Header";
import Hero from "./components/Sections/Home/Hero";
import About from "./components/Sections/Home/About";
import Form from "./components/Layout/Form";
import Footer from "./components/Layout/Footer"
import { preload } from "react-dom";
import { siteUrl } from "./lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#business`,
  name: "Lewis Scrimgeour - Web Design & Development",
  description:
    "Freelance web designer and developer on the Isle of Skye, building online shops, booking sites and portfolios for artists, makers and independent businesses in Scotland, the UK and worldwide.",
  url: siteUrl,
  email: "hello@lewisscrimgeour.com",
  founder: { "@type": "Person", name: "Lewis Scrimgeour" },
  address: {
    "@type": "PostalAddress",
    addressRegion: "Isle of Skye",
    addressCountry: "GB",
  },
  areaServed: [
    { "@type": "Place", name: "Isle of Skye" },
    { "@type": "Place", name: "Scottish Highlands" },
    { "@type": "Country", name: "Scotland" },
    { "@type": "Country", name: "United Kingdom" },
    "Worldwide",
  ],
  knowsAbout: [
    "Web design",
    "Web development",
    "E-commerce websites",
    "Booking websites",
    "Shopify development",
    "SEO",
  ],
  sameAs: [
    "https://github.com/lpscrim",
    "https://www.linkedin.com/in/lewis-scrimgeour-13389b243/",
  ],
};

export default function Home() {
  // The hero's parallax layers are CSS backgrounds, which browsers discover late.
  // Preload the largest layers so the hero (the LCP element) paints sooner.
  preload("/Layered/LayeredL8.webp", { as: "image", fetchPriority: "high" });
  preload("/Layered/LayeredL4.webp", { as: "image", fetchPriority: "high" });

  return (
    <main className="">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="relative min-h-svh w-full">
        <Hero />
      </div>
      <Header />
      <About />
      <div className="z-50 relative  bg-foreground">        
        <Form />
        <Footer />
      </div>
    </main>
  );
}
