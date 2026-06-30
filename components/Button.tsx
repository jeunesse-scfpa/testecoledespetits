import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition duration-300 ease-out hover:-translate-y-1 active:translate-y-0",
        variant === "primary" &&
          "bg-spruce text-white shadow-soft hover:bg-ink hover:shadow-[0_18px_45px_rgba(35,68,60,0.22)]",
        variant === "secondary" &&
          "border border-spruce/20 bg-white text-spruce hover:border-spruce/40 hover:bg-cream hover:shadow-[0_16px_38px_rgba(36,48,44,0.10)]",
        variant === "ghost" && "text-spruce hover:bg-white/70",
        className
      )}
    >
      {children}
      {variant !== "ghost" && <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />}
    </Link>
  );
}
