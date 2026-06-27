import { ShieldCheck, Lock, Truck, BadgeCheck, Star } from "lucide-react";
import { TRUST_BAR } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";

const ICONS = [ShieldCheck, Lock, Truck, BadgeCheck, Star];

export function TrustBar() {
  return (
    <section className="border-y bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST_BAR.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal key={item.title} delay={i * 0.05} className="flex items-start gap-3">
                <Icon className="mt-0.5 size-5 shrink-0 text-accent" />
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-white/60">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
