import { useState, type FormEvent, type ChangeEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Send, MapPin, CheckCircle, Copy, Check, ArrowUpRight } from 'lucide-react'
import SectionWrapper from '@/components/SectionWrapper'
import SectionHeading from '@/components/SectionHeading'
import { LinkedinIcon, GithubIcon } from '@/components/Icons'
import { personalInfo } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useAnimations'

/* ===== Types ===== */

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

/* ===== Helpers ===== */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.name.trim()) {
    errors.name = 'Name is required.'
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!data.subject.trim()) {
    errors.subject = 'Subject is required.'
  }

  if (!data.message.trim()) {
    errors.message = 'Message is required.'
  }

  return errors
}

const initialFormData: FormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

/* ===== Sharp Architectural Form Field ===== */

interface FormFieldProps {
  id: string
  label: string
  type?: 'text' | 'email'
  value: string
  error?: string
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  isTextarea?: boolean
  placeholder?: string
  required?: boolean
}

function FormField({
  id,
  label,
  type = 'text',
  value,
  error,
  onChange,
  isTextarea = false,
  placeholder,
  required = false,
}: FormFieldProps) {
  const inputClasses = [
    'w-full rounded-[3px] border bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)]',
    'placeholder:text-[var(--ink-muted)]',
    'transition-colors duration-150',
    'focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]',
    error ? 'border-[var(--status-error-border)]' : 'border-[var(--border)] hover:border-[var(--border-strong)]',
  ].join(' ')

  return (
    <div>
      <label
        htmlFor={id}
        className="mono-label mb-1.5 block text-[var(--ink-secondary)]"
      >
        {label}
        {required && (
          <span className="ml-1 text-[var(--accent)]" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {isTextarea ? (
        <textarea
          id={id}
          name={id}
          rows={5}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputClasses} resize-none`}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputClasses}
        />
      )}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 font-mono text-[11px] text-[var(--status-error)]"
        >
          {error}
        </p>
      )}
    </div>
  )
}

/* ===== Main Contact Component ===== */

export default function Contact() {
  const reduced = useReducedMotion()

  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea')
      textarea.value = personalInfo.email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      try {
        document.execCommand('copy')
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } finally {
        document.body.removeChild(textarea)
      }
    }
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    // Prevent duplicate submissions
    if (isSubmitting) return

    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true)
    setErrors({})

    // Construct mailto link with form data (no backend configured)
    const subject = encodeURIComponent(formData.subject.trim())
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`,
    )
    const mailtoLink = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`

    window.open(mailtoLink, '_self')

    setTimeout(() => {
      setSubmitted(true)
      setFormData(initialFormData)
      setIsSubmitting(false)

      setTimeout(() => setSubmitted(false), 5000)
    }, 600)
  }

  return (
    <SectionWrapper id="contact">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-3">
          <SectionHeading
            index="07"
            label="Contact"
            title="Get in Touch"
            subtitle={personalInfo.contactCta}
          />
        </div>

        <div className="lg:col-span-9">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
            {/* Left: Direct Contact Ledger */}
            <div className="md:col-span-5 flex flex-col justify-between">
              <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {/* Email with Copy button */}
                <div className="py-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono-label inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-[3px] border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--status-ok)]" aria-hidden="true" />
                          <span className="text-[var(--status-ok)]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-1.5 block break-all text-sm font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {personalInfo.email}
                  </a>
                </div>

                {/* LinkedIn */}
                <div className="flex flex-col items-start gap-1.5 py-4">
                  <span className="mono-label inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                    <LinkedinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  <a
                    href={personalInfo.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
                  >
                    <span>Dhinesh Swaminathan</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                  </a>
                </div>

                {/* GitHub */}
                <div className="flex flex-col items-start gap-1.5 py-4">
                  <span className="mono-label inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                    <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </span>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
                  >
                    <span>dsn31</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                  </a>
                </div>

                {/* Location */}
                <div className="py-4">
                  <span className="mono-label inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Location</span>
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-[var(--ink-primary)]">
                    Madurai, India
                  </p>
                </div>
              </div>

              <p className="mt-5 font-mono text-[11px] leading-relaxed text-[var(--ink-muted)]">
                Note: Submitting the form opens your default email client with a pre-filled draft addressed to {personalInfo.email}.
              </p>
            </div>

            {/* Right: Architectural Contact Form */}
            <div className="md:col-span-7">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: reduced ? 0 : 0.2, ease: 'easeOut' }}
                    className="flex flex-col items-start gap-3 border border-[var(--border)] bg-[var(--bg-surface)] p-8"
                    role="status"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[var(--status-ok-bg)]">
                      <CheckCircle className="h-5 w-5 text-[var(--status-ok)]" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-[var(--ink-primary)]">
                      Message Prepared
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      Your email client should have opened with the message details. Thank you for reaching out — I will respond shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4 border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-7"
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: reduced ? 0 : 0.2, ease: 'easeOut' }}
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField
                        id="name"
                        label="Name"
                        value={formData.name}
                        error={errors.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                      />
                      <FormField
                        id="email"
                        label="Email"
                        type="email"
                        value={formData.email}
                        error={errors.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                      />
                    </div>

                    <FormField
                      id="subject"
                      label="Subject"
                      value={formData.subject}
                      error={errors.subject}
                      onChange={handleChange}
                      placeholder="Role, project, or inquiry"
                      required
                    />

                    <FormField
                      id="message"
                      label="Message"
                      value={formData.message}
                      error={errors.message}
                      onChange={handleChange}
                      placeholder="Share details about the opportunity or project…"
                      isTextarea
                      required
                    />

                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-ink)] transition-colors duration-150 hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                        aria-label="Send message"
                      >
                        {isSubmitting ? (
                          <span>Preparing email…</span>
                        ) : (
                          <>
                            <Send className="h-4 w-4" aria-hidden="true" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
