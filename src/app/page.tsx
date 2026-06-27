import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { TrustBar } from "@/components/home/trust-bar";
import { FeaturedProducts } from "@/components/home/featured-products";
import { LabProcess } from "@/components/home/lab-process";
import { BestSellers } from "@/components/home/best-sellers";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { ResearchSection } from "@/components/home/research-section";
import { Testimonials } from "@/components/home/testimonials";
import { Newsletter } from "@/components/home/newsletter";
import { OrganizationJsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: {
    absolute:
      "Buy Research Peptides | ≥99% Purity, CoA Included — Prime Labs",
  },
  description:
    "Buy research-grade peptides for laboratory use — BPC-157, TB-500, Tirzepatide, Retatrutide and more. ≥99% HPLC-verified purity, Certificate of Analysis with every batch, same-day dispatch.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <TrustBar />
      <FeaturedProducts />
      <LabProcess />
      <BestSellers />
      <WhyChooseUs />
      <ResearchSection />
      <Testimonials />
      <Newsletter />
    </>
  );
}
