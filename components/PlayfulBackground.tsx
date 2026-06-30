import { clsx } from "clsx";

type PlayfulBackgroundProps = {
  variant?: "hero" | "section" | "event";
};

export function PlayfulBackground({ variant = "section" }: PlayfulBackgroundProps) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <span
        className={clsx(
          "playful-shape playful-shape-circle",
          variant === "hero" ? "left-[-2rem] top-10 h-24 w-24 sm:h-36 sm:w-36" : "left-6 top-10 h-16 w-16"
        )}
      />
      <span
        className={clsx(
          "playful-shape playful-shape-flower",
          variant === "event" ? "right-8 top-16" : "right-10 top-12"
        )}
      />
      <span
        className={clsx(
          "playful-shape playful-shape-block",
          variant === "hero" ? "bottom-12 right-[12%] h-20 w-20" : "bottom-8 right-12 h-14 w-14"
        )}
      />
      <span
        className={clsx(
          "playful-shape playful-shape-star",
          variant === "event" ? "bottom-12 left-[14%]" : "bottom-14 left-[20%]"
        )}
      />
    </div>
  );
}
