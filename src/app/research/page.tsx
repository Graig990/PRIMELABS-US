import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { ARTICLES } from "@/lib/data";
import { ArticleThumb } from "@/components/shared/article-thumb";
import { Reveal } from "@/components/shared/reveal";
import { BreadcrumbJsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Research & Education",
  description:
    "Guides on lab methodology, Certificate of Analysis interpretation, cold-chain logistics, and best practices for handling research compounds.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Research", href: "/research" }]} />
      <Reveal>
        <p className="text-sm text-muted-foreground">
          <span className="text-accent">Home</span> / Research
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Research &amp; Education Center
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Practical guides on lab methodology, documentation, storage, and logistics — written by
          our technical team for researchers working with our compounds.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {ARTICLES.map((article, i) => (
          <Reveal key={article.slug} delay={i * 0.06}>
            <Link
              href={`/research/${article.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card"
            >
              <div className="aspect-[4/3] overflow-hidden bg-background">
                <ArticleThumb variant={article.image} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
                  <BookOpen className="size-3.5" />
                  {article.category}
                </span>
                <h2 className="font-heading text-lg font-semibold leading-snug group-hover:text-accent">
                  {article.title}
                </h2>
                <p className="text-sm text-muted-foreground line-clamp-3">{article.excerpt}</p>
                <div className="mt-auto flex items-center justify-between pt-2 text-xs text-muted-foreground">
                  <span>{article.readTime}</span>
                  <span>{article.date}</span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
