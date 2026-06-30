import { clsx } from "clsx";

type PlaceholderImageProps = {
  label: string;
  className?: string;
};

export function PlaceholderImage({ label, className }: PlaceholderImageProps) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-[1.6rem] border border-white/70 bg-sky shadow-soft",
        className
      )}
      role="img"
      aria-label={`${label} placeholder`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.8),transparent_18rem),linear-gradient(135deg,rgba(125,154,131,0.32),rgba(217,144,50,0.20))]" />
      <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-white/55" />
      <div className="absolute bottom-10 right-8 h-32 w-32 rounded-full bg-butter/80" />
      <div className="relative flex min-h-72 items-end p-6 sm:min-h-96">
        <span className="rounded-full bg-white/86 px-4 py-2 text-sm font-bold text-spruce">{label}</span>
      </div>
    </div>
  );
}
