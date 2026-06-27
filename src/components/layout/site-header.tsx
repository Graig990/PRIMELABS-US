"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Logo } from "@/components/shared/logo";
import { NAV_LINKS } from "./nav-links";
import { SearchDialog } from "./search-dialog";
import { useCartCount, useCartStore } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = useCartCount();
  const openCart = useCartStore((s) => s.open);

  return (
    <>
      <div className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="bg-navy text-white text-center text-xs py-2 px-4">
          For laboratory research use only — not for human or veterinary consumption.{" "}
          <Link href="/research" className="underline underline-offset-2 hover:text-white/80">
            Learn more
          </Link>
        </div>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="size-5" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                }
              />

              <SheetContent side="left" className="w-[300px] flex flex-col">
                <SheetHeader>
                  <SheetTitle>
                    <Logo />
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 px-2">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted",
                        pathname === link.href ? "bg-muted text-accent" : "text-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <SheetFooter className="mt-auto flex-col gap-2 sm:flex-col">
                  <Button asChild variant="outline">
                    <Link href="/account/login" onClick={() => setMobileOpen(false)}>
                      <User className="size-4" />
                      Account
                    </Link>
                  </Button>
                  <Button
                    onClick={() => {
                      setMobileOpen(false);
                      openCart();
                    }}
                  >
                    <ShoppingBag className="size-4" />
                    Cart {cartCount > 0 && `(${cartCount})`}
                  </Button>
                </SheetFooter>
              </SheetContent>
            </Sheet>
            <Logo />
          </div>

          <nav className="hidden lg:flex lg:items-center lg:gap-1 absolute left-1/2 -translate-x-1/2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3.5 py-2 text-sm font-medium transition-colors hover:text-accent",
                  pathname === link.href ? "text-accent" : "text-foreground/80"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Button variant="ghost" size="icon" onClick={() => setSearchOpen(true)} aria-label="Search">
              <Search className="size-5" />
            </Button>
            <Button variant="ghost" size="icon" asChild className="hidden sm:inline-flex" aria-label="Account">
              <Link href="/account/login">
                <User className="size-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" className="relative" onClick={openCart} aria-label="Cart">
              <ShoppingBag className="size-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />

      {/* Mobile sticky bottom cart access */}
      {cartCount > 0 && (
        <button
          onClick={openCart}
          className="lg:hidden fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20"
        >
          <ShoppingBag className="size-4" />
          View Cart ({cartCount})
        </button>
      )}
    </>
  );
}
