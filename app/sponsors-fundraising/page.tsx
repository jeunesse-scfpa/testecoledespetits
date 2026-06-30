import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { sponsorTypes } from "@/lib/site";

export const metadata = {
  title: "Sponsors & Fundraising"
};

export default function SponsorsFundraisingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sponsors & fundraising"
        title="Community support makes preschool experiences richer."
        intro="This page can recognize sponsors, explain current fundraisers, and invite local partners to support early learning."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {sponsorTypes.map((type) => (
            <Card key={type.title} {...type} />
          ))}
        </div>
      </Section>
      <Section title="Sponsor recognition" intro="Add approved logos, sponsor levels, and thank-you messages here." tinted>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["Sponsor logo", "Sponsor logo", "Sponsor logo", "Sponsor logo"].map((item, index) => (
            <div key={`${item}-${index}`} className="flex min-h-32 items-center justify-center rounded-[1.25rem] border border-dashed border-spruce/20 bg-white text-sm font-bold text-ink/48">
              {item}
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/contact">Become a Sponsor</Button>
        </div>
      </Section>
    </>
  );
}
