import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";
import { BreadcrumbJsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Learn how ${SITE.name} collects, uses, and protects your personal information when you use our website and place orders.`,
  alternates: { canonical: "/policies/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Privacy Policy", href: "/policies/privacy" }]} />
      <Reveal>
        <p className="text-sm text-muted-foreground">
          <span className="text-accent">Home</span> / Privacy Policy
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: 1 June 2026</p>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">1. Information We Collect</h2>
            <p className="mt-2">
              When you create an account, place an order, or contact our support team, we may
              collect information such as your name, email address, phone number, shipping and
              billing address, and order history. We also collect technical information such as
              your IP address, browser type, and pages visited to help us improve the website.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">2. How We Use Your Information</h2>
            <p className="mt-2">
              We use your information to process and fulfil orders, provide customer support,
              communicate updates about your order or account, and improve our products, website,
              and services. With your consent, we may also use your email address to send research
              guides, batch release notifications, and promotional content.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">3. Sharing of Information</h2>
            <p className="mt-2">
              We do not sell your personal information. We may share information with trusted
              third-party service providers who help us operate the website, process payments, and
              deliver orders — including payment processors, shipping carriers, and IT service
              providers — solely for the purpose of providing these services.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">4. Cookies</h2>
            <p className="mt-2">
              We use cookies and similar technologies to keep you signed in, remember items in your
              cart, and understand how visitors use our website. You can disable cookies in your
              browser settings, though some features of the site may not function correctly.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">5. Data Security</h2>
            <p className="mt-2">
              We use industry-standard security measures, including 256-bit SSL encryption on all
              transactions, to protect your personal information from unauthorized access,
              disclosure, or alteration.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">6. Your Rights</h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your personal information at
              any time by contacting us at {SITE.email}. You may also unsubscribe from marketing
              emails at any time using the link provided in those emails.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">7. Changes to This Policy</h2>
            <p className="mt-2">
              We may update this Privacy Policy from time to time. Any changes will be posted on
              this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-foreground">8. Contact</h2>
            <p className="mt-2">
              For privacy-related questions, contact us at {SITE.email} or via our{" "}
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
