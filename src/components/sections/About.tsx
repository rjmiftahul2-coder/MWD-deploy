import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";

const stats = [
  { value: "6+", label: "Years experience" },
  { value: "40+", label: "Projects shipped" },
  { value: "30+", label: "Happy clients" },
  { value: "99", label: "Avg. Lighthouse" },
];

const values = [
  { title: "Craft over shortcuts", body: "Every detail is intentional. No template dumps." },
  { title: "Performance is a feature", body: "Fast loads, smooth motion, small bundles." },
  { title: "Clear communication", body: "Weekly updates, live previews, no surprises." },
];

export function About() {
  return (
    <Section id="about" className="bg-bg-elev">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] max-w-md rounded-2xl overflow-hidden border border-border bg-surface">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                  alt="Portrait of the developer"
                  fill
                  sizes="(max-width:1024px) 100vw, 400px"
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden md:block rounded-2xl border border-border bg-surface p-4 backdrop-blur">
                <p className="text-xs font-mono text-text-dim">Currently</p>
                <p className="mt-1 text-sm font-medium">Building for the web</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-xs font-mono uppercase tracking-widest text-accent">About</p>
              <h2 className="mt-3 font-display font-bold tracking-tight text-[clamp(2rem,4vw,3.25rem)] leading-tight">
                A developer who cares about the details.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-text-muted leading-relaxed">
                I&apos;m the person behind SYNCHRON X MWD. I design and build websites that feel fast,
                look sharp, and convert. I work directly with founders and teams — no account managers,
                no hand-offs.
              </p>
              <p className="mt-4 text-text-muted leading-relaxed">
                My focus is the intersection of engineering and design: accessible markup, predictable
                state, and motion that earns its place. I measure success in Core Web Vitals and client
                outcomes, not just pixels.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-xl border border-border bg-surface p-4">
                    <p className="font-display font-bold text-2xl text-accent">{s.value}</p>
                    <p className="mt-1 text-xs text-text-dim">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 space-y-3">
                {values.map((v) => (
                  <div key={v.title} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <div>
                      <p className="text-sm font-medium">{v.title}</p>
                      <p className="text-sm text-text-muted">{v.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
