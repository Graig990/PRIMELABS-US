import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";
import { BreadcrumbJsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Read the terms and conditions governing the use of ${SITE.name}'s website and the purchase of research compounds for laboratory use only.`,
  alternates: { canonical: "/policies/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Terms of Service", href: "/policies/terms" }]} />
      <Reveal>
        <p className="text-sm text-muted-foreground">
          <span className="text-accent">Home</span> / Terms of Service
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Terms of Service</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: 1 June 2026</p>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">1. Acceptance of Terms</h2>
            <p className="mt-2">
              By accessing or using the {SITE.name} website ({SITE.url}), you agree to be bound by
              these Terms of Service. If you do not agree to these terms, please do not use this
              website or purchase any products from us.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">2. Research Use Only</h2>
            <p className="mt-2">
              All products sold by {SITE.name} are intended strictly for laboratory and scientific
              research purposes. Products are not intended for human or veterinary use, consumption,
              diagnostic procedures, or any other application outside of qualified laboratory
              research. By placing an order, you confirm that you are a qualified researcher,
              educational institution, or laboratory and that you will use the products solely for
              research purposes in compliance with all applicable laws.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">3. Eligibility</h2>
            <p className="mt-2">
              You must be at least 18 years of age and legally capable of entering into binding
              contracts to purchase products through this website.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">4. Orders and Payment</h2>
            <p className="mt-2">
              All prices are listed in Australian dollars (AUD) unless otherwise stated and are
              subject to change without notice. We reserve the right to refuse or cancel any order
              for any reason, including suspected fraud, pricing errors, or unavailability of stock.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">5. Product Information</h2>
            <p className="mt-2">
              We make every effort to ensure that product descriptions, specifications, and
              Certificates of Analysis are accurate and up to date. However, we do not warrant that
              product descriptions or other content on this site are error-free.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">6. Limitation of Liability</h2>
            <p className="mt-2">
              To the maximum extent permitted by law, {SITE.name} shall not be liable for any
              indirect, incidental, special, or consequential damages arising from the use or
              misuse of any product purchased through this website.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">7. Changes to These Terms</h2>
            <p className="mt-2">
              We may update these Terms of Service from time to time. Continued use of the website
              after changes are posted constitutes acceptance of the revised terms.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">8. Contact</h2>
            <p className="mt-2">
              Questions about these terms can be directed to {SITE.email} or via our{" "}
              <a href="/contact" className="text-accent underline underline-offset-2">
                Contact page
              </a>
              .
            </p>
          </section>
        </div>
      </Reveal>
    </div>
  );
}
