import { Leaf, BadgeIndianRupee, Home, Headphones } from "lucide-react";

const points = [
  { 
    icon: Leaf, 
    title: "100% Pure Veg", 
    desc: "No non-veg, no cross-contamination — ever.",
    bg: "bg-secondary/10 text-secondary border border-secondary/20",
    border: "hover:border-secondary/30 hover:shadow-glow-secondary"
  },
  { 
    icon: BadgeIndianRupee, 
    title: "Affordable Prices", 
    desc: "Best value for the quality we deliver.",
    bg: "bg-gold/10 text-gold border border-gold/20",
    border: "hover:border-gold/30 hover:shadow-[0_10px_25px_-5px_rgba(217,119,6,0.2)]"
  },
  { 
    icon: Home, 
    title: "All Under One Roof", 
    desc: "Eat, sleep, and travel with SOLIGI.",
    bg: "bg-primary/10 text-primary border border-primary/20",
    border: "hover:border-primary/30 hover:shadow-glow-primary"
  },
  { 
    icon: Headphones, 
    title: "24/7 Support", 
    desc: "Our team is always here to help you.",
    bg: "bg-emerald-600/10 text-emerald-700 border border-emerald-600/20",
    border: "hover:border-emerald-600/30 hover:shadow-[0_10px_25px_-5px_rgba(5,150,105,0.2)]"
  },
];

export function WhyUs() {
  return (
    <section className="bg-cream py-20 sm:py-28 border-b border-border/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Why choose us</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl text-obsidian">Trusted by thousands of travelers</h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {points.map(({ icon: Icon, title, desc, bg, border }, i) => (
            <div
              key={title}
              className={`reveal flex gap-5 rounded-2xl border border-border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-0.5 ${border}`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${bg}`}>
                <Icon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-obsidian">{title}</h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed font-medium">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
