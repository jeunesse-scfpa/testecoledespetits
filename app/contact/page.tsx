import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { contactCards } from "@/lib/site";

export const metadata = {
  title: "Contact"
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We'd be happy to hear from you."
        intro="Reach out with questions about registration, program options, availability, sponsorship, or parent information."
      />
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
                Parent/guardian name
                <input className="rounded-2xl border border-spruce/15 bg-cream px-4 py-3 text-base font-medium text-ink" placeholder="Your name" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-spruce">
                Email
                <input type="email" className="rounded-2xl border border-spruce/15 bg-cream px-4 py-3 text-base font-medium text-ink" placeholder="you@example.com" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-spruce">
                Phone
                <input className="rounded-2xl border border-spruce/15 bg-cream px-4 py-3 text-base font-medium text-ink" placeholder="306-000-0000" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-spruce">
                Topic
                <select className="rounded-2xl border border-spruce/15 bg-cream px-4 py-3 text-base font-medium text-ink" defaultValue="">
                  <option value="" disabled>Select a topic</option>
                  <option>Registration</option>
                  <option>Programs and fees</option>
                  <option>Parent information</option>
                  <option>Sponsorship</option>
                </select>
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-bold text-spruce">
              Message
              <textarea className="min-h-36 rounded-2xl border border-spruce/15 bg-cream px-4 py-3 text-base font-medium text-ink" placeholder="How can we help?" />
            </label>
            <div className="mt-6">
              <Button href="/contact">Send Message</Button>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink/58">Prototype only: this form is not connected yet.</p>
          </form>
        </div>
      </Section>
    </>
  );
}
