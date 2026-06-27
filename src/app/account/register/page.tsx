import type { Metadata } from "next";
import Link from "next/link";
import { FlaskConical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a Prime Labs account to track orders, save addresses, and build your research wishlist.",
  alternates: { canonical: "/account/register" },
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <Reveal>
        <div className="text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-lab-blue-light text-accent">
            <FlaskConical className="size-6" />
          </div>
          <h1 className="mt-4 font-heading text-2xl font-bold">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track orders, access lab reports, and save your research compound lists.
          </p>
        </div>

        <form className="mt-8 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" required placeholder="Jane" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" required placeholder="Smith" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" required placeholder="you@research-lab.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required placeholder="••••••••" />
          </div>
          <div className="flex items-start gap-2.5">
            <Checkbox id="research-use" required className="mt-0.5" />
            <Label htmlFor="research-use" className="text-xs font-normal leading-snug text-muted-foreground">
              I confirm I am purchasing for laboratory research purposes and agree to the{" "}
              <Link href="/policies/research-disclaimer" className="text-accent hover:underline">
                Research Use Disclaimer
              </Link>{" "}
              and{" "}
              <Link href="/policies/terms" className="text-accent hover:underline">
                Terms of Service
              </Link>
              .
            </Label>
          </div>
          <Button type="submit" size="lg" className="w-full" asChild>
            <Link href="/account">Create Account</Link>
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/account/login" className="font-medium text-accent hover:underline">
            Sign in
          </Link>
        </p>
      </Reveal>
    </div>
  );
}
