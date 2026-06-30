import { clsx } from "clsx";
import { PlayfulBackground } from "@/components/PlayfulBackground";
import { ScrollReveal } from "@/components/ScrollReveal";

type SectionProps = {
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
  tinted?: boolean;
};

export function Section({ eyebrow, title, intro, children, className, tinted = false }: SectionProps) {
  return (
    <section className={clsx("relative py-14 sm:py-20", tinted && "bg-white/68", className)}>
      {tinted && <PlayfulBackground />}
      <div className="container-padded relative z-10">
        <ScrollReveal>
          {(eyebrow || title || intro) && (
            <div className="mb-9 max-w-3xl">
              {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-clay">{eyebrow}</p>}
              {title && <h2 className="text-3xl font-black text-spruce sm:text-4xl">{title}</h2>}
              {intro && <p className="mt-4 text-lg leading-8 text-ink/74">{intro}</p>}
            </div>
          )}
          {children}
        </ScrollReveal>
      </div>
    </section>
  );
}
