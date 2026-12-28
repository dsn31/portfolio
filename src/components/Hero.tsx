import { useCallback } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Mail } from 'lucide-react'
import { LinkedinIcon, GithubIcon } from '@/components/Icons'
import { personalInfo, roles, socialLinks, publication, educationList } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useAnimations'

const iconMap = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  mail: Mail,
} as const

export default function Hero() {
  const reduced = useReducedMotion()

  const handleScrollTo = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault()
      const el = document.querySelector(href)
      el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
    },
    [reduced],
  )

  const latestDegree = educationList[0]
  const atAGlance = [
    { label: 'Location', value: 'Madurai, India' },
    { label: 'Education', value: latestDegree ? `${latestDegree.degree.replace('Master of Computer Applications (MCA)', 'MCA')} · ${latestDegree.period ?? ''} · ${latestDegree.cgpa} CGPA`.replace(' ·  · ', ' · ') : '' },
    { label: 'Current Focus', value: 'Full Stack & Computer Vision' },
    { label: 'Latest Publication', value: `ICCMI-2026 · ${publication.date}` },
    { label: 'Availability', value: 'Open to Engineering Roles' },
  ].filter((item) => Boolean(item.value))

  return (
    <section
      id="home"
      className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left 8 columns: Editorial Headline & Positioning */}
          <motion.div
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.25, ease: 'easeOut' }}
            className="lg:col-span-8"
          >
            <p className="mono-label mb-5 flex items-center gap-2.5 text-[var(--accent)]">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{personalInfo.title}</span>
            </p>

            <h1
              className="text-5xl font-normal tracking-[-0.02em] leading-[1.04] text-[var(--ink-primary)] sm:text-6xl lg:text-[4.75rem]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {personalInfo.name}
            </h1>

            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[1.0625rem]">
              {personalInfo.heroDescription}
            </p>

            {/* Static Monospace Roles Metadata Bar */}
            <div
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-[var(--border)] py-3 font-mono text-xs text-[var(--ink-secondary)]"
              aria-label="Target roles"
            >
              {roles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-3">
                  <span>{role}</span>
                  {index < roles.length - 1 && (
                    <span className="text-[var(--ink-muted)]" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, '#projects')}
                className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-ink)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/resume.pdf"
                download="Dhinesh_Swaminathan_M_Resume.pdf"
                className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--ink-primary)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Secondary Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon]
                const resolvedHref =
                  link.icon === 'github' && link.href === '#'
                    ? personalInfo.github
                    : link.href
                const isMail = link.icon === 'mail'
                return (
                  <a
                    key={link.label}
                    href={resolvedHref}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-2 text-sm text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Right 4 columns: Clean Editorial Portrait & At a Glance Metadata Rail */}
          <motion.aside
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.25, delay: reduced ? 0 : 0.05, ease: 'easeOut' }}
            className="lg:col-span-4 border border-[var(--border)] bg-[var(--bg-surface)]"
            aria-label="At a glance summary"
          >
            {/* Editorial Portrait */}
            <div className="relative aspect-[4/4] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)] sm:aspect-[5/4] lg:aspect-[4/4]">
              <img
                src={`/${personalInfo.avatar}`}
                alt={`${personalInfo.name} — ${personalInfo.title}`}
                className="h-full w-full object-cover object-top"
                loading="eager"
              />
            </div>

            {/* Structured Metadata Rail */}
            <div className="p-5">
              <p className="mono-label mb-3 text-[var(--ink-muted)]">At a Glance</p>
              <dl className="divide-y divide-[var(--border)]">
                {atAGlance.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-0.5 py-2.5 first:pt-0 last:pb-0"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {item.label}
                    </dt>
                    <dd className="text-[13px] font-medium text-[var(--ink-primary)] tabular-nums">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
