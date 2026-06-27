"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import { ProductCard } from "@/components/product/product-card";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const SORT_OPTIONS = [
  { value: "popularity", label: "Most Popular" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Latest Arrivals" },
  { value: "rating", label: "Highest Rated" },
];

const PAGE_SIZE = 6;

export function ProductsCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [maxPrice, setMaxPrice] = useState(160);
  const [sort, setSort] = useState("popularity");
  const [page, setPage] = useState(1);

  const toggleCategory = (category: string) => {
    setPage(1);
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const filtered = useMemo(() => {
    let items = PRODUCTS.filter((p) => p.price <= maxPrice);
    if (selectedCategories.length > 0) {
      items = items.filter((p) => selectedCategories.includes(p.category));
    }
    switch (sort) {
      case "price-asc":
        items = [...items].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        items = [...items].sort((a, b) => b.price - a.price);
        break;
      case "newest":
        items = [...items].sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case "rating":
        items = [...items].sort((a, b) => b.rating - a.rating);
        break;
      default:
        items = [...items].sort((a, b) => b.popularity - a.popularity);
    }
    return items;
  }, [selectedCategories, maxPrice, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const FiltersPanel = (
    <div className="space-y-8">
      <div>
        <h3 className="font-heading text-sm font-semibold uppercase tracking-wide">Category</h3>
        <div className="mt-4 space-y-3">
          {CATEGORIES.map((category) => (
            <div key={category} className="flex items-center gap-2.5">
              <Checkbox
                id={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => toggleCategory(category)}
              />
              <Label htmlFor={category} className="text-sm font-normal text-muted-foreground">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-heading text-sm font-semibold uppercase tracking-wide">Price</h3>
        <div className="mt-4 space-y-2">
          <input
            type="range"
            min={10}
            max={160}
            step={5}
            value={maxPrice}
            onChange={(e) => {
              setPage(1);
              setMaxPrice(Number(e.target.value));
            }}
            className="w-full accent-accent"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>$0</span>
            <span>Up to ${maxPrice}</span>
          </div>
        </div>
      </div>

      {selectedCategories.length > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setSelectedCategories([]);
            setPage(1);
          }}
          className="w-full justify-start px-0 text-accent hover:text-accent"
        >
          <X className="size-3.5" />
          Clear filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-28">{FiltersPanel}</div>
      </aside>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Showing {paged.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–
            {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} products
          </p>
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger
                render={
                  <Button variant="outline" size="sm" className="lg:hidden">
                    <SlidersHorizontal className="size-4" />
                    Filters
                  </Button>
                }
              />
              <SheetContent side="left" className="w-[300px]">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="px-4">{FiltersPanel}</div>
              </SheetContent>
            </Sheet>

            <Select
              value={sort}
              onValueChange={(value) => {
                if (value) setSort(value);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {paged.length === 0 ? (
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <p className="text-lg font-semibold">No products match your filters</p>
            <p className="text-sm text-muted-foreground">Try adjusting your category or price range.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {paged.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 3) * 0.06}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <Button
                key={i}
                variant={page === i + 1 ? "default" : "outline"}
                size="icon"
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
