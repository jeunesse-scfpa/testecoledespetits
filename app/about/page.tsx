import { Card } from "@/components/Card";
import { CTA } from "@/components/CTA";
import { PageHeader } from "@/components/PageHeader";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Section } from "@/components/Section";
import { HeartHandshake, Languages, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the preschool"
        title="A welcoming bilingual start for young learners."
        intro="L'École des Petits offers an English-French preschool environment where children are encouraged to explore, communicate, create, and belong."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <PlaceholderImage label="Classroom photo placeholder" />
          <div>
            <h2 className="text-3xl font-black text-spruce sm:text-4xl">Warm, community-minded early learning</h2>
            <p className="mt-5 leading-8 text-ink/74">
              The preschool introduces children to French language and culture through everyday routines, stories, songs, and play. Children learn at their own pace while developing independence, curiosity, and positive relationships.
            </p>
            <p className="mt-4 leading-8 text-ink/74">
              Our small class sizes, consistent daily rhythms, and supportive educators help every child feel seen and valued. Whether it is a child's first time in a group setting or a step toward kindergarten, L'École des Petits meets them where they are.
            </p>
          </div>
        </div>
      </Section>
      <Section title="What guides the classroom" tinted>
        <div className="grid gap-5 md:grid-cols-3">
          <Card icon={Languages} title="Bilingual confidence" description="French is introduced naturally and positively through songs, routines, stories, and conversation." />
          <Card icon={ShieldCheck} title="Trust and care" description="Predictable rhythms, clear expectations, and caring adults help children feel secure." />
          <Card icon={HeartHandshake} title="Family partnership" description="Communication with families supports each child and strengthens the preschool community." />
        </div>
      </Section>
      <CTA />
    </>
  );
}
