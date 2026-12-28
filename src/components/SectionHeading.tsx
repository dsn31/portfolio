interface SectionHeadingProps {
  index?: string
  label?: string
  title: string
  subtitle?: string
}

export default function SectionHeading({
  index,
  label,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="lg:sticky lg:top-24 lg:self-start">
      {(index || label) && (
        <p className="mono-label mb-3 flex items-center gap-2 text-[var(--ink-muted)]">
          {index && <span className="text-[var(--accent)] tabular-nums">{index}</span>}
          {index && label && <span aria-hidden="true">/</span>}
          {label && <span>{label}</span>}
        </p>
      )}
      <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-[1.75rem] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] max-w-[34ch]">
          {subtitle}
        </p>
      )}
    </div>
  )
}
