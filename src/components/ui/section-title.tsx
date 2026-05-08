import type { ReactNode } from "react";

type SectionTitleProps = {
  overline: string;
  title: string;
  description?: ReactNode;
  centered?: boolean;
};

export function SectionTitle({
  overline,
  title,
  description,
  centered = false,
}: SectionTitleProps) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-action)]">
        {overline}
      </p>
      <h2 className="text-3xl font-bold leading-tight text-[var(--color-ink)] md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
