"use client";

import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { CTA } from "@/components/CTA";
import { HomeWelcomeIntro } from "@/components/HomeWelcomeIntro";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { PlayfulBackground } from "@/components/PlayfulBackground";
import { Section } from "@/components/Section";
import { useLanguage } from "@/lib/lang-context";
import { resources } from "@/lib/site";
import {
  BookOpen,
  CalendarDays,
  FileText,
  Mail,
} from "lucide-react";

const resourceIcons = [FileText, CalendarDays, BookOpen, Mail];

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <HomeWelcomeIntro />
      <div className="home-content">
        <section className="relative overflow-hidden bg-cream py-12 sm:py-16 lg:py-20">
          <PlayfulBackground variant="hero" />
          <div className="container-padded relative z-10 grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <p className="hero-enter mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-spruce shadow-sm">
                {t.home.heroBadge}
              </p>
              <h1 className="hero-enter hero-enter-delay-1 text-4xl font-black leading-[1.06] text-spruce sm:text-5xl lg:text-6xl">
                {t.home.heroTitle}
              </h1>
              <p className="hero-enter hero-enter-delay-2 mt-6 max-w-2xl text-lg leading-8 text-ink/74 sm:text-xl">
                {t.home.heroBody}
              </p>
              <div className="hero-enter hero-enter-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/registration">{t.common.registerNow}</Button>
                <Button href="/programs-fees" variant="secondary">{t.common.viewPrograms}</Button>
              </div>
            </div>
            <div className="hero-enter hero-enter-delay-2 relative">
              <PlaceholderImage label="Preschool photo placeholder" />
            </div>
          </div>
        </section>

        <Section eyebrow={t.home.whyEyebrow} title={t.home.whyTitle} intro={t.home.whyIntro}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.reasons.map((reason, i) => (
              <Card key={i} title={reason.title} description={reason.description} />
            ))}
          </div>
        </Section>

        <Section eyebrow={t.home.programsEyebrow} title={t.home.programsTitle} intro={t.home.programsIntro} tinted>
          <div className="grid gap-6 lg:grid-cols-2">
            {t.programsList.map((program) => (
              <Card key={program.title} title={program.title} description={program.description} className="p-7">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-clay">{program.eyebrow}</p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {program.details.map((detail) => (
                    <li key={detail} className="rounded-2xl bg-cream px-4 py-3 text-sm font-bold text-spruce">
                      {detail}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        <Section eyebrow={t.home.resourcesEyebrow} title={t.home.resourcesTitle} intro={t.home.resourcesIntro}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.resources.map((resource, i) => (
              <a key={i} href={resources[i]?.href ?? "#"} className="block">
                <Card
                  title={resource.title}
                  description={resource.description}
                  icon={resourceIcons[i]}
                  className="h-full transition hover:-translate-y-1 hover:border-spruce/20"
                />
              </a>
            ))}
          </div>
        </Section>

        <Section eyebrow={t.home.fundraiserEyebrow} title={t.home.fundraiserTitle} intro={t.home.fundraiserBody} tinted>
          <div className="grid gap-8 rounded-[1.6rem] border border-spruce/10 bg-white p-6 shadow-soft lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:p-8">
            <PlaceholderImage label="Event photo placeholder" className="min-h-72" />
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-clay">{t.home.fundraiserTag}</p>
              <h3 className="mt-3 text-2xl font-black text-spruce sm:text-3xl">{t.home.fundraiserH3}</h3>
              <p className="mt-4 leading-8 text-ink/72">{t.home.fundraiserP}</p>
              <div className="mt-6">
                <Button href="/diamonds-pearls">{t.common.exploreEvent}</Button>
              </div>
            </div>
          </div>
        </Section>

        <Section eyebrow={t.home.communityEyebrow} title={t.home.communityTitle} intro={t.home.communityIntro} tinted>
          <div className="grid gap-5 md:grid-cols-3">
            {t.sponsorTypes.map((type, i) => (
              <Card key={i} title={type.title} description={type.description} />
            ))}
          </div>
        </Section>

        <CTA />
      </div>
    </>
  );
}
