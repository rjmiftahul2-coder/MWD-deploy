"use client";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal, Stagger, staggerItem } from "@/components/motion/Reveal";
import { processSteps } from "@/data/process";
import { motion } from "framer-motion";

export function Process() {
  return (
    <Section id="process" className="bg-bg-elev">
      <Container>
        <Reveal>
          <p className="text-xs font-mono uppercase tracking-widest text-accent">Process</p>
          <h2 className="mt-3 font-display font-bold tracking-tight text-[clamp(2rem,4vw,3.25rem)] leading-tight max-w-2xl">
            How we work together.
          </h2>
          <p className="mt-4 max-w-xl text-text-muted">
            A clear, repeatable process so you always know what&apos;s happening and what&apos;s next.
          </p>
        </Reveal>

        <div className="mt-12 relative">
          <div className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-border" aria-hidden />
          <Stagger className="grid gap-6 lg:grid-cols-5">
            {processSteps.map((s) => (
              <motion.div key={s.n} variants={staggerItem} className="relative">
                <div className="grid place-items-center h-12 w-12 rounded-full border border-accent bg-bg text-accent font-mono text-sm font-medium">
                  {s.n}
                </div>
                <h3 className="mt-5 font-display font-semibold text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed">{s.description}</p>
                <p className="mt-3 text-xs font-mono text-text-dim">→ {s.deliverable}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
