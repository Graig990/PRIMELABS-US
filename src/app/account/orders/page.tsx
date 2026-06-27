import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Order Tracking",
  description: "View your Prime Labs order history, status, and tracking details.",
  alternates: { canonical: "/account/orders" },
  robots: { index: false },
};

export default function AccountOrdersPage() {
  redirect("/account");
}
