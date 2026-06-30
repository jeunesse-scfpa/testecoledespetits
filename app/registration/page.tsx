import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";

export const metadata = {
  title: "Registration"
};

const steps = [
  "Review program options and current availability.",
  "Complete the registration package or waitlist inquiry.",
  "Submit required documents and registration fee, if applicable.",
  "Connect with the preschool to confirm start dates and next steps."
];

export default function RegistrationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Registration"
        title="A clear path to joining the preschool."
        intro="Use this page for registration details, waitlist guidance, required documents, and next steps for new families."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => (
            <Card key={step} title={`Step ${index + 1}`} description={step} />
          ))}
        </div>
      </Section>
      <Section title="Registration documents" intro="Final forms can be linked here once the preschool board approves the current registration package." tinted>
        <div className="rounded-[1.5rem] border border-spruce/10 bg-white p-6 shadow-soft">
          <div className="grid gap-4 md:grid-cols-3">
            {["Registration package", "Parent handbook", "Medical and emergency information"].map((item) => (
              <div key={item} className="rounded-2xl bg-cream p-5">
                <p className="font-black text-spruce">{item}</p>
                <p className="mt-2 text-sm leading-6 text-ink/68">Document link placeholder</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Button href="/contact">Ask About Availability</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
