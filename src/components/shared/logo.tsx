import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center group", className)}>
      <Image
        src="/logo.png"
        alt="Prime Labs"
        width={300}
        height={191}
        priority
        className="h-9 w-auto"
      />
    </Link>
  );
}
