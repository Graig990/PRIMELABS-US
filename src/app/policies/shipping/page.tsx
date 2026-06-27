import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";
import { BreadcrumbJsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: `Shipping timeframes, dispatch cutoffs, cold-chain packaging, and order tracking information for ${SITE.name} orders.`,
  alternates: { canonical: "/policies/shipping" },
};

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Shipping Policy", href: "/policies/shipping" }]} />
      <Reveal>
        <p className="text-sm text-muted-foreground">
          <span className="text-accent">Home</span> / Shipping Policy
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Shipping Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: 1 June 2026</p>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">1. Dispatch Times</h2>
            <p className="mt-2">
              Orders placed before 2pm AEST on a business day are dispatched the same day. Orders
              placed after 2pm, or on weekends and public holidays, are dispatched the following
              business day.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">2. Delivery Estimates</h2>
            <p className="mt-2">
              Domestic orders within Australia typically arrive within 1–3 business days of
              dispatch. International orders typically arrive within 5–10 business days, depending
              on the destination country and customs processing times.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">3. Cold-Chain Packaging</h2>
            <p className="mt-2">
              Lyophilized research compounds are stable at room temperature for short transit
              periods, but we package every order with insulated lining and, where required, gel
              ice packs sized for the expected transit time to minimize thermal exposure.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">4. Order Tracking</h2>
            <p className="mt-2">
              Once your order is dispatched, you will receive a confirmation email with a tracking
              number. You can also view tracking details for past orders in your{" "}
              <a href="/account/orders" className="text-accent underline underline-offset-2">
                Account
              </a>{" "}
              area.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">5. Shipping Costs</h2>
            <p className="mt-2">
              Standard shipping costs are calculated at checkout based on order weight and
              destination. Orders over $100 AUD qualify for free standard domestic shipping.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">6. Damaged or Missing Shipments</h2>
            <p className="mt-2">
              If your shipment arrives damaged — for example, with compromised insulation or a
              broken vial — or does not arrive within the estimated delivery window, please contact
              us at {SITE.email} within 7 days so we can arrange a replacement or refund.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">7. International Orders</h2>
            <p className="mt-2">
              Customers are responsible for any customs duties, taxes, or import fees levied by
              their country. Please check your local regulations regarding the import of research
              compounds before placing an order.
            </p>
          </section>
        </div>
      </Reveal>
    </div>
  );
}
