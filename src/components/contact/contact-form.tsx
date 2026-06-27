"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SITE } from "@/lib/data";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-10 text-center">
        <CheckCircle2 className="size-10 text-emerald-500" />
        <h3 className="font-heading text-lg font-semibold">Message sent</h3>
        <p className="text-sm text-muted-foreground">
          Thanks for reaching out — our research support team replies within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(false);
        const formData = new FormData(e.currentTarget);
        formData.append("_subject", "New Contact Form Submission — Prime Labs");

        try {
          const res = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: formData,
          });
          if (!res.ok) throw new Error("Request failed");
          setSubmitted(true);
        } catch {
          setError(true);
        } finally {
          setSubmitting(false);
        }
      }}
      className="space-y-5 rounded-2xl border bg-card p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" name="name" required placeholder="Dr. Jane Smith" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" name="email" type="email" required placeholder="you@research-lab.com" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="topic">Topic</Label>
        <Select name="topic" defaultValue="general">
          <SelectTrigger id="topic" className="w-full">
            <SelectValue placeholder="Select a topic" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="general">General Inquiry</SelectItem>
            <SelectItem value="order">Order Status</SelectItem>
            <SelectItem value="lab-report">Lab Report Request</SelectItem>
            <SelectItem value="wholesale">Wholesale / Bulk Research Orders</SelectItem>
            <SelectItem value="technical">Technical / Formulation Question</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" required rows={5} placeholder="How can our research support team help?" />
      </div>

      {error && (
        <p className="text-sm text-destructive">
          Something went wrong sending your message. Please try again or email us directly at{" "}
          {SITE.email}.
        </p>
      )}

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitting}>
        {submitting && <Loader2 className="size-4 animate-spin" />}
        {submitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
