interface SectionHeaderProps {
  index: string;
  tag: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, tag, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10">
      <div className="journal-rule mb-4" aria-hidden="true" />
      <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs tracking-wider text-[var(--ink-muted)]">
        <span>
          [{index}] // {tag}
        </span>
      </div>
      <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
