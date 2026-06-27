import type { Metadata } from "next";
import { FlaskConical, ShieldCheck, Globe2, Users } from "lucide-react";
import { LAB_PROCESS_STEPS, WHY_CHOOSE_US, SITE } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { BreadcrumbJsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Prime Labs supplies third-party tested research compounds with full batch traceability. Learn about our quality standards, mission, and team.",
  alternates: { canonical: "/about" },
};

const STATS = [
  { icon: FlaskConical, value: "120+", label: "Batches independently verified" },
  { icon: ShieldCheck, value: "99.2%", label: "Average purity across catalog" },
  { icon: Globe2, value: "14", label: "Countries served" },
  { icon: Users, value: "12,000+", label: "Researchers in our community" },
];

export default function AboutPage() {
  return (
    <div>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} />
      <section className="bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-lab-blue-light px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
              About {SITE.name}
            </span>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
              Built for researchers who need to trust their materials
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {SITE.name} was founded on a simple premise: research is only as reliable as the
              materials behind it. We supply research-grade compounds with independently verified
              purity, full batch traceability, and documentation that holds up to scrutiny.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06} className="text-center">
              <stat.icon className="mx-auto size-6 text-accent" />
              <p className="mt-3 font-heading text-3xl font-bold">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold tracking-tight">Our Mission</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We believe research integrity starts at the source. Too many suppliers in this
              industry rely on vague purity claims and generic, non-batch-specific test reports.
              We built {SITE.name} to do the opposite — every batch we sell is sampled,
              independently tested, and published with a Certificate of Analysis tied to that
              specific batch number.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Our team includes laboratory scientists, quality assurance specialists, and
              logistics experts who understand what researchers need: consistency, documentation,
              and fast, reliable delivery.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border bg-card p-8">
              <h3 className="font-heading text-lg font-semibold">Our Commitments</h3>
              <ul className="mt-4 space-y-4">
                {WHY_CHOOSE_US.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 size-5 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="From Synthesis to Your Lab Bench"
            align="center"
            className="[&_h2]:text-white [&_p]:text-white/60 [&_span]:bg-white/10 [&_span]:text-white"
          />
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {LAB_PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.06}>
                <div className="font-heading text-3xl font-bold text-accent">{step.step}</div>
                <h3 className="mt-2 font-heading text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
