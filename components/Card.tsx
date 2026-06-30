import { LucideIcon } from "lucide-react";
import { clsx } from "clsx";

type CardProps = {
  title: string;
  description: string;
  icon?: LucideIcon;
  children?: React.ReactNode;
  className?: string;
};

export function Card({ title, description, icon: Icon, children, className }: CardProps) {
  return (
    <article className={clsx("group rounded-[1.35rem] border border-spruce/10 bg-white p-6 shadow-soft transition duration-300 ease-out hover:-translate-y-1 hover:border-spruce/20 hover:shadow-[0_24px_70px_rgba(36,48,44,0.13)]", className)}>
      {Icon && (
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-butter text-spruce transition duration-300 group-hover:rotate-2">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      )}
      <h3 className="text-xl font-black text-spruce">{title}</h3>
      <p className="mt-3 leading-7 text-ink/72">{description}</p>
      {children && <div className="mt-5">{children}</div>}
    </article>
  );
}
