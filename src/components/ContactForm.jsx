import { useEffect, useState } from 'react'
import { useForm } from '@formspree/react'
import { bodyTextClass, primaryButtonClass } from '../lib/styles'

const FORMSPREE_FORM_ID = 'meajlkzn'

const INQUIRY_TYPES = [
  'General Question',
  'Player / Family Inquiry',
  'Volunteer Inquiry',
  'Partnership Inquiry',
  'Events / Practices',
  'Other',
]

const initialFormData = {
  name: '',
  email: '',
  inquiryType: '',
  subject: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldClass =
  'mt-1.5 w-full rounded-md border-2 border-hufc-blue/25 bg-white px-3 py-2.5 font-sans text-base text-hufc-text outline-none transition-colors duration-200 placeholder:text-hufc-muted/60 focus:border-hufc-yellow focus:ring-2 focus:ring-hufc-yellow/40'

const errorFieldClass = 'border-red-600 focus:border-red-600 focus:ring-red-200'

function ContactForm() {
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [state, formspreeSubmit, resetFormspree] = useForm(FORMSPREE_FORM_ID)

  useEffect(() => {
    if (state.succeeded) {
      setFormData(initialFormData)
    }
  }, [state.succeeded])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current }
        delete next[name]
        return next
      })
    }
  }

  const validate = () => {
    const nextErrors = {}

    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter a valid email address.'
    } else if (!EMAIL_PATTERN.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.inquiryType) {
      nextErrors.inquiryType = 'Please select an inquiry type.'
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Please enter a message.'
    }

    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})

    if (state.succeeded) {
      resetFormspree()
    }

    await formspreeSubmit({
      name: formData.name.trim(),
      email: formData.email.trim(),
      inquiryType: formData.inquiryType,
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      _replyto: formData.email.trim(),
      _subject: `HUFC: ${formData.inquiryType}${
        formData.subject.trim() ? ` — ${formData.subject.trim()}` : ''
      }`,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {state.succeeded && (
        <div
          className="flex items-start gap-3 border-l-4 border-hufc-yellow bg-white px-4 py-3"
          role="status"
        >
          <span
            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-hufc-blue text-xs font-bold text-white"
            aria-hidden="true"
          >
            ✓
          </span>
          <p className={`m-0 ${bodyTextClass} text-hufc-navy`}>
            Thanks for reaching out! We&apos;ll get back to you soon.
          </p>
        </div>
      )}

      {state.errors && (
        <p className="m-0 text-sm text-red-700" role="alert">
          Something went wrong sending your message. Please try again or email
          us at heroesunitedfc@gmail.com.
        </p>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label
          htmlFor="name"
          className="font-display text-sm font-semibold tracking-wide text-hufc-blue uppercase"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={`${fieldClass} ${errors.name ? errorFieldClass : ''}`}
        />
        {errors.name && (
          <p id="name-error" className="mt-1.5 text-sm text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="font-display text-sm font-semibold tracking-wide text-hufc-blue uppercase"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={`${fieldClass} ${errors.email ? errorFieldClass : ''}`}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-sm text-red-700">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="inquiryType"
          className="font-display text-sm font-semibold tracking-wide text-hufc-blue uppercase"
        >
          Inquiry Type
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          value={formData.inquiryType}
          onChange={handleChange}
          aria-invalid={Boolean(errors.inquiryType)}
          aria-describedby={errors.inquiryType ? 'inquiryType-error' : undefined}
          className={`${fieldClass} ${
            formData.inquiryType ? '' : 'text-hufc-muted/70'
          } ${errors.inquiryType ? errorFieldClass : ''}`}
        >
          <option value="">Select an inquiry type</option>
          {INQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.inquiryType && (
          <p id="inquiryType-error" className="mt-1.5 text-sm text-red-700">
            {errors.inquiryType}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="subject"
          className="font-display text-sm font-semibold tracking-wide text-hufc-blue uppercase"
        >
          Subject{' '}
          <span className="font-sans font-normal normal-case tracking-normal text-hufc-muted">
            (optional)
          </span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="What can we help with?"
          value={formData.subject}
          onChange={handleChange}
          className={fieldClass}
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="font-display text-sm font-semibold tracking-wide text-hufc-blue uppercase"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={7}
          placeholder="Tell us how we can help..."
          value={formData.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${fieldClass} min-h-40 resize-y ${
            errors.message ? errorFieldClass : ''
          }`}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-sm text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={state.submitting}
        className={`${primaryButtonClass} w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto`}
      >
        {state.submitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}

export default ContactForm
