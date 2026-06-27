import { Star, BadgeCheck } from "lucide-react";
import { REVIEWS } from "@/lib/data";
import type { Product } from "@/lib/types";
import { Reveal } from "@/components/shared/reveal";

export function ProductReviews({ product }: { product: Product }) {
  const reviews = REVIEWS.filter((r) => r.productSlug === product.slug);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
      <div>
        <div className="flex items-baseline gap-2">
          <span className="font-heading text-5xl font-bold">{product.rating}</span>
          <span className="text-muted-foreground">/ 5</span>
        </div>
        <div className="mt-2 flex items-center text-amber-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`size-4 ${i < Math.round(product.rating) ? "fill-current" : "fill-none"}`}
            />
          ))}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Based on {product.reviewCount} verified reviews
        </p>

        <div className="mt-6 space-y-2">
          {[5, 4, 3, 2, 1].map((star) => {
            const pct = star === 5 ? 78 : star === 4 ? 15 : star === 3 ? 4 : star === 2 ? 2 : 1;
            return (
              <div key={star} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="w-3">{star}</span>
                <Star className="size-3 fill-amber-500 text-amber-500" />
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-amber-500" style={{ width: `${pct}%` }} />
                </div>
                <span className="w-8 text-right">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-6">
        {reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No written reviews yet for this batch — be the first to share your research findings.
          </p>
        ) : (
          reviews.map((review, i) => (
            <Reveal key={review.id} delay={i * 0.06}>
              <div className="border-b pb-6 last:border-0">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`size-3.5 ${idx < review.rating ? "fill-current" : "fill-none"}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
                <h4 className="mt-2 font-heading text-sm font-semibold">{review.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{review.body}</p>
                <div className="mt-2 flex items-center gap-1.5 text-xs font-medium">
                  {review.verified && <BadgeCheck className="size-3.5 text-accent" />}
                  <span>{review.author}</span>
                  {review.verified && <span className="text-muted-foreground">· Verified Purchase</span>}
                </div>
              </div>
            </Reveal>
          ))
        )}
      </div>
    </div>
  );
}
