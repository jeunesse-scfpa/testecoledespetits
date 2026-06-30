import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { programs } from "@/lib/site";

export const metadata = {
  title: "Programs & Fees"
};

export default function ProgramsFeesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Programs & fees"
        title="Preschool options for growing learners."
        intro="Half-day and full-day options give families flexibility while children experience a play-based bilingual preschool program."
      />
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {programs.map((program) => (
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
      <Section title="Fee information" intro="Current tuition, registration fees, subsidy notes, and payment policies should be reviewed and approved before publication." tinted>
        <div className="grid gap-5 md:grid-cols-3">
          <Card title="Monthly tuition" description="Placeholder for board-approved monthly rates by program option." />
          <Card title="Registration fee" description="Placeholder for any non-refundable registration or materials fee." />
          <Card title="Subsidy and receipts" description="Placeholder for subsidy guidance, tax receipt timing, and payment methods." />
        </div>
        <div className="mt-8">
          <Button href="/registration">Start Registration</Button>
        </div>
      </Section>
    </>
  );
}
