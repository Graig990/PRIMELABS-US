import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, FlaskConical, Download, FileCheck2, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { ProductGallery } from "@/components/product/product-gallery";
import { AddToCartPanel } from "@/components/product/add-to-cart-panel";
import { ProductReviews } from "@/components/product/product-reviews";
import { ProductCard } from "@/components/product/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/shared/reveal";
import { ProductJsonLd, BreadcrumbJsonLd } from "@/components/shared/json-ld";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return {};

  const title = `Buy ${product.name} Research Peptide | ≥${product.purity} Purity — Prime Labs`;
  const description = `${product.name} for laboratory research — ≥${product.purity} purity verified by HPLC and mass spectrometry. Certificate of Analysis included. ${product.shortDescription} For in-vitro research use only.`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title,
      description,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 4);
  const frequentlyBought = PRODUCTS.filter((p) => p.slug !== product.slug)
    .slice(0, 2);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <ProductJsonLd product={product} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Products", href: "/products" },
          { name: product.name, href: `/products/${product.slug}` },
        ]}
      />

      <p className="text-sm text-muted-foreground">
        <Link href="/" className="text-accent hover:underline">Home</Link> /{" "}
        <Link href="/products" className="text-accent hover:underline">Products</Link> /{" "}
        <Link href={`/products?category=${encodeURIComponent(product.category)}`} className="text-accent hover:underline">
          {product.category}
        </Link>{" "}
        / {product.name}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <Reveal>
          <ProductGallery images={product.gallery} name={product.name} />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex flex-wrap gap-1.5">
            {product.badges.map((badge) => (
              <Badge key={badge} className="bg-navy text-white hover:bg-navy">
                {badge}
              </Badge>
            ))}
            <Badge variant="outline" className="gap-1">
              <FlaskConical className="size-3" /> {product.purity} Purity
            </Badge>
          </div>

          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-2 flex items-center gap-2 text-sm">
            <div className="flex items-center text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`size-4 ${i < Math.round(product.rating) ? "fill-current" : "fill-none"}`} />
              ))}
            </div>
            <span className="text-muted-foreground">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{product.shortDescription}</p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-heading text-3xl font-bold">${product.price.toFixed(2)}</span>
            {product.compareAtPrice && (
              <span className="text-lg text-muted-foreground line-through">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
            <span className="text-sm text-muted-foreground">{product.size}</span>
          </div>

          <Separator className="my-6" />

          <AddToCartPanel product={product} />

          <div className="mt-6 flex items-center justify-between rounded-xl border bg-surface p-4">
            <div className="flex items-center gap-3">
              <FileCheck2 className="size-5 text-accent" />
              <div>
                <p className="text-sm font-semibold">Batch {product.batchNumber}</p>
                <p className="text-xs text-muted-foreground">Certificate of Analysis available</p>
              </div>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href={`/lab-reports?batch=${product.batchNumber}`}>
                <Download className="size-3.5" />
                CoA
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Description + Specs */}
      <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
        <Reveal>
          <h2 className="font-heading text-2xl font-bold">Product Overview</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>

          <h2 className="mt-10 font-heading text-2xl font-bold">Frequently Asked Questions</h2>
          {product.faqs.length > 0 ? (
            <Accordion multiple={false} className="mt-4">
              {product.faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left font-heading text-base">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              No FAQs published for this product yet. Contact our research support team with any
              questions.
            </p>
          )}
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-2xl border bg-card p-6">
            <h3 className="font-heading text-lg font-semibold">Specifications</h3>
            <dl className="mt-4 space-y-3">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between gap-4 border-b pb-3 text-sm last:border-0 last:pb-0">
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd className="text-right font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 rounded-2xl border bg-navy p-6 text-white">
            <h3 className="font-heading text-lg font-semibold">Lab Results</h3>
            <p className="mt-2 text-sm text-white/70">
              Batch {product.batchNumber} verified at {product.purity} purity by independent
              laboratory testing.
            </p>
            <Button variant="secondary" className="mt-4 w-full" asChild>
              <Link href={`/lab-reports?batch=${product.batchNumber}`}>
                <Download className="size-4" />
                Download Certificate of Analysis
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Frequently purchased together */}
      <div className="mt-20">
        <Reveal>
          <h2 className="font-heading text-2xl font-bold">Frequently Purchased Together</h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <Reveal delay={0.06}>
            <ProductCard product={product} />
          </Reveal>
          {frequentlyBought.map((p, i) => (
            <Reveal key={p.slug} delay={0.06 * (i + 2)}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-20">
        <Reveal>
          <h2 className="font-heading text-2xl font-bold">Customer Reviews</h2>
        </Reveal>
        <div className="mt-6">
          <ProductReviews product={product} />
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-20">
          <div className="flex items-center justify-between">
            <Reveal>
              <h2 className="font-heading text-2xl font-bold">Related Products</h2>
            </Reveal>
            <Reveal delay={0.06}>
              <Button variant="outline" asChild className="group">
                <Link href={`/products?category=${encodeURIComponent(product.category)}`}>
                  View Category
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </Reveal>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
