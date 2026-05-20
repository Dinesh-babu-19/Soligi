import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SoligiLogo } from "./SoligiLogo";

const links = [
  { href: "#home", label: "Home" },
  { href: "#restaurant", label: "Restaurant" },
  { href: "#lodge", label: "Lodge" },
  { href: "#bus-travels", label: "Bus Travels" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/90 backdrop-blur-md shadow-card" : "bg-cream/60 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <SoligiLogo />
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative text-sm font-semibold tracking-wide transition-all duration-300 ${
                  active === l.href.slice(1)
                    ? "text-primary"
                    : "text-foreground/80 hover:text-primary"
                }`}
              >
                {l.label}
                {active === l.href.slice(1) && (
                  <span className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-primary to-gold shadow-[0_0_8px_rgba(234,88,12,0.5)]" />
                )}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-warm transition-all duration-300 hover:scale-105 hover:shadow-glow-primary lg:inline-flex"
        >
          Book Now
        </a>
        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-foreground lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-border bg-cream lg:hidden">
          <ul className="space-y-1 px-4 py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-base font-medium text-foreground/90 hover:bg-muted hover:text-primary"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground"
              >
                Book Now
              </a>
            </li>
          </ul>
        </div>
      )}
      <div className="border-t border-primary/10 bg-gradient-to-r from-secondary to-primary text-secondary-foreground">
        <p className="mx-auto max-w-7xl px-4 py-1.5 text-center text-xs font-medium sm:text-sm tracking-wide">
          <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold uppercase mr-2 tracking-wider">✨ Special Today</span>
          Hyderabadi Veg Dum Biryani with Raita &amp; Gulab Jamun — ₹199
        </p>
      </div>
    </header>
  );
}
