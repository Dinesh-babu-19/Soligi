import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ramesh K.",
    location: "Hyderabad",
    quote: "Best veg food I've had on my journey! The thali was amazing and the staff was very warm.",
  },
  {
    name: "Priya S.",
    location: "Vijayawada",
    quote: "Clean room, great service, and the staff were very helpful. Felt completely at home.",
  },
  {
    name: "Arun M.",
    location: "Bangalore",
    quote: "Comfortable bus, on-time arrival. Will book SOLIGI Travels again for sure!",
  },
];

export function Testimonials() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Testimonials</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">What our guests say</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <figure
              key={r.name}
              className="reveal relative flex flex-col rounded-2xl border border-border bg-card p-7 shadow-card"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Quote className="absolute right-5 top-5 h-10 w-10 text-primary/15" />
              <div className="flex gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 text-foreground/85">"{r.quote}"</blockquote>
              <figcaption className="mt-6 border-t border-dashed border-border pt-4">
                <p className="font-semibold">{r.name}</p>
                <p className="text-sm text-muted-foreground">{r.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
