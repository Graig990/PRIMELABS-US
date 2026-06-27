import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { SITE } from "@/lib/data";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/shared/reveal";
import { BreadcrumbJsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Prime Labs research support team — order status, lab reports, wholesale inquiries, and technical questions.",
  alternates: { canonical: "/contact" },
};

const CONTACT_DETAILS = [
  { icon: Mail, label: "Email", value: SITE.email },
  { icon: Phone, label: "Phone", value: SITE.phone },
  { icon: MapPin, label: "Address", value: SITE.address },
  { icon: Clock, label: "Support Hours", value: "Mon–Fri, 9am–5pm AEST" },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />
      <Reveal>
        <p className="text-sm text-muted-foreground">
          <span className="text-accent">Home</span> / Contact
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Contact Our Team</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Questions about an order, a batch report, or formulation details? Our research support
          team is staffed by laboratory scientists and typically responds within one business day.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr]">
        <Reveal delay={0.06}>
          <div className="space-y-4">
            {CONTACT_DETAILS.map((item) => (
              <div key={item.label} className="flex items-start gap-3 rounded-2xl border bg-card p-5">
                <item.icon className="mt-0.5 size-5 shrink-0 text-accent" />
                <div>
                  <p className="text-sm font-semibold">{item.label}</p>
                  {item.label === "Email" ? (
                    <a
                      href={`mailto:${item.value}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-accent"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
