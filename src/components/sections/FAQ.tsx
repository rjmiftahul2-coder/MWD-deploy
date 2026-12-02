"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { faqs } from "@/data/faq";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" className="bg-bg-elev">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <p className="text-xs font-mono uppercase tracking-widest text-accent">FAQ</p>
            <h2 className="mt-3 font-display font-bold tracking-tight text-[clamp(2rem,4vw,3.25rem)] leading-tight">
              Questions, answered.
            </h2>
            <p className="mt-4 text-text-muted">
              Still curious? Reach out — I reply within 24 hours.
            </p>
          </Reveal>

          <div className="space-y-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 0.04}>
                  <div className="rounded-xl border border-border bg-surface overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-medium text-text">{f.q}</span>
                      <ChevronDown
                        size={18}
                        className={cn(
                          "text-text-dim transition-transform duration-300 shrink-0",
                          isOpen && "rotate-180 text-accent"
                        )}
                      />
                    </button>
                    <div
                      id={`faq-${i}`}
                      className={cn(
                        "grid transition-all duration-300 ease-out",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm text-text-muted leading-relaxed">{f.a}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
