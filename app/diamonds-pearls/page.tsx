import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PlayfulBackground } from "@/components/PlayfulBackground";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Section } from "@/components/Section";
import { eventHighlights, sponsorTypes } from "@/lib/site";
import { CalendarDays, HeartHandshake, Sparkles } from "lucide-react";

export const metadata = {
  title: "Diamonds & Pearls"
};

export default function DiamondsPearlsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream py-14 sm:py-20">
        <PlayfulBackground variant="event" />
        <div className="container-padded relative z-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="hero-enter mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-spruce shadow-sm">
              Signature annual fundraiser
            </p>
            <h1 className="hero-enter hero-enter-delay-1 text-4xl font-black leading-[1.06] text-spruce sm:text-5xl lg:text-6xl">
              Diamonds & Pearls: A Night Out for the Girls
            </h1>
            <p className="hero-enter hero-enter-delay-2 mt-6 max-w-2xl text-lg leading-8 text-ink/74 sm:text-xl">
              A highly anticipated annual ladies night fundraiser celebrating the women of our community while supporting early childhood education at L'École des Petits.
            </p>
            <div className="hero-enter hero-enter-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Contact us to learn more</Button>
              <Button href="/sponsors-fundraising" variant="secondary">Support the Preschool</Button>
            </div>
          </div>
          <div className="hero-enter hero-enter-delay-2 rounded-[1.75rem] border border-spruce/10 bg-white p-6 shadow-soft">
            <div className="rounded-[1.4rem] bg-cream p-6">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-clay">Event details</p>
              <h2 className="mt-3 text-2xl font-black text-spruce">Date, location, ticket information, sponsorship opportunities, and event details will be announced soon.</h2>
              <div className="mt-6 grid gap-3">
                {["Date to be confirmed", "Location to be confirmed", "Ticket price to be confirmed", "Sponsor names to be confirmed"].map((item) => (
                  <p key={item} className="rounded-2xl bg-white px-4 py-3 text-sm font-bold text-ink/70">
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Why it matters"
        title="An evening of connection, celebration, and support."
        intro="Each year, Diamonds & Pearls brings our community together for an evening of connection, celebration, and support. Funds raised help strengthen the preschool experience for young learners and support the continued growth of bilingual early childhood education in Prince Albert."
      >
        <div className="grid gap-5 md:grid-cols-3">
          <Card icon={Sparkles} title="Stronger learning spaces" description="Funds raised can support classroom resources, creative materials, enrichment opportunities, and special preschool experiences." />
          <Card icon={HeartHandshake} title="Community connection" description="The event celebrates local women, families, businesses, and supporters who believe in early childhood education." />
          <Card icon={CalendarDays} title="Annual momentum" description="As a signature fundraiser, Diamonds & Pearls helps create steady support for preschool priorities each year." />
        </div>
      </Section>

      <Section
        eyebrow="Event highlights"
        title="A polished night out with meaningful purpose"
        intro="Exact event features will be confirmed closer to the event. These placeholders can be updated once the committee finalizes the schedule."
        tinted
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {eventHighlights.map((highlight) => (
            <Card key={highlight.title} {...highlight} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Sponsor and support"
        title="Help make the evening possible"
        intro="Sponsors, donors, volunteers, and attendees all play an important role in the success of Diamonds & Pearls and the preschool community it supports."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {sponsorTypes.map((type) => (
            <Card key={type.title} {...type} />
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
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-butter">Event details coming soon</p>
                  <h2 className="mt-3 text-3xl font-black sm:text-4xl">Contact us to learn more.</h2>
                  <p className="mt-4 max-w-2xl leading-7 text-white/78">
                    Date, location, ticket information, sponsorship opportunities, and event schedule details will be shared once confirmed.
                  </p>
                </div>
                <Button href="/contact" className="bg-white text-spruce hover:bg-cream">
                  Contact us to learn more
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
