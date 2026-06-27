import Link from "next/link";
import { Globe, Mail, MessageCircle, Rss, ShieldCheck, Lock, Truck, FlaskConical } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { SITE, CATEGORIES } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const FOOTER_LINKS = {
  Shop: [
    { href: "/products", label: "All Products" },
    ...CATEGORIES.slice(0, 4).map((c) => ({
      href: `/products?category=${encodeURIComponent(c)}`,
      label: c,
    })),
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/research", label: "Research & Education" },
    { href: "/lab-reports", label: "Lab Reports" },
    { href: "/contact", label: "Contact" },
  ],
  Account: [
    { href: "/account/login", label: "Sign In" },
    { href: "/account/register", label: "Create Account" },
    { href: "/account/orders", label: "Order Tracking" },
    { href: "/cart", label: "Cart" },
  ],
  Policies: [
    { href: "/policies/terms", label: "Terms of Service" },
    { href: "/policies/privacy", label: "Privacy Policy" },
    { href: "/policies/shipping", label: "Shipping Policy" },
    { href: "/policies/research-disclaimer", label: "Research Use Disclaimer" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="border-t bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2 md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              {SITE.description}
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Globe, href: "#" },
                { icon: MessageCircle, href: "#" },
                { icon: Mail, href: `mailto:${SITE.email}` },
                { icon: Rss, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                  aria-label={Icon === Mail ? "Email us" : "Social link"}
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-heading text-sm font-semibold text-foreground">{title}</h3>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 rounded-2xl border bg-background p-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: FlaskConical, label: "Third-Party Tested", desc: "Every batch verified" },
            { icon: Lock, label: "Secure Checkout", desc: "256-bit SSL encryption" },
            { icon: Truck, label: "Fast Dispatch", desc: "Same-day before 2pm" },
            { icon: ShieldCheck, label: "Quality Guarantee", desc: "Batch-matched CoAs" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lab-blue-light text-accent">
                <item.icon className="size-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t pt-8 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-heading text-base font-semibold">Stay ahead in research</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              New batch releases, lab reports, and research guides — straight to your inbox.
            </p>
          </div>
          <form className="flex w-full max-w-md gap-2">
            <Input type="email" placeholder="Enter your email" required className="bg-background" />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="max-w-2xl">
            All products are sold strictly for laboratory and scientific research purposes. Not for human or
            veterinary use, consumption, or diagnostic procedures. {SITE.address}
          </p>
        </div>
      </div>
    </footer>
  );
}
