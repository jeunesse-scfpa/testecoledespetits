"use client";

import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { useLanguage } from "@/lib/lang-context";
import { CalendarDays, FileCheck, Shirt, Utensils } from "lucide-react";

export default function ParentInformationPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader eyebrow={t.parentInfo.eyebrow} title={t.parentInfo.title} intro={t.parentInfo.intro} />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Card icon={CalendarDays} title={t.parentInfo.calendarTitle} description={t.parentInfo.calendarDesc} />
          <Card icon={FileCheck} title={t.parentInfo.handbookTitle} description={t.parentInfo.handbookDesc} />
          <Card icon={Utensils} title={t.parentInfo.snacksTitle} description={t.parentInfo.snacksDesc} />
          <Card icon={Shirt} title={t.parentInfo.bringTitle} description={t.parentInfo.bringDesc} />
        </div>
      </Section>
      <Section title={t.parentInfo.commTitle} intro={t.parentInfo.commIntro} tinted>
        <div className="grid gap-5 lg:grid-cols-3">
          <Card title={t.parentInfo.updatesTitle} description={t.parentInfo.updatesDesc} />
          <Card title={t.parentInfo.volunteerTitle} description={t.parentInfo.volunteerDesc} />
          <Card title={t.parentInfo.policiesTitle} description={t.parentInfo.policiesDesc} />
        </div>
      </Section>
    </>
  );
}
