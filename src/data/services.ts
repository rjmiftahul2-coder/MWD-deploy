import { Code2, Rocket, ShoppingCart, LayoutDashboard, Gauge, Wrench } from "lucide-react";

export const services = [
  {
    icon: Code2,
    title: "Custom Web Development",
    description:
      "Bespoke websites and web apps built with modern stacks. Clean code, fast loads, maintainable.",
    deliverables: ["Next.js / React apps", "TypeScript codebase", "CMS integration", "Deployment & CI"],
  },
  {
    icon: Rocket,
    title: "Landing Pages",
    description:
      "Conversion-focused landing pages that explain your product and drive action in seconds.",
    deliverables: ["Copy & layout", "A/B-ready sections", "Analytics setup", "Sub-1s LCP"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Stores",
    description:
      "Headless storefronts with smooth product discovery and frictionless checkout.",
    deliverables: ["Shopify / Stripe", "Product media", "Search & filters", "Checkout optimization"],
  },
  {
    icon: LayoutDashboard,
    title: "Dashboards & Web Apps",
    description:
      "Data-dense interfaces that stay readable and fast, even at scale.",
    deliverables: ["Component systems", "Real-time data", "Auth & roles", "Responsive layouts"],
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    description:
      "Audit and fix slow sites: images, bundles, rendering, caching, Core Web Vitals.",
    deliverables: ["CWV audit", "Bundle analysis", "Image pipeline", "Caching strategy"],
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description:
      "Ongoing updates, bug fixes, and feature work on a predictable retainer.",
    deliverables: ["Monthly updates", "Priority support", "Monitoring", "Security patches"],
  },
];
