import { useState, useCallback, useEffect } from 'react'
import { Menu, X, Download, Sun, Moon } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks, personalInfo } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useAnimations'
import type { Theme } from '@/hooks/useTheme'

interface NavbarProps {
  activeSection: string
  theme: Theme
  onToggleTheme: () => void
}

export default function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleNavClick = useCallback(
    (href: string) => {
      setMobileOpen(false)
      const id = href.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
      }
    },
    [reducedMotion],
  )

  const isActive = (href: string) => activeSection === href.replace('#', '')

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[border-color,background-color] duration-200 ${
        scrolled
          ? 'bg-[var(--bg-nav)] border-b border-[var(--border)] backdrop-blur-sm'
          : 'bg-[var(--bg-primary)] border-b border-transparent'
      }`}
    >
      <nav
        className="editorial-container flex h-16 items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        {/* Left: Brand Monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('#home')
          }}
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--ink-primary)] shrink-0"
          aria-label={`${personalInfo.name} — Home`}
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] bg-[var(--ink-primary)] font-mono text-[11px] font-semibold tracking-tight text-[var(--bg-primary)]">
            DS
          </span>
          <span className="hidden xl:inline font-medium text-[var(--ink-primary)]">
            {personalInfo.name}
          </span>
        </a>

        {/* Center: Desktop Nav Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative inline-flex items-center px-3 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                    active
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right: Theme Toggle + Resume CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="/resume.pdf"
            download="Dhinesh_Swaminathan_M_Resume.pdf"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-[var(--ink-primary)] px-3.5 text-[13px] font-medium text-[var(--bg-primary)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            aria-label="Download resume PDF"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-16 z-40 bg-black/35 lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              key="drawer"
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={reducedMotion ? { opacity: 1 } : { x: '100%' }}
              animate={{ x: 0, opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
              className="fixed bottom-0 right-0 top-16 z-50 flex w-full max-w-xs flex-col border-l border-[var(--border)] bg-[var(--bg-primary)] p-6 lg:hidden"
            >
              <p className="mono-label mb-4 text-[var(--ink-muted)]">Navigation</p>
              <ul className="flex flex-col divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {navLinks.map((link, idx) => {
                  const active = isActive(link.href)
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault()
                          handleNavClick(link.href)
                        }}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center justify-between py-3.5 text-sm font-medium transition-colors ${
                          active
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--ink-primary)] hover:text-[var(--accent)]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                          {String(idx).padStart(2, '0')}
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-6">
                <a
                  href="/resume.pdf"
                  download="Dhinesh_Swaminathan_M_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[var(--ink-primary)] px-4 py-3 text-sm font-medium text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                  aria-label="Download resume PDF"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
