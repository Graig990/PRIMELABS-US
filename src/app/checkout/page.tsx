"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  Lock,
  Package,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCartStore, useCartTotal } from "@/lib/cart-store";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/data";

const STEPS = ["Shipping", "Billing", "Payment", "Confirmation"];

export default function CheckoutPage() {
  const [step, setStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [sameAsBilling, setSameAsBilling] = useState(true);
  const [orderNumber] = useState(() => Math.floor(100000 + Math.random() * 900000));
  const [submitting, setSubmitting] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const { items, clear } = useCartStore();
  const total = useCartTotal();
  const shipping = total > 100 || total === 0 ? 0 : 12;
  const grandTotal = total + shipping;

  const orderDetails = useRef<Record<string, string>>({});

  const isConfirmation = step === 3;

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const captureField = (e: React.ChangeEvent<HTMLInputElement>) => {
    orderDetails.current[e.target.id] = e.target.value;
  };

  const placeOrder = async () => {
    setSubmitting(true);
    const itemsSummary = items
      .map((item) => `${item.name} (x${item.quantity}) — $${(item.price * item.quantity).toFixed(2)}`)
      .join("\n");

    const formData = new FormData();
    formData.append("_subject", `New Order #PL-${orderNumber} — Prime Labs`);
    formData.append("order_number", `PL-${orderNumber}`);
    formData.append("items", itemsSummary);
    formData.append("subtotal", `$${total.toFixed(2)}`);
    formData.append("shipping", shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`);
    formData.append("total", `$${grandTotal.toFixed(2)}`);
    formData.append("payment_method", paymentMethod.toUpperCase());
    Object.entries(orderDetails.current).forEach(([key, value]) => {
      formData.append(key, value);
    });

    try {
      await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
    } catch {
      // Order still confirms client-side even if the notification email fails to send.
    } finally {
      clear();
      setSubmitting(false);
      next();
    }
  };

  if (items.length === 0 && !isConfirmation) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
        <Package className="size-12 text-muted-foreground" />
        <h1 className="font-heading text-2xl font-bold">Your cart is empty</h1>
        <p className="text-muted-foreground">Add some research compounds before checking out.</p>
        <Button asChild size="lg">
          <Link href="/products">Browse Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Checkout</h1>

      {/* Stepper */}
      <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                i < step
                  ? "bg-accent text-white"
                  : i === step
                  ? "bg-navy text-white"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {i < step ? <CheckCircle2 className="size-4" /> : i + 1}
            </div>
            <span className={cn("text-sm font-medium whitespace-nowrap", i === step ? "text-foreground" : "text-muted-foreground")}>
              {label}
            </span>
            {i < STEPS.length - 1 && <div className="mx-2 h-px w-8 bg-border sm:w-16" />}
          </div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && (
                <div className="space-y-5 rounded-2xl border bg-card p-6 sm:p-8">
                  <h2 className="font-heading text-lg font-semibold">Shipping Address</h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" required placeholder="Jane" onChange={captureField} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" required placeholder="Smith" onChange={captureField} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" required placeholder="Unit 4, 88 Discovery Way" onChange={captureField} />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" required placeholder="Sydney" onChange={captureField} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input id="state" required placeholder="NSW" onChange={captureField} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zip">Postcode</Label>
                      <Input id="zip" required placeholder="2000" onChange={captureField} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="country">Country</Label>
                      <Input id="country" required placeholder="Australia" onChange={captureField} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" required placeholder="+61 4XX XXX XXX" onChange={captureField} />
                    </div>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-5 rounded-2xl border bg-card p-6 sm:p-8">
                  <h2 className="font-heading text-lg font-semibold">Billing Address</h2>
                  <div className="flex items-center gap-2.5">
                    <Checkbox
                      id="same-billing"
                      checked={sameAsBilling}
                      onCheckedChange={(checked) => setSameAsBilling(checked === true)}
                    />
                    <Label htmlFor="same-billing" className="text-sm font-normal">
                      Same as shipping address
                    </Label>
                  </div>
                  {!sameAsBilling && (
                    <>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="bFirstName">First Name</Label>
                          <Input id="bFirstName" required placeholder="Jane" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bLastName">Last Name</Label>
                          <Input id="bLastName" required placeholder="Smith" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bAddress">Address</Label>
                        <Input id="bAddress" required placeholder="Billing address" />
                      </div>
                    </>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="email">Email for Order Updates</Label>
                    <Input id="email" type="email" required placeholder="you@research-lab.com" onChange={captureField} />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5 rounded-2xl border bg-card p-6 sm:p-8">
                  <h2 className="font-heading text-lg font-semibold">Payment method *</h2>

                  {/* Notice box */}
                  <div className="rounded-xl border-l-4 border-accent bg-lab-blue-light p-4 text-sm text-foreground">
                    Thank you for your order. After checkout, our team will contact you via email or
                    WhatsApp with the payment details required to complete your purchase. Your order
                    will be processed as soon as payment is received.
                  </div>

                  {/* Payment method tiles */}
                  <RadioGroup
                    value={paymentMethod}
                    onValueChange={(v) => v && setPaymentMethod(v)}
                    className="grid grid-cols-2 gap-3 sm:grid-cols-4"
                  >
                    {[
                      { value: "chime",   icon: "🏦", label: "CHIME",   sub: "Pay by bank" },
                      { value: "bitcoin", icon: "₿",  label: "Bitcoin", sub: "BTC crypto" },
                      { value: "usdt",    icon: "₮",  label: "USDT",    sub: "Tether crypto" },
                      { value: "apple",   icon: "",   label: "Apple Pay", sub: "Apple Pay" },
                    ].map((method) => (
                      <Label
                        key={method.value}
                        htmlFor={method.value}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-medium transition-colors sm:flex-col sm:items-center sm:gap-2",
                          paymentMethod === method.value
                            ? "border-accent bg-lab-blue-light text-accent"
                            : "hover:bg-muted"
                        )}
                      >
                        <RadioGroupItem value={method.value} id={method.value} className="sr-only" />
                        {method.value === "apple" ? (
                          <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.42c1.39.07 2.37.74 3.18.8 1.22-.24 2.39-.93 3.7-.84 1.58.12 2.77.72 3.54 1.84-3.25 1.97-2.71 5.9.58 7.06zm-3.03-14.35c-1.72.08-3.12 1.77-2.95 3.52 1.64.12 3.09-1.57 2.95-3.52z"/>
                          </svg>
                        ) : (
                          <span className="text-xl leading-none">{method.icon}</span>
                        )}
                        <div className="text-center">
                          <p className="font-semibold">{method.label}</p>
                          <p className="text-xs text-muted-foreground">{method.sub}</p>
                        </div>
                      </Label>
                    ))}
                  </RadioGroup>

                  {/* Terms checkbox */}
                  <div className="flex items-start gap-2.5 pt-2">
                    <Checkbox
                      id="terms-agree"
                      checked={agreedToTerms}
                      onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
                    />
                    <Label htmlFor="terms-agree" className="text-sm font-normal leading-relaxed">
                      I confirm that I am of legal age and agree to the{" "}
                      <Link href="/policies/terms" className="text-accent underline-offset-2 hover:underline">
                        terms and conditions
                      </Link>
                      .
                    </Label>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Lock className="size-3.5" />
                    Payments are encrypted with 256-bit SSL.
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-10 text-center">
                  <div className="flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="size-8" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold">Order Confirmed</h2>
                  <p className="max-w-md text-muted-foreground">
                    Thank you — your order has been received. Our team will contact you via email
                    or WhatsApp with payment instructions. Your order will be dispatched as soon as
                    payment is confirmed.
                  </p>
                  <p className="font-mono text-sm font-semibold">Order #PL-{orderNumber}</p>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <Button asChild>
                      <Link href="/account">View Order</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/products">Continue Shopping</Link>
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {!isConfirmation && (
            <div className="mt-6 flex items-center justify-between">
              <Button variant="ghost" onClick={back} disabled={step === 0} className="gap-1.5">
                <ChevronLeft className="size-4" />
                Back
              </Button>
              <Button
                size="lg"
                disabled={submitting || (step === 2 && !agreedToTerms)}
                onClick={() => {
                  if (step === 2) {
                    placeOrder();
                  } else {
                    next();
                  }
                }}
              >
                {step === 2 ? (submitting ? "Processing..." : `Place Order — $${grandTotal.toFixed(2)}`) : "Continue"}
              </Button>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        {!isConfirmation && (
          <div className="rounded-2xl border bg-card p-6 lg:sticky lg:top-28 lg:h-fit">
            <h2 className="font-heading text-lg font-semibold">Order Summary</h2>
            <ul className="mt-4 space-y-3">
              {items.map((item) => (
                <li key={item.slug} className="flex items-center gap-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-surface">
                    <Image src={item.image} alt={item.name} fill sizes="48px" className="object-contain p-1" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Qty {item.quantity}</p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <Separator className="my-4" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="tabular-nums">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
            </div>
            <Separator className="my-4" />
            <div className="flex justify-between font-heading text-lg font-bold">
              <span>Total</span>
              <span className="tabular-nums">${grandTotal.toFixed(2)}</span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="size-3.5 text-accent" />
              Secure checkout
              <Truck className="ml-2 size-3.5 text-accent" />
              Fast dispatch
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
