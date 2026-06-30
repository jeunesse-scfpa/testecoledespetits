import { Button } from "@/components/Button";
import { site } from "@/lib/site";

export function CTA() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container-padded">
        <div className="grid gap-8 rounded-[1.75rem] bg-spruce p-6 text-white shadow-soft sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-butter">Ready to connect?</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Start with a conversation or registration inquiry.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/78">
              Ask about current availability, classroom fit, and next steps for your family.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button href="/registration" className="bg-white text-spruce hover:bg-cream">
              Register Now
            </Button>
            <Button href="/contact" variant="secondary" className="border-white/30 bg-white/10 text-white hover:bg-white/16">
              Contact {site.name}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
