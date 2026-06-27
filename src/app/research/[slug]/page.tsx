import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Calendar, Clock } from "lucide-react";
import { ARTICLES } from "@/lib/data";
import { ArticleThumb } from "@/components/shared/article-thumb";
import { Reveal } from "@/components/shared/reveal";
import { BreadcrumbJsonLd } from "@/components/shared/json-ld";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/research/${article.slug}` },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const more = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Research", href: "/research" },
          { name: article.title, href: `/research/${article.slug}` },
        ]}
      />
      <p className="text-sm text-muted-foreground">
        <Link href="/" className="text-accent hover:underline">Home</Link> /{" "}
        <Link href="/research" className="text-accent hover:underline">Research</Link> / {article.title}
      </p>

      <Reveal>
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
          <BookOpen className="size-3.5" />
          {article.category}
        </span>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">{article.title}</h1>
        <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-4" />
            {article.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" />
            {article.readTime}
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="mt-8 aspect-[16/9] overflow-hidden rounded-2xl">
          <ArticleThumb variant={article.image} className="h-full w-full" />
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-8 space-y-5">
          {article.content.map((paragraph, i) => (
            <p key={i} className="leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </Reveal>

      {more.length > 0 && (
        <div className="mt-16 border-t pt-10">
          <Reveal>
            <h2 className="font-heading text-xl font-bold">Continue Reading</h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {more.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.06}>
                <Link href={`/research/${a.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl">
                    <ArticleThumb variant={a.image} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <h3 className="mt-3 font-heading text-sm font-semibold leading-snug group-hover:text-accent">
                    {a.title}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
