import { ArrowUp } from 'lucide-react'
import { personalInfo, navLinks } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useAnimations'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const reduced = useReducedMotion()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-primary)]">
      <div className="editorial-container py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Identity */}
          <div className="flex items-center gap-3">
            <a
              href="#home"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] bg-[var(--ink-primary)] font-mono text-[11px] font-semibold text-[var(--bg-primary)] shrink-0"
              aria-label="Back to top"
            >
              DS
            </a>
            <div>
              <p className="text-sm font-semibold text-[var(--ink-primary)] leading-tight">
                {personalInfo.name}
              </p>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                {personalInfo.title}
              </p>
            </div>
          </div>

          {/* Concise nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--ink-secondary)]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors duration-150 hover:text-[var(--accent)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Back to top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 self-start md:self-auto font-mono text-xs text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${personalInfo.email}`}
              className="transition-colors hover:text-[var(--accent)]"
            >
              Email
            </a>
            <a
              href={personalInfo.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent)]"
            >
              LinkedIn
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent)]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
