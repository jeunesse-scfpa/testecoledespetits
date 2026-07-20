"use client";

import { useLanguage } from "@/lib/lang-context";
import { clsx } from "clsx";

export function LangToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language / Langue"
      className={clsx("flex items-center rounded-full border border-spruce/15 bg-white p-0.5 shadow-sm", className)}
    >
      {(["en", "fr"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={l === "en" ? "Switch to English" : "Passer au français"}
          className={clsx(
            "min-w-[2.75rem] rounded-full px-3 py-1.5 text-sm font-black transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spruce",
            lang === l
              ? "bg-spruce text-white shadow-sm"
              : "text-ink/60 hover:text-spruce"
          )}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
