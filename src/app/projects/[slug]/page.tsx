import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { projects, getProject } from "@/data/projects";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.tagline,
    openGraph: { title: p.title, description: p.tagline, images: [p.hero] },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <Navbar />
      <main id="main">
        <Section className="pt-24 md:pt-32">
          <Container>
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors"
            >
              <ArrowLeft size={16} /> Back to work
            </Link>

            <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-accent">{project.category}</p>
                <h1 className="mt-3 font-display font-bold tracking-tight text-[clamp(2rem,5vw,4rem)] leading-[1.05]">
                  {project.title}
                </h1>
                <p className="mt-4 text-lg text-text-muted">{project.tagline}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs font-mono text-text-dim">Client</p>
                  <p className="mt-1 text-text">{project.client}</p>
                </div>
                <div>
                  <p className="text-xs font-mono text-text-dim">Role</p>
                  <p className="mt-1 text-text">{project.role}</p>
                </div>
                <div>
                  <p className="text-xs font-mono text-text-dim">Year</p>
                  <p className="mt-1 text-text">{project.year}</p>
                </div>
                <div>
                  <p className="text-xs font-mono text-text-dim">Stack</p>
                  <p className="mt-1 text-text">{project.stack.join(", ")}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 relative aspect-[16/9] rounded-2xl overflow-hidden border border-border">
              <Image
                src={project.hero}
                alt={project.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-accent">Overview</p>
              </div>
              <div className="space-y-10">
                <Reveal>
                  <p className="text-lg text-text leading-relaxed">{project.overview}</p>
                </Reveal>
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="font-display font-semibold text-lg">The challenge</h3>
                    <p className="mt-3 text-text-muted leading-relaxed">{project.challenge}</p>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg">The solution</h3>
                    <p className="mt-3 text-text-muted leading-relaxed">{project.solution}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {project.results.map((r) => (
                    <div key={r.label} className="rounded-xl border border-border bg-surface p-4">
                      <p className="font-display font-bold text-2xl text-accent">{r.value}</p>
                      <p className="mt-1 text-xs text-text-dim">{r.label}</p>
                    </div>
                  ))}
                </div>
                {project.liveUrl && (
                  <Button href={project.liveUrl} external variant="secondary">
                    Visit live site <ExternalLink size={16} />
                  </Button>
                )}
              </div>
            </div>
          </Container>
        </Section>

        {project.gallery.length > 0 && (
          <Section className="bg-bg-elev">
            <Container>
              <h2 className="font-display font-bold tracking-tight text-2xl md:text-3xl">Gallery</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {project.gallery.map((g, i) => (
                  <div key={i} className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border">
                    <Image src={g} alt={`${project.title} screenshot ${i + 1}`} fill sizes="50vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </Container>
          </Section>
        )}

        <Section>
          <Container>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl border border-border bg-surface p-8">
              <div>
                <p className="text-xs font-mono text-text-dim">Next project</p>
                <h3 className="mt-1 font-display font-semibold text-xl">{next.title}</h3>
              </div>
              <Button href={`/projects/${next.slug}`}>
                View case study <ArrowRight size={16} />
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
