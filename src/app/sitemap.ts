import type { MetadataRoute } from "next";
import { ARTICLES, LAB_REPORTS, PRODUCTS, SITE } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/products",
    "/lab-reports",
    "/research",
    "/about",
    "/contact",
    "/policies/terms",
    "/policies/privacy",
    "/policies/shipping",
    "/policies/research-disclaimer",
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${SITE.url}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const labReportRoutes: MetadataRoute.Sitemap = LAB_REPORTS.map((report) => ({
    url: `${SITE.url}/lab-reports/${report.batchNumber}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const articleRoutes: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${SITE.url}/research/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...labReportRoutes, ...articleRoutes];
}
