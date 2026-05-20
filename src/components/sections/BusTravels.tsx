import { Search, MapPin, Clock, ShieldCheck, Snowflake, Bed, Armchair, Bus } from "lucide-react";
import busExt from "@/assets/bus-exterior.jpg";

const cities = ["Hyderabad", "Vijayawada", "Tirupati", "Bangalore", "Chennai", "Visakhapatnam"];

const routes = [
  { from: "Hyderabad", to: "Vijayawada", duration: "5h 30m", type: "AC Seater", price: "₹499" },
  { from: "Hyderabad", to: "Tirupati", duration: "10h 00m", type: "AC Sleeper", price: "₹899" },
  { from: "Hyderabad", to: "Bangalore", duration: "9h 15m", type: "AC Sleeper", price: "₹1,099" },
  { from: "Hyderabad", to: "Chennai", duration: "11h 45m", type: "AC Sleeper", price: "₹1,199" },
];

const fleet = [
  { icon: Snowflake, label: "AC Coach" },
  { icon: Bed, label: "Sleeper" },
  { icon: Bus, label: "Semi-Sleeper" },
  { icon: Armchair, label: "Seater" },
];

export function BusTravels() {
  return (
    <section id="bus-travels" className="relative overflow-hidden bg-cream-deep py-20 sm:py-28 border-b border-border/30">
      <div className="absolute inset-0 -z-10 opacity-[0.04]" style={{ backgroundImage: `url(${busExt})`, backgroundSize: "cover" }} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Bus Travels</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl text-obsidian">Reliable Bus Travel</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Book your intercity journey with SOLIGI Travels — safe, comfortable, on-time.
          </p>
        </div>

        {/* Search bar */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="reveal mt-10 grid gap-4 rounded-2xl border-t-4 border-t-primary border-x border-b border-border bg-card p-6 shadow-warm sm:grid-cols-2 lg:grid-cols-5"
        >
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">From</span>
            <select className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none">
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">To</span>
            <select defaultValue="Vijayawada" className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none">
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Date</span>
            <input type="date" className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Seats</span>
            <input type="number" min={1} max={10} defaultValue={1} className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
          </label>
          <button className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-warm transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-primary">
            <Search className="h-4 w-4" /> Search Buses
          </button>
        </form>

        {/* Popular routes */}
        <div className="mt-16">
          <h3 className="reveal font-display text-2xl font-bold text-obsidian">Popular routes</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {routes.map((r, i) => (
              <div
                key={`${r.from}-${r.to}`}
                className={`reveal flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-primary ${
                  r.type.includes("Sleeper") ? "border-l-4 border-l-secondary" : "border-l-4 border-l-primary"
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div>
                  <div className="flex items-center gap-2 font-display text-lg font-bold text-obsidian">
                    <MapPin className="h-4 w-4 text-primary" /> {r.from} <span className="text-muted-foreground">→</span> {r.to}
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground font-medium">
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-primary/85" />{r.duration}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      r.type.includes("Sleeper") ? "bg-secondary/10 text-secondary" : "bg-primary/10 text-primary"
                    }`}>{r.type}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">starting from</p>
                  <p className="font-display text-2xl font-extrabold text-primary mt-0.5">{r.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="reveal mt-10 text-center">
            <a href="#contact" className="inline-flex items-center rounded-full border-2 border-primary bg-transparent px-8 py-3.5 text-sm font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-glow-primary">
              View All Routes
            </a>
          </div>
        </div>

        {/* Fleet + safety */}
        <div className="reveal mt-16 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-card lg:col-span-2">
            <h4 className="font-display text-xl font-bold text-obsidian">Our fleet</h4>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {fleet.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 rounded-xl bg-muted/65 p-4 text-center border border-border/40 hover:border-primary/30 transition-all duration-300 group">
                  <Icon className="h-7 w-7 text-primary transition-transform duration-300 group-hover:scale-110" />
                  <span className="text-sm font-semibold text-foreground/90">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-2xl bg-gradient-to-br from-secondary to-obsidian p-6 text-white shadow-card border border-secondary/20 hover:shadow-glow-secondary transition-all duration-300">
            <ShieldCheck className="h-8 w-8 text-gold" />
            <h4 className="mt-3 font-display text-xl font-bold">Travel with confidence</h4>
            <p className="mt-2 text-sm text-white/90 leading-relaxed font-medium">
              GPS tracked · Experienced drivers · On-time guarantee
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
