import { ShieldCheck, FileSearch, Snowflake, Headset } from "lucide-react";
import { WHY_CHOOSE_US } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

const ICONS = [ShieldCheck, FileSearch, Snowflake, Headset];

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Why Prime Labs"
        title="Built for Researchers Who Demand Proof"
        description="We built Prime Labs around one principle: research is only as good as the materials behind it. Every part of our process reflects that."
        align="center"
      />

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_CHOOSE_US.map((item, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="group h-full rounded-2xl border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-navy/5">
                <div className="flex size-12 items-center justify-center rounded-xl bg-lab-blue-light text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
