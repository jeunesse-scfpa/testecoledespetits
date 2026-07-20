"use client";

import { Card } from "@/components/Card";
import { CTA } from "@/components/CTA";
import { PageHeader } from "@/components/PageHeader";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Section } from "@/components/Section";
import { useLanguage } from "@/lib/lang-context";
import { HeartHandshake, Languages, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader eyebrow={t.about.eyebrow} title={t.about.title} intro={t.about.intro} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <PlaceholderImage label="Classroom photo placeholder" />
          <div>
            <h2 className="text-3xl font-black text-spruce sm:text-4xl">{t.about.sectionTitle}</h2>
            <p className="mt-5 leading-8 text-ink/74">{t.about.p1}</p>
            <p className="mt-4 leading-8 text-ink/74">{t.about.p2}</p>
          </div>
        </div>
      </Section>
      <Section title={t.about.guidesTitle} tinted>
        <div className="grid gap-5 md:grid-cols-3">
          <Card icon={Languages} title={t.about.bilingualTitle} description={t.about.bilingualDesc} />
          <Card icon={ShieldCheck} title={t.about.trustTitle} description={t.about.trustDesc} />
          <Card icon={HeartHandshake} title={t.about.familyTitle} description={t.about.familyDesc} />
        </div>
      </Section>
      <CTA />
    </>
  );
}
