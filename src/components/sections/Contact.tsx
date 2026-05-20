import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="bg-cream-deep py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Contact</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl text-obsidian">Reach out to us</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">We'd love to hear from you. Send a message or drop by.</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <form
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="reveal space-y-4 rounded-2xl border-t-4 border-t-primary border-x border-b border-border bg-card p-7 shadow-card sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-foreground/90">Name</span>
                <input required type="text" className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-200" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-foreground/90">Phone</span>
                <input required type="tel" className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-200" />
              </label>
            </div>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-foreground/90">Email</span>
              <input required type="email" className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-200" />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-foreground/90">Service</span>
              <select className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-200">
                <option>Restaurant</option>
                <option>Lodge</option>
                <option>Bus Travels</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-foreground/90">Message</span>
              <textarea required rows={4} className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-200" />
            </label>
            <button className="w-full rounded-full bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-warm transition-all duration-300 hover:scale-[1.01] hover:shadow-glow-primary">
              {submitted ? "✓ Message Sent — We'll Reply Soon" : "Send Message"}
            </button>
          </form>

          {/* Info + map */}
          <div className="reveal space-y-5">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-glow-secondary transition-all duration-300">
              <ul className="space-y-5">
                <li className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary border border-secondary/15">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-obsidian text-sm">Address</p>
                    <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">SOLIGI, NH-65, Main Road,<br />Hyderabad, Telangana — 500001</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-obsidian text-sm">Phone</p>
                    <a href="tel:+919876543210" className="text-sm text-muted-foreground font-semibold hover:text-primary transition-colors mt-0.5 block">+91 98765 43210</a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold border border-gold/15">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-obsidian text-sm">Email</p>
                    <a href="mailto:info@soligi.in" className="text-sm text-muted-foreground font-semibold hover:text-primary transition-colors mt-0.5 block">info@soligi.in</a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary border border-secondary/15">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-obsidian text-sm">Working Hours</p>
                    <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed font-medium">
                      Restaurant: 6 AM – 11 PM<br />
                      Lodge: 24/7<br />
                      Bus Booking: 6 AM – 10 PM
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border shadow-card hover:shadow-glow-secondary transition-all duration-300">
              <iframe
                title="SOLIGI location"
                src="https://www.google.com/maps?q=Hyderabad,Telangana&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
