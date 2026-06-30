import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { CTA } from "@/components/CTA";
import { HomeWelcomeIntro } from "@/components/HomeWelcomeIntro";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { PlayfulBackground } from "@/components/PlayfulBackground";
import { Section } from "@/components/Section";
import { programs, reasons, resources, site, sponsorTypes } from "@/lib/site";

export default function Home() {
  return (
    <>
      <HomeWelcomeIntro />
      <div className="home-content">
        <section className="relative overflow-hidden bg-cream py-12 sm:py-16 lg:py-20">
          <PlayfulBackground variant="hero" />
          <div className="container-padded relative z-10 grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <p className="hero-enter mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-spruce shadow-sm">
                {site.ages} • Prince Albert, Saskatchewan
              </p>
              <h1 className="hero-enter hero-enter-delay-1 text-4xl font-black leading-[1.06] text-spruce sm:text-5xl lg:text-6xl">
                English-French Bilingual Preschool in Prince Albert
              </h1>
              <p className="hero-enter hero-enter-delay-2 mt-6 max-w-2xl text-lg leading-8 text-ink/74 sm:text-xl">
                L'École des Petits helps children ages 3-5 grow through play, language, creativity, and community in a warm preschool setting.
              </p>
              <div className="hero-enter hero-enter-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/registration">Register Now</Button>
                <Button href="/programs-fees" variant="secondary">View Programs & Fees</Button>
              </div>
            </div>
            <div className="hero-enter hero-enter-delay-2 relative">
              <PlaceholderImage label="Preschool photo placeholder" />
            </div>
          </div>
        </section>

        <Section
          eyebrow="Why choose us"
          title="Why Choose L'École des Petits?"
          intro="Families choose the preschool for a balanced early-learning experience: bilingual exposure, gentle routines, and meaningful play."
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => (
              <Card key={reason.title} {...reason} />
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Programs"
          title="Programs at a glance"
          intro="Flexible preschool options are designed to support children as they build confidence, friendships, and readiness for the next step."
          tinted
        >
          <div className="grid gap-6 lg:grid-cols-2">
            {programs.map((program) => (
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

        <Section
          eyebrow="Parent resources"
          title="Helpful links for families"
          intro="Quick access to the information families ask for most often. Final files can be connected once board-approved documents are ready."
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {resources.map((resource) => (
              <a key={resource.title} href={resource.href} className="block">
                <Card {...resource} className="h-full transition hover:-translate-y-1 hover:border-spruce/20" />
              </a>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Signature fundraiser"
          title="Diamonds & Pearls: A Night Out for the Girls"
          intro="A highly anticipated annual ladies night fundraiser celebrating the women of our community while supporting early childhood education at L'École des Petits."
          tinted
        >
          <div className="grid gap-8 rounded-[1.6rem] border border-spruce/10 bg-white p-6 shadow-soft lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:p-8">
            <PlaceholderImage label="Event photo placeholder" className="min-h-72" />
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-clay">Community • Celebration • Support</p>
              <h3 className="mt-3 text-2xl font-black text-spruce sm:text-3xl">The preschool's signature annual fundraiser</h3>
              <p className="mt-4 leading-8 text-ink/72">
                Each year, Diamonds & Pearls brings people together for an evening of connection and support. Funds raised help strengthen the preschool experience for young learners and support the continued growth of bilingual early childhood education in Prince Albert.
              </p>
              <div className="mt-6">
                <Button href="/diamonds-pearls">Explore Diamonds & Pearls</Button>
              </div>
            </div>
          </div>
        </Section>

        <Section
          eyebrow="Community"
          title="Supported by families, sponsors, and local partners"
          intro="The preschool community is strengthened by volunteers, fundraising, and local support."
          tinted
        >
          <div className="grid gap-5 md:grid-cols-3">
            {sponsorTypes.map((type) => (
              <Card key={type.title} {...type} />
            ))}
          </div>
        </Section>

        <CTA />
      </div>
    </>
  );
}
