import type { Metadata } from "next";
import Link from "next/link";
import { Package, MapPin, Heart, FileText, Truck, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { ProductCard } from "@/components/product/product-card";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "My Account",
  description: "View your orders, track shipments, manage saved addresses, and review your research wishlist.",
  alternates: { canonical: "/account" },
  robots: { index: false },
};

const ORDERS = [
  {
    id: "PL-100482",
    date: "2026-05-28",
    status: "Delivered",
    total: 99.98,
    items: ["BPC-157 (10mg)", "Bacteriostatic Water (10mL)"],
    tracking: "AU3392011028",
  },
  {
    id: "PL-100417",
    date: "2026-04-12",
    status: "In Transit",
    total: 169.99,
    items: ["Retatrutide (10mg)"],
    tracking: "AU3391882214",
  },
  {
    id: "PL-100355",
    date: "2026-03-02",
    status: "Delivered",
    total: 99.99,
    items: ["NAD+ (500mg)"],
    tracking: "AU3391704471",
  },
];

const ADDRESSES = [
  {
    label: "Lab — Primary",
    name: "Dr. Jane Smith",
    line: "Unit 4, 88 Discovery Way",
    city: "Sydney NSW 2000, Australia",
    isDefault: true,
  },
  {
    label: "Office",
    name: "Prime Labs Research Group",
    line: "Level 12, 200 George Street",
    city: "Sydney NSW 2000, Australia",
    isDefault: false,
  },
];

const STATUS_VARIANT: Record<string, string> = {
  Delivered: "border-emerald-200 text-emerald-700",
  "In Transit": "border-blue-200 text-blue-700",
};

export default function AccountPage() {
  const wishlist = PRODUCTS.slice(2, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">My Account</h1>
        <p className="mt-2 text-muted-foreground">Welcome back, Dr. Jane Smith</p>
      </Reveal>

      <div className="mt-8">
        <Tabs defaultValue="orders">
          <TabsList className="grid w-full grid-cols-2 sm:inline-flex sm:w-auto">
            <TabsTrigger value="orders">
              <Package className="size-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="addresses">
              <MapPin className="size-4" />
              Addresses
            </TabsTrigger>
            <TabsTrigger value="wishlist">
              <Heart className="size-4" />
              Wishlist
            </TabsTrigger>
            <TabsTrigger value="reports">
              <FileText className="size-4" />
              Lab Reports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="mt-6 space-y-4">
            {ORDERS.map((order) => (
              <div key={order.id} className="rounded-2xl border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-heading text-sm font-semibold">Order {order.id}</p>
                    <p className="text-xs text-muted-foreground">Placed {order.date}</p>
                  </div>
                  <Badge variant="outline" className={STATUS_VARIANT[order.status]}>
                    {order.status === "In Transit" && <Truck className="size-3" />}
                    {order.status}
                  </Badge>
                </div>
                <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                  {order.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                  <span className="font-heading text-sm font-semibold">${order.total.toFixed(2)}</span>
                  <span className="text-xs text-muted-foreground">Tracking: {order.tracking}</span>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="addresses" className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ADDRESSES.map((addr) => (
              <div key={addr.label} className="rounded-2xl border bg-card p-5">
                <div className="flex items-center justify-between">
                  <p className="font-heading text-sm font-semibold">{addr.label}</p>
                  {addr.isDefault && <Badge variant="outline">Default</Badge>}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{addr.name}</p>
                <p className="text-sm text-muted-foreground">{addr.line}</p>
                <p className="text-sm text-muted-foreground">{addr.city}</p>
                <Button variant="outline" size="sm" className="mt-4">
                  Edit Address
                </Button>
              </div>
            ))}
            <button className="flex min-h-[140px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed text-sm text-muted-foreground hover:border-accent hover:text-accent">
              <MapPin className="size-5" />
              Add New Address
            </button>
          </TabsContent>

          <TabsContent value="wishlist" className="mt-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {wishlist.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reports" className="mt-6">
            <div className="rounded-2xl border bg-card p-6">
              <p className="text-sm text-muted-foreground">
                Lab reports for products you&rsquo;ve purchased are available on the Lab Reports
                page, searchable by batch number.
              </p>
              <Button asChild className="mt-4 group">
                <Link href="/lab-reports">
                  Go to Lab Reports
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
