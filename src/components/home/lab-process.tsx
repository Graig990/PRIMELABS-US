import { LAB_PROCESS_STEPS } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

export function LabProcess() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Quality Control"
          title="Our Five-Stage Lab Verification Process"
          description="Transparency is built into every step — from raw material sourcing to the Certificate of Analysis you can download for any batch."
          align="center"
          className="[&_h2]:text-white [&_p]:text-white/60 [&_span]:bg-white/10 [&_span]:text-white"
        />

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-white/10 lg:block" />
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {LAB_PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.08} className="relative">
                <div className="relative z-10 mb-5 flex size-14 items-center justify-center rounded-full border border-white/20 bg-navy font-heading text-lg font-bold text-accent">
                  {step.step}
                </div>
                <h3 className="font-heading text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
