"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { clsx } from "clsx";
import { Button } from "@/components/Button";
import { LangToggle } from "@/components/LangToggle";
import { useLanguage } from "@/lib/lang-context";
import { navItems } from "@/lib/site";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const navLabels: Record<string, string> = {
    "/": t.nav.home,
    "/about": t.nav.about,
    "/programs-fees": t.nav.programs,
    "/registration": t.nav.registration,
    "/parent-information": t.nav.parentInfo,
    "/sponsors-fundraising": t.nav.sponsors,
    "/diamonds-pearls": t.nav.diamonds,
    "/contact": t.nav.contact,
  };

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
            <span className="block text-base font-black text-spruce sm:text-lg">{t.common.siteName}</span>
            <span className="block text-xs font-semibold text-ink/62">{t.nav.subtitle}</span>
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
              {navLabels[item.href] ?? item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <LangToggle />
          <Button href="/registration" className="min-h-11 px-5 py-2">
            {t.nav.register}
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LangToggle />
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-spruce/15 bg-white text-spruce"
            type="button"
            aria-expanded={open}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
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
                {navLabels[item.href] ?? item.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-spruce/10 pt-4">
              <Link
                href="/registration"
                onClick={() => setOpen(false)}
                className="group inline-flex w-full min-h-12 items-center justify-center gap-2 rounded-full bg-spruce px-6 py-3 text-sm font-bold text-white shadow-soft transition duration-300 ease-out hover:-translate-y-1 hover:bg-ink"
              >
                {t.nav.register}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
