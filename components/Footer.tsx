import Link from "next/link";
import { contactCards, navItems, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-spruce/10 bg-white">
      <div className="container-padded grid gap-10 py-12 md:grid-cols-[1.1fr_0.9fr_1fr]">
        <div>
          <p className="text-2xl font-black text-spruce">{site.name}</p>
          <p className="mt-3 max-w-sm leading-7 text-ink/70">
            A warm English-French preschool community for children ages 3-5 in Prince Albert, Saskatchewan.
          </p>
        </div>
        <div>
          <p className="font-black text-spruce">Explore</p>
          <div className="mt-4 grid gap-2">
            {navItems.slice(1).map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-semibold text-ink/68 hover:text-spruce">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-black text-spruce">Contact</p>
          <div className="mt-4 grid gap-3">
            {contactCards.map((item) => (
              <a key={item.label} href={item.href} className="text-sm font-semibold leading-6 text-ink/68 hover:text-spruce">
                {item.value}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-spruce/10 py-5">
        <div className="container-padded flex flex-col gap-2 text-sm text-ink/56 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Prototype content for review.</p>
          <p>English-French bilingual preschool</p>
        </div>
      </div>
    </footer>
  );
}
