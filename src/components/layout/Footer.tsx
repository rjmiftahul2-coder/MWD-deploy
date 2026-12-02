import Link from "next/link";
import { Mail } from "lucide-react";
import { Container } from "./Container";

const GithubIcon = (p: { size?: number }) => (
  <svg width={p.size ?? 18} height={p.size ?? 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
const XIcon = (p: { size?: number }) => (
  <svg width={p.size ?? 18} height={p.size ?? 18} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const LinkedinIcon = (p: { size?: number }) => (
  <svg width={p.size ?? 18} height={p.size ?? 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const cols = [
  {
    title: "Navigate",
    links: [
      { href: "#work", label: "Work" },
      { href: "#services", label: "Services" },
      { href: "#about", label: "About" },
      { href: "#process", label: "Process" },
    ],
  },
  {
    title: "More",
    links: [
      { href: "#faq", label: "FAQ" },
      { href: "#contact", label: "Contact" },
      { href: "/projects/aurora-saas-landing", label: "Case study" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-elev">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center h-9 w-9 rounded-lg bg-surface border border-border-strong text-accent font-display font-bold text-sm">
                SX
              </span>
              <span className="font-display font-semibold tracking-tight">
                SYNCHRON <span className="text-text-muted">X</span> MWD
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-text-muted leading-relaxed">
              Modern web development for teams that care about craft, speed, and conversion. Built with
              Next.js, TypeScript, and attention to detail.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: GithubIcon, href: "https://github.com", label: "GitHub" },
                { icon: XIcon, href: "https://twitter.com", label: "X" },
                { icon: LinkedinIcon, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Mail, href: "mailto:hello@synchronx.dev", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid place-items-center h-10 w-10 rounded-full border border-border text-text-muted hover:text-accent hover:border-accent transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="text-xs font-mono uppercase tracking-widest text-text-dim">{c.title}</h3>
              <ul className="mt-4 space-y-2">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-text-muted hover:text-text transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-dim">
          <p>© 2026 SYNCHRON X MWD. All rights reserved.</p>
          <p>Built with Next.js, TypeScript & Tailwind. Deployed on Vercel.</p>
        </div>
      </Container>
    </footer>
  );
}
