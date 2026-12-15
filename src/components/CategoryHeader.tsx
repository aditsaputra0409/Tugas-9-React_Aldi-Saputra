interface CategoryHeaderProps {
  eyebrow: string;
  title: string;
  intro: string;
}

export default function CategoryHeader({ eyebrow, title, intro }: CategoryHeaderProps) {
  return (
    <section className="border-b border-black/10 px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-black/45">
          <span className="h-px w-8 bg-black/40" />
          {eyebrow}
        </div>
        <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <h1 className="text-[clamp(3.5rem,8vw,7.5rem)] font-black leading-[0.88] tracking-[-0.075em]">
            {title}
            <span className="text-black/20">.</span>
          </h1>
          <p className="max-w-lg text-base leading-7 text-black/50">{intro}</p>
        </div>
      </div>
    </section>
  );
}
