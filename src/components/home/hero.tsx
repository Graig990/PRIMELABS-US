"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, ShieldCheck, Sparkles, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/data";

export function Hero() {
  const [showPromo, setShowPromo] = useState(true);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#d7eef5] via-[#e4f3f7] to-[#eef8fa]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
        <div>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
            Research-Grade Peptides For Advanced Scientific Use
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground/70">
            Ultra-Pure, Lab-Tested Peptides Trusted By Researchers Nationwide.
          </p>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-accent px-8 text-white hover:bg-accent/90"
            >
              <Link href="/products">Shop Peptides</Link>
            </Button>
          </div>

          {showPromo && (
            <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white">
              GET 15% OFF
              <button
                onClick={() => setShowPromo(false)}
                aria-label="Dismiss offer"
                className="flex size-4 items-center justify-center text-white/70 transition-colors hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-square w-full">
            <Image
              src={PRODUCTS[0].image}
              alt={PRODUCTS[0].name}
              fill
              sizes="(max-width: 768px) 90vw, 480px"
              priority
              className="object-contain drop-shadow-2xl"
            />
          </div>

          <div className="mt-2 flex items-center justify-center gap-6">
            {[
              { icon: ShieldCheck, label: "GMP\nCertified" },
              { icon: Sparkles, label: "99%+\nPurity" },
              { icon: ShoppingCart, label: "" },
            ].map((badge, i) => (
              <div
                key={i}
                className="flex size-16 flex-col items-center justify-center rounded-full border-2 border-foreground/15 bg-background text-center text-[9px] font-bold uppercase leading-tight text-foreground/70 shadow-sm"
              >
                <badge.icon className="size-5 text-foreground/60" />
                {badge.label && <span className="mt-0.5 whitespace-pre-line">{badge.label}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
