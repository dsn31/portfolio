import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useInView, useReducedMotion } from '@/hooks/useAnimations'

interface SectionWrapperProps {
  id: string
  children: ReactNode
  className?: string
  showTopBorder?: boolean
}

export default function SectionWrapper({
  id,
  children,
  className = '',
  showTopBorder = true,
}: SectionWrapperProps) {
  const [ref, inView] = useInView({ threshold: 0.01 })
  const reduced = useReducedMotion()

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`editorial-section ${className}`}
      initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      animate={inView || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: reduced ? 0 : 0.2, ease: 'easeOut' }}
    >
      <div className="editorial-container">
        {showTopBorder && (
          <div
            className="mb-12 h-px w-full bg-[var(--border)] lg:mb-16"
            aria-hidden="true"
          />
        )}
        {children}
      </div>
    </motion.section>
  )
}
