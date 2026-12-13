import type { ProjectBadgeTone } from "@/data/types";

interface CategoryBadgeProps {
  label: string;
  tone: ProjectBadgeTone;
  isPrototype?: boolean;
}

export function CategoryBadge({ label, tone, isPrototype }: CategoryBadgeProps) {
  if (isPrototype || tone === "prototype") {
    return (
      <span className="inline-flex items-center gap-1.5 border border-dashed border-[var(--proto-border)] bg-[var(--proto-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--proto-ink)]">
        {label}
      </span>
    );
  }

  if (tone === "award") {
    return (
      <span className="inline-flex items-center gap-1.5 border border-[var(--award-border)] bg-[var(--award-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--award-ink)]">
        {label}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
      {label}
    </span>
  );
}
