import { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldCheck, FlaskConical, FileSearch } from "lucide-react";
import { LabReportsExplorer } from "@/components/lab-reports/lab-reports-explorer";
import { Reveal } from "@/components/shared/reveal";
import { BreadcrumbJsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Lab Reports & Certificates of Analysis",
  description:
    "Search our database of independently verified lab reports. Every batch is tested for purity and identity, with downloadable Certificates of Analysis.",
  alternates: { canonical: "/lab-reports" },
};

export default function LabReportsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Lab Reports", href: "/lab-reports" }]} />
      <Reveal>
        <p className="text-sm text-muted-foreground">
          <span className="text-accent">Home</span> / Lab Reports
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Lab Reports &amp; Batch Verification
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Every product we sell is independently tested by accredited laboratories. Search by
          batch number, product name, or laboratory to view and download the matching
          Certificate of Analysis.
        </p>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, title: "Accredited Labs", desc: "All testing performed by independent, accredited facilities." },
          { icon: FlaskConical, title: "HPLC & Mass Spec", desc: "Purity and identity verified via chromatography and mass spectrometry." },
          { icon: FileSearch, title: "Full Traceability", desc: "Every CoA is linked to a specific batch number for audit trails." },
        ].map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06} className="flex items-start gap-3 rounded-2xl border bg-card p-5">
            <item.icon className="mt-0.5 size-5 shrink-0 text-accent" />
            <div>
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10">
        <Suspense>
          <LabReportsExplorer />
        </Suspense>
      </div>
    </div>
  );
}
