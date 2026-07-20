"use client";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { useLanguage } from "@/lib/lang-context";

export default function RegistrationPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader eyebrow={t.registration.eyebrow} title={t.registration.title} intro={t.registration.intro} />
      <Section>
        <div className="grid gap-5 md:grid-cols-4">
          {t.registration.steps.map((step, index) => (
            <Card key={index} title={`${t.registration.stepLabel} ${index + 1}`} description={step} />
          ))}
        </div>
      </Section>
      <Section title={t.registration.docsTitle} intro={t.registration.docsIntro} tinted>
        <div className="rounded-[1.5rem] border border-spruce/10 bg-white p-6 shadow-soft">
          <div className="grid gap-4 md:grid-cols-3">
            {t.registration.docs.map((item) => (
              <div key={item} className="rounded-2xl bg-cream p-5">
                <p className="font-black text-spruce">{item}</p>
                <p className="mt-2 text-sm leading-6 text-ink/68">{t.common.documentPlaceholder}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Button href="/contact">{t.common.askAvailability}</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
