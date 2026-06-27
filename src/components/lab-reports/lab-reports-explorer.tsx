"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, FileText, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LAB_REPORTS } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";

export function LabReportsExplorer() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("batch") ?? "");

  const results = useMemo(() => {
    if (!query.trim()) return LAB_REPORTS;
    const q = query.toLowerCase();
    return LAB_REPORTS.filter(
      (r) =>
        r.batchNumber.toLowerCase().includes(q) ||
        r.productName.toLowerCase().includes(q) ||
        r.lab.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by batch number, product, or laboratory..."
          className="h-12 pl-10"
        />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        {results.length} report{results.length !== 1 && "s"} found
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border">
        <div className="hidden grid-cols-[1fr_1fr_1fr_120px_100px_120px] gap-4 border-b bg-surface px-6 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground lg:grid">
          <span>Batch Number</span>
          <span>Product</span>
          <span>Laboratory</span>
          <span>Test Date</span>
          <span>Purity</span>
          <span className="text-right">Report</span>
        </div>
        <div className="divide-y">
          {results.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-muted-foreground">
              No lab reports match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            results.map((report, i) => (
              <Reveal key={`${report.batchNumber}-${i}`} delay={Math.min(i, 6) * 0.04}>
                <div className="grid grid-cols-2 items-center gap-4 px-6 py-4 text-sm lg:grid-cols-[1fr_1fr_1fr_120px_100px_120px]">
                  <div>
                    <p className="font-mono font-semibold">{report.batchNumber}</p>
                    <Badge
                      variant="outline"
                      className={
                        report.status === "Pass"
                          ? "mt-1 gap-1 border-emerald-200 text-emerald-700"
                          : "mt-1 gap-1 border-amber-200 text-amber-700"
                      }
                    >
                      {report.status === "Pass" ? (
                        <CheckCircle2 className="size-3" />
                      ) : (
                        <AlertCircle className="size-3" />
                      )}
                      {report.status}
                    </Badge>
                  </div>
                  <Link href={`/products/${report.productSlug}`} className="hover:text-accent lg:order-none order-3 col-span-2 lg:col-span-1">
                    {report.productName}
                  </Link>
                  <span className="text-muted-foreground hidden lg:inline">{report.lab}</span>
                  <span className="text-muted-foreground hidden lg:inline">{report.testDate}</span>
                  <span className="font-medium hidden lg:inline">{report.purity}</span>
                  <div className="flex justify-end">
                    <Button variant="outline" size="sm" asChild className="group">
                      <Link href={`/lab-reports/${report.batchNumber}`}>
                        <FileText className="size-3.5" />
                        View
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </Reveal>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
