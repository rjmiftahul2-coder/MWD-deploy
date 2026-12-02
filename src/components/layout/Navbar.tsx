"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "backdrop-blur-md bg-bg/70 border-b border-border" : "bg-transparent"
      )}
    >
      <nav className="container-x flex h-16 items-center justify-between lg:h-20">
        <Link href="/" className="flex items-center gap-2 group" aria-label="SYNCHRON X MWD home">
          <span className="grid place-items-center h-9 w-9 rounded-lg bg-surface border border-border-strong text-accent font-display font-bold text-sm group-hover:border-accent transition-colors">
            SX
          </span>
          <span className="font-display font-semibold tracking-tight text-text hidden sm:inline">
            SYNCHRON <span className="text-text-muted">X</span> MWD
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3 py-2 text-sm text-text-muted hover:text-text transition-colors rounded-md"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button href="#contact" size="sm">
            Start a project
          </Button>
        </div>

        <button
          className="lg:hidden grid place-items-center h-10 w-10 rounded-md text-text"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={cn(
          "lg:hidden fixed inset-0 top-16 bg-bg/95 backdrop-blur-md transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        aria-hidden={!open}
      >
        <ul className="container-x flex flex-col gap-2 py-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-2xl font-display font-semibold text-text hover:text-accent transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <Button href="#contact" onClick={() => setOpen(false)} className="w-full">
              Start a project
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
