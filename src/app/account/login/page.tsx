import type { Metadata } from "next";
import Link from "next/link";
import { FlaskConical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Prime Labs account to view orders, track shipments, and manage your wishlist.",
  alternates: { canonical: "/account/login" },
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <Reveal>
        <div className="text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-lab-blue-light text-accent">
            <FlaskConical className="size-6" />
          </div>
          <h1 className="mt-4 font-heading text-2xl font-bold">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to access your orders, lab reports, and saved research lists.
          </p>
        </div>

        <form className="mt-8 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" required placeholder="you@research-lab.com" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link href="#" className="text-xs font-medium text-accent hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input id="password" type="password" required placeholder="••••••••" />
          </div>
          <Button type="submit" size="lg" className="w-full" asChild>
            <Link href="/account">Sign In</Link>
          </Button>
        </form>

        <div className="my-6 flex items-center gap-4">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">OR</span>
          <Separator className="flex-1" />
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Don&rsquo;t have an account?{" "}
          <Link href="/account/register" className="font-medium text-accent hover:underline">
            Create one
          </Link>
        </p>
      </Reveal>
    </div>
  );
}
