"use client";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal, Stagger, staggerItem } from "@/components/motion/Reveal";
import { services } from "@/data/services";
import { motion } from "framer-motion";

export function Services() {
  return (
    <Section id="services">
      <Container>
        <Reveal>
          <p className="text-xs font-mono uppercase tracking-widest text-accent">Services</p>
          <h2 className="mt-3 font-display font-bold tracking-tight text-[clamp(2rem,4vw,3.25rem)] leading-tight max-w-2xl">
            What I can build for you.
          </h2>
          <p className="mt-4 max-w-xl text-text-muted">
            End-to-end web work, from a single landing page to a full product. Pick a service or mix them.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                variants={staggerItem}
                className="group rounded-2xl border border-border bg-surface p-6 hover:border-accent/50 transition-colors"
                whileHover={{ y: -4 }}
              >
                <div className="grid place-items-center h-12 w-12 rounded-xl bg-bg-elev border border-border text-accent group-hover:bg-accent group-hover:text-bg transition-colors">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 font-display font-semibold text-lg tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed">{s.description}</p>
                <ul className="mt-5 space-y-1.5">
                  {s.deliverables.map((d) => (
                    <li key={d} className="text-xs text-text-dim flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
