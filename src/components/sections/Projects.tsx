"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal, Stagger, staggerItem } from "@/components/motion/Reveal";
import { projects, featuredProjects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollBy = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / (el.clientWidth * 0.85));
    setActive(Math.max(0, Math.min(projects.length - 1, idx)));
  };

  return (
    <Section id="work" className="bg-bg-elev">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-accent">Selected work</p>
            <h2 className="mt-3 font-display font-bold tracking-tight text-[clamp(2rem,4vw,3.25rem)] leading-tight">
              Projects I&apos;m proud of.
            </h2>
            <p className="mt-4 max-w-xl text-text-muted">
              A mix of landing pages, storefronts, and web apps. Each shipped, measured, and iterated.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Previous"
              className="grid place-items-center h-11 w-11 rounded-full border border-border text-text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Next"
              className="grid place-items-center h-11 w-11 rounded-full border border-border text-text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          className="mt-10 flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 scrollbar-thin"
          style={{ scrollbarWidth: "none" }}
        >
          {projects.map((p) => (
            <motion.article
              key={p.slug}
              className="snap-start shrink-0 w-[85%] sm:w-[60%] lg:w-[45%] rounded-2xl border border-border bg-surface overflow-hidden group"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/projects/${p.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.thumbnail}
                    alt={p.title}
                    fill
                    sizes="(max-width:768px) 85vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs font-mono text-text-muted">{p.category}</span>
                    <span className="text-xs font-mono text-text-dim">{p.year}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-semibold text-xl tracking-tight group-hover:text-accent transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-muted line-clamp-2">{p.tagline}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm text-accent">
                    View case study <ArrowUpRight size={16} />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-2">
          {projects.map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === active ? "w-6 bg-accent" : "w-1.5 bg-border-strong"
              )}
            />
          ))}
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 className="font-display font-bold tracking-tight text-2xl md:text-3xl">Selected case studies</h3>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((p) => (
              <motion.article key={p.slug} variants={staggerItem}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="group block rounded-2xl border border-border bg-surface overflow-hidden hover:border-accent/50 transition-colors"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={p.hero}
                      alt={p.title}
                      fill
                      sizes="(max-width:768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-mono text-text-dim">{p.category}</p>
                      <ArrowUpRight size={16} className="text-text-dim group-hover:text-accent transition-colors" />
                    </div>
                    <h4 className="mt-2 font-display font-semibold text-lg tracking-tight group-hover:text-accent transition-colors">
                      {p.title}
                    </h4>
                    <p className="mt-1 text-sm text-text-muted line-clamp-2">{p.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="text-[11px] font-mono px-2 py-0.5 rounded-full border border-border text-text-dim"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
