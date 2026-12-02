"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Enter a valid email"),
  type: z.string().min(1, "Select a project type"),
  budget: z.string().min(1, "Select a budget"),
  message: z.string().min(10, "Tell me a bit more (10+ chars)"),
});

type FormValues = z.infer<typeof schema>;

const inputCls =
  "w-full rounded-lg border border-border bg-bg-elev px-4 py-3 text-sm text-text placeholder:text-text-dim focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 600));
    const subject = encodeURIComponent(`New project inquiry — ${data.type}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nType: ${data.type}\nBudget: ${data.budget}\n\n${data.message}`
    );
    if (typeof window !== "undefined") {
      window.open(`mailto:hello@synchronx.dev?subject=${subject}&body=${body}`, "_self");
    }
    setSubmitted(true);
    reset();
  };

  return (
    <Section id="contact">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-mono uppercase tracking-widest text-accent">Contact</p>
            <h2 className="mt-3 font-display font-bold tracking-tight text-[clamp(2rem,4vw,3.25rem)] leading-tight">
              Let&apos;s build something great.
            </h2>
            <p className="mt-4 text-text-muted max-w-md">
              Tell me about your project. I&apos;ll reply within 24 hours with next steps and a rough
              estimate.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-text-muted">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent" /> hello@synchronx.dev
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-accent" /> Remote — worldwide
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-accent" /> Mon–Fri, 9am–6pm (UTC+2)
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            {submitted ? (
              <div className="rounded-2xl border border-accent/40 bg-surface p-8 text-center">
                <div className="mx-auto grid place-items-center h-14 w-14 rounded-full bg-accent/10 text-accent">
                  <Mail size={24} />
                </div>
                <h3 className="mt-4 font-display font-semibold text-xl">Message ready</h3>
                <p className="mt-2 text-sm text-text-muted">
                  Your email client should have opened with the details. I&apos;ll get back to you within
                  24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm text-accent hover:underline"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="sr-only">
                      Name
                    </label>
                    <input id="name" placeholder="Your name" className={inputCls} {...register("name")} />
                    {errors.name && <p className="mt-1 text-xs text-danger">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="Email address"
                      className={inputCls}
                      {...register("email")}
                    />
                    {errors.email && <p className="mt-1 text-xs text-danger">{errors.email.message}</p>}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="type" className="sr-only">
                      Project type
                    </label>
                    <select id="type" className={inputCls} {...register("type")} defaultValue="">
                      <option value="" disabled>
                        Project type
                      </option>
                      <option>Landing page</option>
                      <option>Marketing site</option>
                      <option>E-commerce</option>
                      <option>Web app / dashboard</option>
                      <option>Performance audit</option>
                      <option>Other</option>
                    </select>
                    {errors.type && <p className="mt-1 text-xs text-danger">{errors.type.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="budget" className="sr-only">
                      Budget
                    </label>
                    <select id="budget" className={inputCls} {...register("budget")} defaultValue="">
                      <option value="" disabled>
                        Budget range
                      </option>
                      <option>Under $1k</option>
                      <option>$1k – $3k</option>
                      <option>$3k – $7k</option>
                      <option>$7k+</option>
                    </select>
                    {errors.budget && <p className="mt-1 text-xs text-danger">{errors.budget.message}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    className={cn(inputCls, "resize-none")}
                    {...register("message")}
                  />
                  {errors.message && <p className="mt-1 text-xs text-danger">{errors.message.message}</p>}
                </div>
                <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
                  {isSubmitting ? "Sending..." : "Send message"}
                </Button>
              </form>
            )}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
