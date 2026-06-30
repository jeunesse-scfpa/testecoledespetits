import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CalendarDays, FileCheck, Shirt, Utensils } from "lucide-react";

export const metadata = {
  title: "Parent Information"
};

export default function ParentInformationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Parent information"
        title="Everyday details for preschool families."
        intro="A practical place for calendars, classroom expectations, handbook links, and reminders that help each day run smoothly."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Card icon={CalendarDays} title="Calendar" description="Placeholder for school year dates, holidays, events, and closure notices." />
          <Card icon={FileCheck} title="Handbook" description="Placeholder for policies, communication expectations, and classroom routines." />
          <Card icon={Utensils} title="Snacks and lunch" description="Placeholder for nutrition guidance, allergies, and full-day lunch notes." />
          <Card icon={Shirt} title="What to bring" description="Placeholder for indoor shoes, weather-ready clothing, backpack items, and labels." />
        </div>
      </Section>
      <Section title="Family communication" intro="Use this section for newsletters, board updates, volunteer opportunities, and teacher notes." tinted>
        <div className="grid gap-5 lg:grid-cols-3">
          <Card title="Monthly updates" description="Placeholder for newsletter links or recent announcements." />
          <Card title="Volunteer opportunities" description="Placeholder for classroom helper, event, and fundraising signups." />
          <Card title="Policies" description="Placeholder for attendance, illness, weather, and safety policies." />
        </div>
      </Section>
    </>
  );
}
