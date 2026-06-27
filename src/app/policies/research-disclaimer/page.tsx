import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";
import { BreadcrumbJsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Research Use Disclaimer",
  description: `${SITE.name} products are sold strictly for laboratory and scientific research use. Read our full research-use disclaimer before purchasing.`,
  alternates: { canonical: "/policies/research-disclaimer" },
};

export default function ResearchDisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd
        items={[{ name: "Home", href: "/" }, { name: "Research Use Disclaimer", href: "/policies/research-disclaimer" }]}
      />
      <Reveal>
        <p className="text-sm text-muted-foreground">
          <span className="text-accent">Home</span> / Research Use Disclaimer
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Research Use Disclaimer
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: 1 June 2026</p>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section className="rounded-2xl border bg-card p-5">
            <p className="font-semibold text-foreground">
              All products sold by {SITE.name} are intended strictly for in-vitro laboratory and
              scientific research use only. They are not drugs, foods, cosmetics, or dietary
              supplements, and are not intended for human or veterinary use, consumption,
              diagnosis, treatment, cure, or prevention of any disease.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">1. Qualified Purchasers Only</h2>
            <p className="mt-2">
              By purchasing any product from {SITE.name}, you represent and warrant that you are a
              qualified professional, researcher, laboratory, or institution with the appropriate
              training, licensing, and facilities to safely handle research compounds, and that the
              products will be used solely for laboratory research conducted in a controlled
              environment.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">2. No Medical Advice</h2>
            <p className="mt-2">
              Nothing on this website constitutes medical advice. Information about research
              compounds, including descriptions of studied biological pathways, is provided for
              educational and informational purposes only and should not be interpreted as a
              recommendation for human use.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">3. Handling and Storage</h2>
            <p className="mt-2">
              Research compounds should be handled in accordance with standard laboratory safety
              protocols, including the use of appropriate personal protective equipment, and stored
              as specified on the product&rsquo;s technical data sheet and Certificate of Analysis.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">4. Regulatory Compliance</h2>
            <p className="mt-2">
              It is the purchaser&rsquo;s responsibility to ensure that the purchase, possession,
              and use of any product complies with all applicable local, state, national, and
              international laws and regulations. {SITE.name} does not assume any liability for
              misuse of its products.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">5. Certificates of Analysis</h2>
            <p className="mt-2">
              Every batch is independently tested and accompanied by a Certificate of Analysis
              (CoA) confirming purity and identity. CoAs are provided to support research
              traceability and quality assurance and do not constitute an endorsement of any
              particular use.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">6. Questions</h2>
            <p className="mt-2">
              If you have any questions about this disclaimer or the intended use of our products,
              please contact us at {SITE.email} before placing an order.
            </p>
          </section>
        </div>
      </Reveal>
    </div>
  );
}
