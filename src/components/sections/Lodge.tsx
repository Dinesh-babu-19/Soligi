import { Wifi, ParkingCircle, UtensilsCrossed, BellRing, Clock, Shirt, Check } from "lucide-react";
import room from "@/assets/lodge-room.jpg";
import suite from "@/assets/lodge-suite.jpg";

const rooms = [
  {
    img: room,
    name: "Standard Room",
    price: "₹799",
    amenities: ["Fan", "TV", "Attached Bath", "Daily Housekeeping"],
  },
  {
    img: room,
    name: "AC Room",
    price: "₹1,299",
    amenities: ["AC", "TV", "Free WiFi", "24/7 Hot Water"],
    featured: true,
  },
  {
    img: suite,
    name: "Family Suite",
    price: "₹1,999",
    amenities: ["AC", "2 Beds", "Mini Fridge", "WiFi + TV"],
  },
];

const amenities = [
  { icon: Wifi, label: "Free WiFi", bg: "bg-secondary/10 text-secondary" },
  { icon: ParkingCircle, label: "Parking", bg: "bg-primary/10 text-primary" },
  { icon: UtensilsCrossed, label: "Restaurant", bg: "bg-gold/10 text-gold" },
  { icon: BellRing, label: "Room Service", bg: "bg-secondary/10 text-secondary" },
  { icon: Clock, label: "24/7 Reception", bg: "bg-primary/10 text-primary" },
  { icon: Shirt, label: "Laundry", bg: "bg-gold/10 text-gold" },
];

export function Lodge() {
  return (
    <section id="lodge" className="bg-cream py-20 sm:py-28 border-b border-border/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Lodge</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl text-obsidian">Stay With Us</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Clean, comfortable, and affordable rooms for solo travelers, couples, and families.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {rooms.map((r, i) => (
            <div
              key={r.name}
              className={`reveal flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-all duration-300 hover:-translate-y-1.5 ${
                r.featured 
                  ? "border-primary shadow-[0_15px_30px_-5px_rgba(234,88,12,0.15)] ring-4 ring-primary/10 hover:shadow-glow-primary" 
                  : "border-border hover:shadow-glow-secondary"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={r.img}
                  alt={r.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                {r.featured && (
                  <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-primary to-gold border border-gold/20 px-3.5 py-1 text-xs font-bold text-primary-foreground shadow-warm">
                    Most Popular
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold text-obsidian">{r.name}</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-lg font-extrabold text-primary">{r.price}</span>
                    <span className="text-xs font-semibold text-muted-foreground">/night</span>
                  </div>
                </div>
                <ul className="mt-5 grid grid-cols-2 gap-2">
                  {r.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-2 text-sm text-foreground/80 font-medium">
                      <Check className="h-4 w-4 text-secondary flex-shrink-0" />
                      {a}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-warm transition-all duration-300 hover:scale-105 hover:shadow-glow-primary"
                >
                  Check Availability
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-16 rounded-3xl border border-border/80 bg-card p-8 shadow-card sm:p-10">
          <h3 className="text-center font-display text-2xl font-bold text-obsidian">Amenities included</h3>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {amenities.map(({ icon: Icon, label, bg }) => (
              <div key={label} className="flex flex-col items-center gap-3 text-center group">
                <div className={`flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 ${bg}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-semibold text-foreground/90">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
