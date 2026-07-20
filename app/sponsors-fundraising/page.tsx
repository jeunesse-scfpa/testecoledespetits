"use client";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { useLanguage } from "@/lib/lang-context";

export default function SponsorsFundraisingPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader eyebrow={t.sponsors.eyebrow} title={t.sponsors.title} intro={t.sponsors.intro} />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {t.sponsorTypes.map((type, i) => (
            <Card key={i} title={type.title} description={type.description} />
          ))}
        </div>
      </Section>
      <Section title={t.sponsors.recognitionTitle} intro={t.sponsors.recognitionIntro} tinted>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex min-h-32 items-center justify-center rounded-[1.25rem] border border-dashed border-spruce/20 bg-white text-sm font-bold text-ink/48">
              {t.common.sponsorLogo}
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/contact">{t.common.becomeASponsor}</Button>
        </div>
      </Section>
    </>
  );
}
