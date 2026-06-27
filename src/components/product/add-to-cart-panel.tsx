"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import type { Product } from "@/lib/types";

export function AddToCartPanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center rounded-lg border">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex size-11 items-center justify-center text-muted-foreground hover:text-foreground"
            aria-label="Decrease quantity"
          >
            <Minus className="size-4" />
          </button>
          <span className="w-12 text-center text-base font-semibold tabular-nums">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="flex size-11 items-center justify-center text-muted-foreground hover:text-foreground"
            aria-label="Increase quantity"
          >
            <Plus className="size-4" />
          </button>
        </div>
        <Button size="lg" className="flex-1" onClick={() => addItem(product, quantity)}>
          <ShoppingBag className="size-4" />
          Add to Cart — ${(product.price * quantity).toFixed(2)}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-xl border bg-surface p-4 sm:grid-cols-2">
        <div className="flex items-center gap-2 text-sm">
          <ShieldCheck className="size-4 text-accent" />
          <span>CoA included with every order</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Truck className="size-4 text-accent" />
          <span>Same-day dispatch before 2pm</span>
        </div>
      </div>
    </div>
  );
}
