import { Facebook, Instagram, Youtube, MessageCircle } from "lucide-react";
import { SoligiLogo } from "../SoligiLogo";

const quick = [
  { href: "#home", label: "Home" },
  { href: "#restaurant", label: "Menu" },
  { href: "#lodge", label: "Lodge" },
  { href: "#bus-travels", label: "Bus Travel" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const socials = [
  { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
  { href: "https://youtube.com", icon: Youtube, label: "YouTube" },
  { href: "https://wa.me/919876543210", icon: MessageCircle, label: "WhatsApp" },
];

export function Footer() {
  return (
    <footer className="bg-obsidian text-stone-300 border-t border-secondary/20 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <SoligiLogo className="text-white" />
            <p className="mt-4 max-w-xs text-sm text-stone-400 leading-relaxed font-medium">
              Where every journey feels like home. Pure veg dining, comfortable stays, and reliable travel.
            </p>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold text-white tracking-wide">Quick Links</h4>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {quick.map((q) => (
                <li key={q.href}>
                  <a href={q.href} className="text-sm text-stone-400 hover:text-gold transition-colors duration-250 font-medium">{q.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold text-white tracking-wide">Follow Us</h4>
            <div className="mt-4 flex gap-3">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-stone-200 transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-primary-foreground hover:shadow-glow-primary"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="mt-6 text-sm text-stone-400 font-semibold space-y-1">
              <span className="block">📞 +91 98765 43210</span>
              <span className="block">✉️ info@soligi.in</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs font-semibold text-stone-500 sm:flex-row tracking-wider uppercase">
          <p>© 2026 SOLIGI. All rights reserved.</p>
          <p className="normal-case text-stone-400">
            Made with <span className="text-primary animate-pulse">❤</span> for travelers
          </p>
        </div>
      </div>
    </footer>
  );
}
