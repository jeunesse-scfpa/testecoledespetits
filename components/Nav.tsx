"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { clsx } from "clsx";
import { Button } from "@/components/Button";
import { navItems, site } from "@/lib/site";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-spruce/10 bg-cream/92 backdrop-blur">
      <nav className="container-padded flex min-h-20 items-center justify-between gap-4" aria-label="Main navigation">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-spruce/10 transition group-hover:-translate-y-0.5 group-hover:shadow-md">
            <Image
              src="/lecole-des-petits-logo.png"
              alt="L'École des Petits Prince Albert logo"
              width={96}
              height={96}
              priority
              className="h-full w-full object-cover"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-black text-spruce sm:text-lg">{site.name}</span>
            <span className="block text-xs font-semibold text-ink/62">Bilingual Preschool</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "rounded-full px-3 py-2 text-sm font-bold transition hover:bg-white hover:text-spruce",
                pathname === item.href ? "bg-white text-spruce shadow-sm" : "text-ink/72"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button href="/registration" className="min-h-11 px-5 py-2">
            Register
          </Button>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-spruce/15 bg-white text-spruce lg:hidden"
          type="button"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-spruce/10 bg-cream lg:hidden">
          <div className="container-padded grid gap-2 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={clsx(
                  "rounded-2xl px-4 py-3 text-base font-bold",
                  pathname === item.href ? "bg-white text-spruce" : "text-ink/76"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
