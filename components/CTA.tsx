"use client";

import { Button } from "@/components/Button";
import { useLanguage } from "@/lib/lang-context";

export function CTA() {
  const { t } = useLanguage();

  return (
    <section className="py-14 sm:py-20">
      <div className="container-padded">
        <div className="grid gap-8 rounded-[1.75rem] bg-spruce p-6 text-white shadow-soft sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-butter">{t.cta.badge}</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">{t.cta.title}</h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/78">{t.cta.body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button href="/registration" className="bg-white text-spruce hover:bg-cream">
              {t.common.registerNow}
            </Button>
            <Button href="/contact" variant="secondary" className="border-white/30 bg-white/10 text-white hover:bg-white/16">
              {t.cta.contactBtn} {t.common.siteName}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
