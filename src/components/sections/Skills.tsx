"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { skillGroups, techLogos } from "@/data/skills";

export function Skills() {
  return (
    <Section id="skills">
      <Container>
        <Reveal>
          <p className="text-xs font-mono uppercase tracking-widest text-accent">Skills</p>
          <h2 className="mt-3 font-display font-bold tracking-tight text-[clamp(2rem,4vw,3.25rem)] leading-tight max-w-2xl">
            Tools and technologies I use daily.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {skillGroups.map((g) => (
            <Reveal key={g.title}>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-display font-semibold text-lg">{g.title}</h3>
                <div className="mt-5 space-y-4">
                  {g.items.map((s) => (
                    <div key={s.name}>
                      <div className="flex justify-between text-sm">
                        <span className="text-text">{s.name}</span>
                        <span className="font-mono text-text-dim">{s.level}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-bg-elev overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap gap-2 justify-center">
            {techLogos.map((t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-full border border-border bg-surface text-sm text-text-muted hover:text-accent hover:border-accent transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
