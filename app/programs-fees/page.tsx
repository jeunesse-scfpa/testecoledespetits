"use client";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { useLanguage } from "@/lib/lang-context";

export default function ProgramsFeesPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader eyebrow={t.programsPage.eyebrow} title={t.programsPage.title} intro={t.programsPage.intro} />
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {t.programsList.map((program) => (
            <Card key={program.title} title={program.title} description={program.description} className="p-7">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-clay">{program.eyebrow}</p>
              <ul className="grid gap-3">
                {program.details.map((detail) => (
                  <li key={detail} className="rounded-2xl bg-cream px-4 py-3 font-semibold text-ink/76">{detail}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>
      <Section title={t.programsPage.feesTitle} intro={t.programsPage.feesIntro} tinted>
        <div className="grid gap-5 md:grid-cols-3">
          <Card title={t.programsPage.tuitionTitle} description={t.programsPage.tuitionDesc} />
          <Card title={t.programsPage.regFeeTitle} description={t.programsPage.regFeeDesc} />
          <Card title={t.programsPage.subsidyTitle} description={t.programsPage.subsidyDesc} />
        </div>
        <div className="mt-8">
          <Button href="/registration">{t.common.startRegistration}</Button>
        </div>
      </Section>
    </>
  );
}
