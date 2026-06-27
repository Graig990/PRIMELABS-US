import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsCatalog } from "@/components/products/products-catalog";
import { BreadcrumbJsonLd } from "@/components/shared/json-ld";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: {
    absolute: "Research Grade Peptides for Sale | HPLC-Verified, CoA — Prime Labs",
  },
  description:
    "Buy research-grade peptides for laboratory use — BPC-157, TB-500, Tirzepatide, Retatrutide, CJC-1295 and 20+ more. ≥99% HPLC-verified purity. Certificate of Analysis included with every batch.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Products", href: "/products" }]} />
      <Reveal>
        <p className="text-sm text-muted-foreground">
          <span className="text-accent">Home</span> / Products
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Research Grade Peptides for Sale
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Prime Labs supplies 24+ research-grade peptides and compounds for laboratory use only —
          including BPC-157, TB-500, Tirzepatide, Retatrutide, CJC-1295, Ipamorelin, and GHK-Cu.
          Every batch is independently tested by an accredited third-party laboratory using HPLC
          and mass spectrometry, achieving ≥99% purity. A batch-matched Certificate of Analysis
          (CoA) is included with every order. For in-vitro and laboratory research use only —
          not for human or veterinary consumption.
        </p>
      </Reveal>

      <div className="mt-10">
        <Suspense>
          <ProductsCatalog />
        </Suspense>
      </div>
    </div>
  );
}
