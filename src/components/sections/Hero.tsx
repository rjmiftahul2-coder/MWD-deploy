"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden pt-24">
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
      <div
        className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full blur-3xl opacity-40"
        style={{ background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)" }}
        aria-hidden
      />
      <div
        className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full blur-3xl opacity-30"
        style={{ background: "radial-gradient(circle, var(--accent-glow-2) 0%, transparent 70%)" }}
        aria-hidden
      />

      <Container className="relative z-10">
        <div className="max-w-4xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs font-mono text-text-muted backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Available for new projects — Q1 2027
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-8 font-display font-bold tracking-tight text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.02]">
              I build fast, modern websites
              <br />
              <span className="gradient-text">that convert visitors.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl text-lg md:text-xl text-text-muted leading-relaxed">
              SYNCHRON X MWD is a one-person studio crafting high-performance web experiences for
              startups and brands. Clean code, sharp design, and measurable results — shipped on time.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button href="#work" size="lg">
                View my work <ArrowRight size={18} />
              </Button>
              <Button href="#contact" variant="secondary" size="lg">
                Start a project
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-text-dim font-mono">
              <span>Next.js</span>
              <span>React</span>
              <span>TypeScript</span>
              <span>Tailwind</span>
              <span>Framer Motion</span>
            </div>
          </Reveal>
        </div>
      </Container>

      {!reduce && (
        <div className="hidden lg:block absolute right-10 top-1/3 z-10" aria-hidden>
          <motion.div
            className="rounded-xl border border-border bg-surface/60 backdrop-blur px-4 py-3 text-xs font-mono text-text-muted shadow-lg"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-accent">const</span> ship = () =&gt; deploy();
          </motion.div>
        </div>
      )}

      <motion.a
        href="#work"
        aria-label="Scroll to work"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-dim hover:text-accent transition-colors"
        animate={reduce ? {} : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
