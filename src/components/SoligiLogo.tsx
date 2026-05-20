import { Leaf } from "lucide-react";

export function SoligiLogo({ className = "" }: { className?: string }) {
  const hasTextColor = className.includes("text-");
  return (
    <a href="#home" className={`flex items-center gap-1 font-display text-2xl font-bold tracking-tight ${hasTextColor ? "" : "text-primary"} ${className}`}>
      <span>S</span>
      <span className="relative inline-flex items-center justify-center">
        <span>O</span>
        <Leaf
          aria-hidden
          className="absolute inset-0 m-auto h-3 w-3 -rotate-12 text-secondary"
          strokeWidth={2.5}
        />
      </span>
      <span>LIGI</span>
    </a>
  );
}
