import { Reveal } from './Reveal'

/* Encabezado de sección con eyebrow, título y subtítulo opcional. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
}) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <Reveal className={`flex max-w-2xl flex-col ${alignment}`}>
      <span className="inline-flex items-center gap-2.5 font-heading text-xs font-semibold uppercase tracking-[0.3em] text-orange">
        <span className="speed-stripes h-3.5 w-6 rounded-[1px]" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-[2.5rem] uppercase leading-[0.95] tracking-wide text-white sm:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-ash">{subtitle}</p>}
    </Reveal>
  )
}
