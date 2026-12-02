export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: number;
  role: string;
  client: string;
  stack: string[];
  thumbnail: string;
  hero: string;
  gallery: string[];
  overview: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "aurora-saas-landing",
    title: "Aurora — SaaS Landing",
    tagline: "A high-converting landing page for a B2B analytics SaaS.",
    category: "Landing Page",
    year: 2026,
    role: "Design & Development",
    client: "Aurora Analytics",
    stack: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    hero: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80",
    ],
    overview:
      "Aurora needed a marketing site that explained a complex product in seconds and drove demo requests. We rebuilt their landing experience from scratch with a focus on clarity, speed, and conversion.",
    challenge:
      "The previous site buried the value proposition under jargon and loaded slowly on mobile. Bounce rate was high and demo requests were flat.",
    solution:
      "We restructured the narrative around a single outcome, added an interactive product preview, and shipped a sub-1s LCP with optimized images and code splitting.",
    results: [
      { label: "Conversion rate", value: "+128%" },
      { label: "LCP", value: "0.9s" },
      { label: "Bounce rate", value: "-41%" },
    ],
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    slug: "forge-ecommerce",
    title: "Forge — E-commerce Store",
    tagline: "A fast, mobile-first storefront for a DTC apparel brand.",
    category: "E-commerce",
    year: 2026,
    role: "Full-stack Development",
    client: "Forge Apparel",
    stack: ["Next.js", "Shopify Storefront API", "Tailwind", "Stripe"],
    thumbnail: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
    hero: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&q=80",
    ],
    overview:
      "Forge wanted a storefront that felt premium on mobile and converted browsers into buyers. We built a headless Shopify experience with instant page transitions.",
    challenge:
      "Their old template was slow, generic, and leaked conversions on mobile checkout.",
    solution:
      "Headless Next.js storefront with optimized product media, predictive search, and a one-tap checkout flow.",
    results: [
      { label: "Mobile conversion", value: "+67%" },
      { label: "Page load", value: "1.2s" },
      { label: "Cart abandonment", value: "-23%" },
    ],
    featured: true,
  },
  {
    slug: "pulse-dashboard",
    title: "Pulse — Analytics Dashboard",
    tagline: "A real-time analytics dashboard for a fintech startup.",
    category: "Web App",
    year: 2025,
    role: "Frontend Engineering",
    client: "Pulse Fintech",
    stack: ["React", "TypeScript", "Recharts", "WebSockets"],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    hero: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80",
    gallery: [],
    overview:
      "Pulse needed a dense but readable dashboard surfacing real-time metrics without overwhelming users.",
    challenge:
      "Existing dashboards were cluttered, slow to update, and hard to scan on smaller screens.",
    solution:
      "Component-driven UI with virtualized tables, WebSocket-driven updates, and responsive layout primitives.",
    results: [
      { label: "Render time", value: "-58%" },
      { label: "User satisfaction", value: "4.8/5" },
    ],
    featured: true,
  },
  {
    slug: "north-brand-site",
    title: "North — Brand Website",
    tagline: "An editorial brand site for a design studio.",
    category: "Brand Site",
    year: 2025,
    role: "Design & Development",
    client: "North Studio",
    stack: ["Next.js", "GSAP", "Tailwind", "Sanity CMS"],
    thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    hero: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80",
    gallery: [],
    overview:
      "North wanted an editorial, image-led site that showcased their work with restraint and elegance.",
    challenge: "Their previous site felt templated and didn't reflect their craft.",
    solution: "Custom editorial layout with large imagery, smooth scroll, and a headless CMS for easy updates.",
    results: [{ label: "Inquiries", value: "+92%" }],
    featured: false,
  },
  {
    slug: "trailhead-booking",
    title: "Trailhead — Booking Platform",
    tagline: "A booking platform for outdoor experience operators.",
    category: "Web App",
    year: 2025,
    role: "Full-stack Development",
    client: "Trailhead",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Stripe"],
    thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    hero: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
    gallery: [],
    overview: "Trailhead connects travelers with local outdoor guides. We built the booking and payments core.",
    challenge: "Manual bookings and no online payments limited growth.",
    solution: "End-to-end booking flow with availability, payments, and operator dashboard.",
    results: [
      { label: "Online bookings", value: "+210%" },
      { label: "Ops time saved", value: "15h/wk" },
    ],
    featured: false,
  },
  {
    slug: "signal-marketing-site",
    title: "Signal — Marketing Site",
    tagline: "A performance-first marketing site for a dev tools company.",
    category: "Marketing Site",
    year: 2024,
    role: "Development",
    client: "Signal DevTools",
    stack: ["Astro", "Tailwind", "Cloudflare"],
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80",
    hero: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80",
    gallery: [],
    overview: "Signal needed a blazing-fast docs/marketing hybrid.",
    challenge: "Slow builds and heavy JS hurt SEO and conversions.",
    solution: "Astro islands architecture with zero JS by default and edge deployment.",
    results: [{ label: "Lighthouse", value: "100/100" }],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
export const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
