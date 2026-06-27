import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CartSheet } from "@/components/cart/cart-sheet";
import { SITE } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Buy Research Peptides | Third-Party Tested ≥99% Purity — Prime Labs",
    template: `%s | Prime Labs`,
  },
  description:
    "Prime Labs supplies research-grade peptides for laboratory use — BPC-157, TB-500, Tirzepatide, Retatrutide and more. ≥99% HPLC-verified purity, CoA with every batch, same-day dispatch.",
  keywords: [
    "buy research peptides",
    "research grade peptides for sale",
    "BPC-157 research peptide",
    "buy BPC-157 online",
    "third party tested peptides",
    "peptide certificate of analysis",
    "research peptides with COA",
    "TB-500 buy research",
    "tirzepatide research peptide",
    "retatrutide peptide for sale",
    "HPLC verified peptides",
    "lyophilized research compounds",
    "peptide reconstitution calculator",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: "Buy Research Peptides | Third-Party Tested ≥99% Purity — Prime Labs",
    description:
      "Research-grade peptides for laboratory use — BPC-157, TB-500, Tirzepatide, Retatrutide. ≥99% HPLC-verified purity, CoA with every batch, same-day dispatch.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buy Research Peptides | Third-Party Tested ≥99% Purity — Prime Labs",
    description:
      "Research-grade peptides for laboratory use — BPC-157, TB-500, Tirzepatide, Retatrutide. ≥99% HPLC-verified purity, CoA with every batch, same-day dispatch.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: ["rzp6U5qpsKIWZXxD0Tb3QHJZSHSPwHFlSFS4CPTPQtY", "jpabN5jR_62fpPjivAG1csyQZb4w7euVMyJtu_i5oKo"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <meta name="google-site-verification" content="rzp6U5qpsKIWZXxD0Tb3QHJZSHSPwHFlSFS4CPTPQtY" />
        <meta name="google-site-verification" content="jpabN5jR_62fpPjivAG1csyQZb4w7euVMyJtu_i5oKo" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:m-2 focus:rounded-md"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <CartSheet />
      </body>
    </html>
  );
}
