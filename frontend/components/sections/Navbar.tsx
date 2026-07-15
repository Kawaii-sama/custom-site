"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";

const LINKS = [
  { href: "#vision", label: "Vision" },
  { href: "#products", label: "Products" },
  { href: "#stack", label: "Architecture" },
  { href: "#blog", label: "Insights" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-ink-900/70 border-b border-black/5 dark:border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-3.5 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 font-display font-bold text-lg">
          <span className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center p-1.5 shrink-0">
            <Image src="/logo.png" alt="AI47Labs" width={28} height={28} />
          </span>
          AI47Labs
        </a>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-500 hover:text-ink-700 dark:hover:text-ink-50 transition-colors relative group"
            >
              {l.label}
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blush-500 rounded-full transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button className="hidden md:inline-flex" onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}>
            Book a call
          </Button>
          <button
            aria-label="Menu"
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden flex flex-col px-6 pb-4 bg-white/90 dark:bg-ink-900/90 border-b border-black/5 dark:border-white/5">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 border-b border-black/5 dark:border-white/5 font-medium"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
