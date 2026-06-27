"use client";

import { PRODUCTS } from "@/lib/data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/shared/section-heading";

export function BestSellers() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller || p.popularity > 70);

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Customer Favorites"
            title="Best Sellers This Month"
            description="Top-rated by researchers across our community — sorted by popularity and verified reviews."
          />
        </div>

        <div className="mt-12">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {bestSellers.map((product) => (
                <CarouselItem key={product.slug} className="basis-full pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <ProductCard product={product} className="h-full" />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-6 flex justify-end gap-2">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
