type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro: string;
};

export function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <header className="bg-cream pt-12 sm:pt-16">
      <div className="container-padded pb-12 sm:pb-16">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-clay">{eyebrow}</p>
        <h1 className="max-w-4xl text-4xl font-black text-spruce sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/74 sm:text-xl">{intro}</p>
      </div>
    </header>
  );
}
