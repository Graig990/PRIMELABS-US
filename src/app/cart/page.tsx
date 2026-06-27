"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore, useCartTotal } from "@/lib/cart-store";
import { Reveal } from "@/components/shared/reveal";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const total = useCartTotal();
  const shipping = total > 100 || total === 0 ? 0 : 12;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
        <ShoppingBag className="size-12 text-muted-foreground" />
        <h1 className="font-heading text-2xl font-bold">Your cart is empty</h1>
        <p className="text-muted-foreground">
          Looks like you haven&rsquo;t added any research compounds yet.
        </p>
        <Button asChild size="lg">
          <Link href="/products">Browse Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Your Cart</h1>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <Reveal delay={0.06}>
          <ul className="divide-y rounded-2xl border bg-card">
            {items.map((item) => (
              <li key={item.slug} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <Link href={`/products/${item.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-surface">
                  <Image src={item.image} alt={item.name} fill sizes="96px" className="object-contain p-2" />
                </Link>
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <Link href={`/products/${item.slug}`} className="font-heading text-base font-semibold hover:text-accent">
                      {item.name}
                    </Link>
                    <button
                      onClick={() => removeItem(item.slug)}
                      className="text-muted-foreground hover:text-destructive"
                      aria-label={`Remove ${item.name}`}
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.size}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center rounded-md border">
                      <button
                        onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                        className="flex size-8 items-center justify-center text-muted-foreground hover:text-foreground"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-10 text-center text-sm tabular-nums">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                        className="flex size-8 items-center justify-center text-muted-foreground hover:text-foreground"
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                    <span className="font-heading text-base font-semibold tabular-nums">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="rounded-2xl border bg-card p-6">
            <h2 className="font-heading text-lg font-semibold">Order Summary</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="tabular-nums">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-muted-foreground">
                  Free shipping on orders over $100
                </p>
              )}
            </div>
            <Separator className="my-4" />
            <div className="flex justify-between font-heading text-lg font-bold">
              <span>Total</span>
              <span className="tabular-nums">${(total + shipping).toFixed(2)}</span>
            </div>
            <Button asChild size="lg" className="mt-6 w-full group">
              <Link href="/checkout">
                Proceed to Checkout
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="mt-2 w-full">
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
