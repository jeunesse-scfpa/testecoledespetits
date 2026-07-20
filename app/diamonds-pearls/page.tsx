"use client";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PlayfulBackground } from "@/components/PlayfulBackground";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Section } from "@/components/Section";
import { useLanguage } from "@/lib/lang-context";
import { CalendarDays, HeartHandshake, Sparkles } from "lucide-react";

export default function DiamondsPearlsPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden bg-cream py-14 sm:py-20">
        <PlayfulBackground variant="event" />
        <div className="container-padded relative z-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="hero-enter mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-spruce shadow-sm">
              {t.diamonds.badge}
            </p>
            <h1 className="hero-enter hero-enter-delay-1 text-4xl font-black leading-[1.06] text-spruce sm:text-5xl lg:text-6xl">
              {t.diamonds.title}
            </h1>
            <p className="hero-enter hero-enter-delay-2 mt-6 max-w-2xl text-lg leading-8 text-ink/74 sm:text-xl">
              {t.diamonds.body}
            </p>
            <div className="hero-enter hero-enter-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">{t.common.contactUs}</Button>
              <Button href="/sponsors-fundraising" variant="secondary">{t.common.supportPreschool}</Button>
            </div>
          </div>
          <div className="hero-enter hero-enter-delay-2 rounded-[1.75rem] border border-spruce/10 bg-white p-6 shadow-soft">
            <div className="rounded-[1.4rem] bg-cream p-6">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-clay">{t.diamonds.detailsEyebrow}</p>
              <h2 className="mt-3 text-2xl font-black text-spruce">{t.diamonds.detailsTitle}</h2>
              <div className="mt-6 grid gap-3">
                {t.diamonds.detailItems.map((item) => (
                  <p key={item} className="rounded-2xl bg-white px-4 py-3 text-sm font-bold text-ink/70">{item}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow={t.diamonds.whyEyebrow} title={t.diamonds.whyTitle} intro={t.diamonds.whyIntro}>
        <div className="grid gap-5 md:grid-cols-3">
          <Card icon={Sparkles} title={t.diamonds.learningTitle} description={t.diamonds.learningDesc} />
          <Card icon={HeartHandshake} title={t.diamonds.communityTitle} description={t.diamonds.communityDesc} />
          <Card icon={CalendarDays} title={t.diamonds.momentumTitle} description={t.diamonds.momentumDesc} />
        </div>
      </Section>

      <Section eyebrow={t.diamonds.highlightsEyebrow} title={t.diamonds.highlightsTitle} intro={t.diamonds.highlightsIntro} tinted>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.eventHighlights.map((highlight, i) => (
            <Card key={i} title={highlight.title} description={highlight.description} />
          ))}
        </div>
      </Section>

      <Section eyebrow={t.diamonds.sponsorEyebrow} title={t.diamonds.sponsorTitle} intro={t.diamonds.sponsorIntro}>
        <div className="grid gap-5 md:grid-cols-3">
          {t.sponsorTypes.map((type, i) => (
            <Card key={i} title={type.title} description={type.description} />
          ))}
        </div>
      </Section>

      <section className="py-14 sm:py-20">
        <div className="container-padded">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-[1.75rem] bg-spruce p-6 text-white shadow-soft sm:p-10">
              <PlayfulBackground variant="event" />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-butter">{t.diamonds.ctaBadge}</p>
                  <h2 className="mt-3 text-3xl font-black sm:text-4xl">{t.diamonds.ctaTitle}</h2>
                  <p className="mt-4 max-w-2xl leading-7 text-white/78">{t.diamonds.ctaBody}</p>
                </div>
                <Button href="/contact" className="bg-white text-spruce hover:bg-cream">
                  {t.common.contactUs}
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
