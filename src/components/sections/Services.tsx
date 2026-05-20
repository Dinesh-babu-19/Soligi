import { UtensilsCrossed, BedDouble, Bus, ArrowRight } from "lucide-react";

const items = [
  {
    icon: UtensilsCrossed,
    title: "Pure Veg Restaurant",
    desc: "Authentic South Indian & North Indian cuisine, prepared fresh daily for family dining.",
    href: "#restaurant",
    borderClass: "border-t-4 border-t-primary",
    glowClass: "hover:shadow-glow-primary",
  },
  {
    icon: BedDouble,
    title: "Comfortable Lodge",
    desc: "AC & non-AC rooms with 24/7 hot water, housekeeping, and complimentary WiFi.",
    href: "#lodge",
    borderClass: "border-t-4 border-t-secondary",
    glowClass: "hover:shadow-glow-secondary",
  },
  {
    icon: Bus,
    title: "Bus Travels",
    desc: "Intercity routes with AC & sleeper coaches, easy online booking and group discounts.",
    href: "#bus-travels",
    borderClass: "border-t-4 border-t-gold",
    glowClass: "hover:shadow-[0_10px_25px_-5px_rgba(217,119,6,0.25)]",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-cream py-20 sm:py-28 border-b border-border/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">What we offer</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Three services, one trusted brand</h2>
          <p className="mt-4 text-muted-foreground">
            Everything a traveler needs — wholesome food, a restful room, and safe travel — all under one warm roof.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, desc, href, borderClass, glowClass }, i) => (
            <a
              key={title}
              href={href}
              className={`reveal group relative flex flex-col rounded-2xl border border-border bg-card p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 ${borderClass} ${glowClass}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_0_12px_rgba(234,88,12,0.3)]">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">{title}</h3>
              <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{desc}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">
                Learn More
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
