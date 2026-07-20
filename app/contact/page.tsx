"use client";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { useLanguage } from "@/lib/lang-context";
import { site } from "@/lib/site";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  const { t } = useLanguage();

  const contactCards = [
    { label: t.contact.phone, value: site.phone, href: `tel:${site.phone.replace(/\D/g, "")}`, icon: Phone },
    { label: t.contact.email, value: site.email, href: `mailto:${site.email}`, icon: Mail },
    { label: t.contact.address, value: site.address, href: "https://maps.google.com/?q=2051%2015th%20Avenue%20East%20Prince%20Albert%20SK", icon: MapPin },
  ];

  return (
    <>
      <PageHeader eyebrow={t.contact.eyebrow} title={t.contact.title} intro={t.contact.intro} />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-4">
            {contactCards.map((item) => (
              <a key={item.label} href={item.href} className="block">
                <Card icon={item.icon} title={item.label} description={item.value} className="transition hover:-translate-y-1 hover:border-spruce/20" />
              </a>
            ))}
          </div>
          <form className="rounded-[1.5rem] border border-spruce/10 bg-white p-6 shadow-soft" aria-label="Contact form prototype">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-spruce">
                {t.contact.nameLabel}
                <input className="rounded-2xl border border-spruce/15 bg-cream px-4 py-3 text-base font-medium text-ink" placeholder={t.contact.namePlaceholder} />
              </label>
              <label className="grid gap-2 text-sm font-bold text-spruce">
                {t.contact.emailLabel}
                <input type="email" className="rounded-2xl border border-spruce/15 bg-cream px-4 py-3 text-base font-medium text-ink" placeholder="you@example.com" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-spruce">
                {t.contact.phoneLabel}
                <input className="rounded-2xl border border-spruce/15 bg-cream px-4 py-3 text-base font-medium text-ink" placeholder="306-000-0000" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-spruce">
                {t.contact.topicLabel}
                <select className="rounded-2xl border border-spruce/15 bg-cream px-4 py-3 text-base font-medium text-ink" defaultValue="">
                  <option value="" disabled>{t.contact.topicPlaceholder}</option>
                  {t.contact.topicOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-bold text-spruce">
              {t.contact.messageLabel}
              <textarea className="min-h-36 rounded-2xl border border-spruce/15 bg-cream px-4 py-3 text-base font-medium text-ink" placeholder={t.contact.messagePlaceholder} />
            </label>
            <div className="mt-6">
              <Button href="/contact">{t.common.sendMessage}</Button>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink/58">{t.contact.formNote}</p>
          </form>
        </div>
      </Section>
    </>
  );
}
