"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  return (
    <div>
      <motion.div
        layout
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        className="relative aspect-square overflow-hidden rounded-2xl border bg-surface"
      >
        <motion.div
          animate={{ scale: zoomed ? 1.4 : 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative h-full w-full"
        >
          <Image
            src={images[active]}
            alt={name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
            className="object-contain p-8"
          />
        </motion.div>
        <span className="absolute bottom-3 right-3 rounded-full bg-background/90 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
          Hover to zoom
        </span>
      </motion.div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {images.map((img, i) => (
            <button
              key={img + i}
              onClick={() => setActive(i)}
              className={cn(
                "relative size-20 overflow-hidden rounded-lg border bg-surface transition-all",
                active === i ? "ring-2 ring-accent ring-offset-2" : "opacity-70 hover:opacity-100"
              )}
              aria-label={`View ${name} image ${i + 1}`}
            >
              <Image src={img} alt={`${name} thumbnail ${i + 1}`} fill sizes="80px" className="object-contain p-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
