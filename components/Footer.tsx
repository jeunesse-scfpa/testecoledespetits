"use client";

import Link from "next/link";
import { navItems, site } from "@/lib/site";
import { useLanguage } from "@/lib/lang-context";

export function Footer() {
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
    <footer className="border-t border-spruce/10 bg-white">
      <div className="container-padded grid gap-10 py-12 md:grid-cols-[1.1fr_0.9fr_1fr]">
        <div>
          <p className="text-2xl font-black text-spruce">{site.name}</p>
          <p className="mt-3 max-w-sm leading-7 text-ink/70">{t.footer.tagline}</p>
        </div>
        <div>
          <p className="font-black text-spruce">{t.footer.explore}</p>
          <div className="mt-4 grid gap-2">
            {navItems.slice(1).map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-semibold text-ink/68 hover:text-spruce">
                {navLabels[item.href] ?? item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-black text-spruce">{t.footer.contact}</p>
          <div className="mt-4 grid gap-3">
            <a href={`tel:${site.phone.replace(/\D/g, "")}`} className="text-sm font-semibold leading-6 text-ink/68 hover:text-spruce">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="text-sm font-semibold leading-6 text-ink/68 hover:text-spruce">{site.email}</a>
            <a href="https://maps.google.com/?q=2051%2015th%20Avenue%20East%20Prince%20Albert%20SK" className="text-sm font-semibold leading-6 text-ink/68 hover:text-spruce">{site.address}</a>
          </div>
        </div>
      </div>
      <div className="border-t border-spruce/10 py-5">
        <div className="container-padded flex flex-col gap-2 text-sm text-ink/56 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. {t.footer.copyright}</p>
          <p>{t.footer.bilingualLabel}</p>
        </div>
      </div>
    </footer>
  );
}
