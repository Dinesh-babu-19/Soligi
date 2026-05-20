import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Restaurant } from "@/components/sections/Restaurant";
import { Lodge } from "@/components/sections/Lodge";
import { BusTravels } from "@/components/sections/BusTravels";
import { WhyUs } from "@/components/sections/WhyUs";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SOLIGI — Pure Veg Restaurant, Lodge & Bus Travels" },
      {
        name: "description",
        content:
          "SOLIGI offers a 100% pure vegetarian restaurant, comfortable lodge rooms, and reliable intercity bus travels. Where every journey feels like home.",
      },
      { property: "og:title", content: "SOLIGI — Where Every Journey Feels Like Home" },
      {
        property: "og:description",
        content: "Pure veg dining, comfortable stay, and reliable bus travel — all under one roof.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Restaurant />
        <Lodge />
        <BusTravels />
        <WhyUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
