"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { SITE } from "@/lib/data";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-16 text-center text-white sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, white 0, transparent 35%), radial-gradient(circle at 80% 80%, white 0, transparent 35%)",
            }}
          />
          <div className="relative mx-auto max-w-xl">
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-white/10">
              <Mail className="size-6" />
            </div>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              Get New Batch Alerts &amp; Research Guides
            </h2>
            <p className="mt-3 text-white/70">
              Join 12,000+ researchers receiving early access to new compound releases, lab report
              updates, and exclusive research discounts.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 flex items-center justify-center gap-2 text-emerald-300"
              >
                <CheckCircle2 className="size-5" />
                <span className="font-medium">You&rsquo;re subscribed — check your inbox.</span>
              </motion.div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  formData.append("_subject", "New Newsletter Signup — Prime Labs");
                  try {
                    await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
                      method: "POST",
                      headers: { Accept: "application/json" },
                      body: formData,
                    });
                  } finally {
                    setSubmitted(true);
                  }
                }}
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <Input
                  type="email"
                  name="email"
                  required
                  placeholder="you@research-lab.com"
                  className="h-12 border-white/20 bg-white/10 text-white placeholder:text-white/50 focus-visible:ring-white/40"
                />
                <Button type="submit" size="lg" variant="secondary" className="h-12 shrink-0">
                  Subscribe
                </Button>
              </form>
            )}
            <p className="mt-4 text-xs text-white/50">
              No spam. Unsubscribe anytime. By subscribing you agree to our Privacy Policy.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
