import { ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero-thali.jpg";

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[92vh] items-center overflow-hidden">
      <img
        src={heroImg}
        alt="Traditional South Indian vegetarian thali served on a banana leaf"
        width={1920}
        height={1080}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 gradient-hero" />
      <div className="absolute inset-0 -z-10 bg-black/30" />

      <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-white animate-[fade-up_0.9s_ease-out_both]">
          <span className="inline-flex items-center rounded-full border border-secondary/20 bg-secondary/85 px-4.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_15px_rgba(22,101,52,0.4)] backdrop-blur-sm">
            🌿 100% Pure Vegetarian
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Pure Veg. Comfortable Stay. <span className="text-gold">Reliable Travel.</span>
          </h1>
          <p className="mt-5 text-lg text-white/85 sm:text-xl font-medium tracking-wide">
            SOLIGI — Your complete hospitality destination. Where every journey feels like home.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#restaurant"
              className="rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-warm transition-all duration-300 hover:scale-105 hover:shadow-glow-primary"
            >
              Explore Menu
            </a>
            <a
              href="#lodge"
              className="rounded-full border-2 border-white/80 bg-transparent px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-secondary hover:border-secondary hover:text-white hover:shadow-glow-secondary"
            >
              Book a Room
            </a>
          </div>
        </div>
      </div>

      <a
        href="#services"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80"
      >
        <ChevronDown className="h-8 w-8 animate-[scroll-bounce_1.8s_ease-in-out_infinite]" />
      </a>
    </section>
  );
}
