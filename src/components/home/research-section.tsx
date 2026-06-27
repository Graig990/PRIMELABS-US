import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { ARTICLES } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { ArticleThumb } from "@/components/shared/article-thumb";

export function ResearchSection() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Knowledge Center"
            title="Research & Education"
            description="Guides, methodology breakdowns, and lab insights to help you get the most out of every batch."
          />
          <Reveal delay={0.1}>
            <Button asChild variant="outline" className="group shrink-0">
              <Link href="/research">
                Visit Knowledge Center
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ARTICLES.map((article, i) => (
            <Reveal key={article.slug} delay={i * 0.08}>
              <Link
                href={`/research/${article.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card"
              >
                <div className="aspect-[4/3] overflow-hidden bg-background">
                  <ArticleThumb
                    variant={article.image}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
                    <BookOpen className="size-3.5" />
                    {article.category}
                  </span>
                  <h3 className="font-heading text-base font-semibold leading-snug group-hover:text-accent line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{article.excerpt}</p>
                  <p className="mt-auto pt-2 text-xs text-muted-foreground">{article.readTime}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
