import { Instagram } from "lucide-react";
import dosa from "@/assets/food-dosa.jpg";
import biryani from "@/assets/food-biryani.jpg";
import paneer from "@/assets/food-paneer.jpg";
import idli from "@/assets/food-idli.jpg";
import pavbhaji from "@/assets/food-pavbhaji.jpg";
import dessert from "@/assets/food-dessert.jpg";
import room from "@/assets/lodge-room.jpg";
import suite from "@/assets/lodge-suite.jpg";
import restaurant from "@/assets/gallery-restaurant.jpg";
import busExt from "@/assets/bus-exterior.jpg";
import busInt from "@/assets/bus-coach.jpg";
import thali from "@/assets/hero-thali.jpg";

const images = [
  { src: restaurant, alt: "Restaurant interior", span: "row-span-2" },
  { src: biryani, alt: "Veg biryani" },
  { src: room, alt: "Lodge AC room" },
  { src: thali, alt: "Traditional thali", span: "col-span-2" },
  { src: paneer, alt: "Paneer butter masala" },
  { src: busExt, alt: "SOLIGI travels bus" },
  { src: suite, alt: "Family suite" },
  { src: dosa, alt: "Masala dosa" },
  { src: busInt, alt: "Bus interior" },
  { src: idli, alt: "Idli plate" },
  { src: pavbhaji, alt: "Pav bhaji" },
  { src: dessert, alt: "Gulab jamun" },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-cream-deep py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Gallery</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Moments from SOLIGI</h2>
          <p className="mt-4 text-muted-foreground">
            A glimpse of our food, our rooms, and our coaches — captured by our guests and team.
          </p>
        </div>

        <div className="reveal mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((img) => (
            <div
              key={img.alt}
              className={`group relative overflow-hidden rounded-xl shadow-card ${img.span ?? ""}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <p className="absolute bottom-3 left-3 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                {img.alt}
              </p>
            </div>
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-warm transition-transform hover:scale-105"
          >
            <Instagram className="h-4 w-4" /> View More on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
