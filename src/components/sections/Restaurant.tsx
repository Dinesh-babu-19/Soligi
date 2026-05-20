import { Coffee, Soup, Sandwich, Utensils } from "lucide-react";
import dosa from "@/assets/food-dosa.jpg";
import biryani from "@/assets/food-biryani.jpg";
import paneer from "@/assets/food-paneer.jpg";
import idli from "@/assets/food-idli.jpg";
import pavbhaji from "@/assets/food-pavbhaji.jpg";
import dessert from "@/assets/food-dessert.jpg";

const categories = [
  {
    icon: Coffee,
    title: "Breakfast",
    items: [
      ["Idli (2 pcs)", "₹50"],
      ["Medu Vada", "₹60"],
      ["Masala Dosa", "₹90"],
      ["Upma", "₹70"],
      ["Poha", "₹60"],
    ],
  },
  {
    icon: Utensils,
    title: "Lunch",
    items: [
      ["South Thali", "₹160"],
      ["North Thali", "₹180"],
      ["Veg Biryani", "₹150"],
      ["Dal Tadka", "₹120"],
      ["Paneer Butter Masala", "₹180"],
    ],
  },
  {
    icon: Sandwich,
    title: "Snacks",
    items: [
      ["Samosa (2)", "₹40"],
      ["Bhel Puri", "₹60"],
      ["Pav Bhaji", "₹110"],
      ["Vada Pav", "₹50"],
      ["Masala Chai", "₹25"],
    ],
  },
  {
    icon: Soup,
    title: "Dinner",
    items: [
      ["Roti (2 pcs)", "₹40"],
      ["Mixed Sabzi", "₹130"],
      ["Khichdi Special", "₹120"],
      ["Sweet Corn Soup", "₹90"],
      ["Gulab Jamun (2)", "₹50"],
    ],
  },
];

const gallery = [
  { src: dosa, alt: "Crispy masala dosa" },
  { src: biryani, alt: "Vegetable biryani in copper handi" },
  { src: paneer, alt: "Paneer butter masala with naan" },
  { src: idli, alt: "Idli with sambar on banana leaf" },
  { src: pavbhaji, alt: "Mumbai-style pav bhaji" },
  { src: dessert, alt: "Gulab jamun dessert" },
];

export function Restaurant() {
  return (
    <section id="restaurant" className="bg-cream-deep py-20 sm:py-28 border-b border-border/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Restaurant</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl text-obsidian">Pure Vegetarian Cuisine</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We serve 100% vegetarian food prepared fresh every day using traditional recipes — with no onion-garlic
            options available on request.
          </p>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/10 px-4.5 py-1.5 text-xs font-bold uppercase tracking-wider text-secondary shadow-[0_2px_10px_rgba(22,101,52,0.05)]">
            🌱 Jain-friendly options available
          </span>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(({ icon: Icon, title, items }, i) => (
            <div
              key={title}
              className="reveal rounded-2xl border-t-4 border-t-secondary border-x border-b border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-secondary"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-obsidian">{title}</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {items.map(([name, price]) => (
                  <li key={name} className="flex items-baseline justify-between gap-3 border-b border-dashed border-primary/20 pb-2 last:border-0">
                    <span className="text-sm font-medium text-foreground/85">{name}</span>
                    <span className="text-sm font-bold text-primary">{price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-warm transition-all duration-300 hover:scale-105 hover:shadow-glow-primary"
          >
            View Full Menu
          </a>
        </div>

        <div className="reveal mt-16">
          <h3 className="mb-6 text-center font-display text-2xl font-bold text-obsidian">From our kitchen</h3>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
            {gallery.map((g) => (
              <div
                key={g.alt}
                className="relative aspect-square w-64 flex-shrink-0 snap-start overflow-hidden rounded-2xl border border-border/80 shadow-card transition-all duration-300 hover:shadow-glow-primary"
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
