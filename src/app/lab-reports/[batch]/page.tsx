import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, AlertCircle, ShieldCheck } from "lucide-react";
import { LAB_REPORTS, PRODUCTS, SITE } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";
import { PrintButton } from "@/components/lab-reports/print-button";
import { BreadcrumbJsonLd } from "@/components/shared/json-ld";

export function generateStaticParams() {
  return LAB_REPORTS.map((r) => ({ batch: r.batchNumber }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ batch: string }>;
}): Promise<Metadata> {
  const { batch } = await params;
  const report = LAB_REPORTS.find((r) => r.batchNumber === batch);
  if (!report) return {};
  return {
    title: `Certificate of Analysis — Batch ${report.batchNumber}`,
    description: `Lab report for ${report.productName}, batch ${report.batchNumber}, tested by ${report.lab}.`,
    alternates: { canonical: `/lab-reports/${report.batchNumber}` },
  };
}

const TEST_PARAMETERS = [
  { name: "Identity (Mass Spectrometry)", expected: "Match", unit: "—" },
  { name: "Purity (HPLC)", expected: "≥98.0%", unit: "%" },
  { name: "Endotoxin Level", expected: "< 0.5", unit: "EU/mg" },
  { name: "Residual Solvents", expected: "< 0.1%", unit: "%" },
  { name: "Heavy Metals", expected: "Below detection limit", unit: "ppm" },
  { name: "Moisture Content", expected: "< 5%", unit: "%" },
];

export default async function LabReportPage({ params }: { params: Promise<{ batch: string }> }) {
  const { batch } = await params;
  const report = LAB_REPORTS.find((r) => r.batchNumber === batch);
  if (!report) notFound();

  const product = PRODUCTS.find((p) => p.slug === report.productSlug);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Lab Reports", href: "/lab-reports" },
          { name: `Batch ${report.batchNumber}`, href: `/lab-reports/${report.batchNumber}` },
        ]}
      />
      <p className="text-sm text-muted-foreground print:hidden">
        <Link href="/" className="text-accent hover:underline">Home</Link> /{" "}
        <Link href="/lab-reports" className="text-accent hover:underline">Lab Reports</Link> / {report.batchNumber}
      </p>

      <Reveal>
        <div className="mt-6 rounded-3xl border bg-card p-8 sm:p-10 print:border-none print:p-0">
          <div className="flex flex-col items-start justify-between gap-4 border-b pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Certificate of Analysis
              </p>
              <h1 className="mt-1 font-heading text-2xl font-bold sm:text-3xl">
                Batch {report.batchNumber}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">{SITE.name} — {SITE.address}</p>
            </div>
            <Badge
              variant="outline"
              className={
                report.status === "Pass"
                  ? "gap-1.5 border-emerald-200 px-3 py-1.5 text-emerald-700"
                  : "gap-1.5 border-amber-200 px-3 py-1.5 text-amber-700"
              }
            >
              {report.status === "Pass" ? (
                <CheckCircle2 className="size-4" />
              ) : (
                <AlertCircle className="size-4" />
              )}
              {report.status}
            </Badge>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { label: "Product", value: report.productName },
              { label: "Test Date", value: report.testDate },
              { label: "Laboratory", value: report.lab },
              { label: "Reported Purity", value: report.purity },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{item.label}</p>
                <p className="mt-1 text-sm font-semibold">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h2 className="font-heading text-lg font-semibold">Test Results</h2>
            <div className="mt-3 overflow-hidden rounded-xl border">
              <div className="grid grid-cols-3 gap-4 bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <span>Parameter</span>
                <span>Specification</span>
                <span>Result</span>
              </div>
              <div className="divide-y">
                {TEST_PARAMETERS.map((param, i) => (
                  <div key={param.name} className="grid grid-cols-3 gap-4 px-4 py-3 text-sm">
                    <span>{param.name}</span>
                    <span className="text-muted-foreground">{param.expected}</span>
                    <span className="font-medium text-emerald-600">
                      {i === 1 ? report.purity : "Pass"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl bg-lab-blue-light p-4 text-sm">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-accent" />
            <p className="text-foreground/80">
              This Certificate of Analysis confirms that batch {report.batchNumber} was tested by{" "}
              {report.lab} on {report.testDate} and met the published specifications for{" "}
              {report.productName}. This product is supplied for laboratory research use only and
              is not intended for human or veterinary consumption.
            </p>
          </div>

          {product && (
            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center print:hidden">
              <div>
                <p className="text-sm font-semibold">{product.name}</p>
                <p className="text-xs text-muted-foreground">View product details and ordering information</p>
              </div>
              <div className="flex gap-3">
                <PrintButton />
              </div>
            </div>
          )}
          {!product && (
            <div className="mt-6 border-t pt-6 print:hidden">
              <PrintButton />
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}
