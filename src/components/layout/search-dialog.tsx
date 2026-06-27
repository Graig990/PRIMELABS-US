"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/data";

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[15%] translate-y-0 max-w-xl gap-0 p-0 overflow-hidden">
        <DialogTitle className="sr-only">Search products</DialogTitle>
        <div className="flex items-center gap-3 border-b px-4 py-3">
          <Search className="size-5 text-muted-foreground shrink-0" />
          <Input
            autoFocus
            placeholder="Search research compounds, peptides, batches..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border-0 shadow-none focus-visible:ring-0 px-0 h-auto text-base"
          />
          <Button variant="ghost" size="icon" className="size-7" onClick={() => onOpenChange(false)}>
            <X className="size-4" />
          </Button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto">
          {query.trim() && results.length === 0 && (
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">
              No products found for &ldquo;{query}&rdquo;
            </p>
          )}
          {results.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              onClick={() => onOpenChange(false)}
              className="flex items-center gap-4 px-4 py-3 hover:bg-muted transition-colors"
            >
              <div className="relative size-12 shrink-0 rounded-md overflow-hidden bg-surface">
                <Image src={product.image} alt={product.name} fill sizes="48px" className="object-contain p-1" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.category}</p>
              </div>
              <span className="text-sm font-semibold tabular-nums">
                ${product.price.toFixed(2)}
              </span>
            </Link>
          ))}
          {!query.trim() && (
            <div className="px-4 py-6">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-3">
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {["Peptides", "Lab Reports", "BPC-157", "GHK-Cu", "Bacteriostatic Water"].map(
                  (term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="rounded-full border px-3 py-1.5 text-xs hover:bg-muted transition-colors"
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
