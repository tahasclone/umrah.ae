'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { submitForm } from '@/app/actions/submit-form'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { track } from '@/lib/analytics'

const TRAVELLER_TYPES = [
  { value: 'solo', label: 'Solo' },
  { value: 'family', label: 'Family' },
  { value: 'ladies', label: 'Ladies-only group' },
  { value: 'school', label: 'School or college group' },
  { value: 'corporate', label: 'Corporate group' },
]

const SERVICES = [
  'Umrah by Air',
  'Umrah by Road',
  'Family package',
  'Ladies-only group',
  'Umrah visa only',
  'Saudi tourist visa',
  'Ziyarat and tours',
  'Special assistance',
  'Something else',
]

const formSchema = z.object({
  firstName: z.string().trim().min(1, 'Please tell us your first name'),
  lastName: z.string().trim(),
  email: z.string().trim().email('Please enter a valid email'),
  phone: z.string().trim().regex(/^[\d\s\-()]{6,15}$/, 'Please enter a valid phone number'),
  travellerType: z.string(),
  service: z.string(),
  message: z.string().trim(),
  consent: z.boolean().refine((v) => v, 'Please tick this so we can reply to you'),
  website: z.string().max(0),
})

type FormValues = z.infer<typeof formSchema>

interface InquiryFormProps {
  submitLabel?: string | null
  type?: 'contact' | 'quote'
}

export function InquiryForm({ submitLabel, type = 'contact' }: InquiryFormProps) {
  const pathname = usePathname()
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      travellerType: '',
      service: '',
      message: '',
      consent: false,
      website: '',
    },
  })

  const onSubmit = async (values: FormValues) => {
    setServerError(null)
    const result = await submitForm({
      type,
      ...values,
      phone: `+971 ${values.phone}`.trim(),
      sourcePage: pathname,
    })
    if (result.success) {
      track('form_submit', { form_type: type, page_path: pathname })
      setStatus('success')
      reset()
    } else {
      setStatus('error')
      setServerError(result.error || 'Something went wrong. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-lg border border-line bg-surface-sunken p-8">
        <div className="divider-copper mb-4" aria-hidden />
        <p className="t-h3">Thank you. We have your enquiry.</p>
        <p className="t-body mt-2">A member of the team will reply by email or phone, usually the same working day.</p>
        <p className="t-small mt-4 text-muted">
          In a hurry?{' '}
          <WhatsAppLink location="contact" className="link-copper inline-flex items-center gap-1" iconSize={16}>
            Message us on WhatsApp
          </WhatsAppLink>
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot */}
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" {...register('website')} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="first-name" className="field-label">
            First name
          </label>
          <input id="first-name" autoComplete="given-name" className="field-input" {...register('firstName')} />
          {errors.firstName && <p className="field-error">{errors.firstName.message}</p>}
        </div>
        <div>
          <label htmlFor="last-name" className="field-label">
            Last name
          </label>
          <input id="last-name" autoComplete="family-name" className="field-input" {...register('lastName')} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="field-label">
            Email
          </label>
          <input id="email" type="email" autoComplete="email" className="field-input" {...register('email')} />
          {errors.email && <p className="field-error">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="field-label">
            Mobile number
          </label>
          <div className="flex">
            <span className="flex items-center rounded-l-sm border border-r-0 border-line-strong bg-surface-sunken px-3 font-sans text-sm text-muted">
              +971
            </span>
            <input id="phone" type="tel" autoComplete="tel-national" className="field-input rounded-l-none" {...register('phone')} />
          </div>
          {errors.phone && <p className="field-error">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="traveller-type" className="field-label">
            Who is travelling?
          </label>
          <select id="traveller-type" className="field-input" defaultValue="" {...register('travellerType')}>
            <option value="">Choose one</option>
            {TRAVELLER_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="service" className="field-label">
            What are you interested in?
          </label>
          <select id="service" className="field-input" defaultValue="" {...register('service')}>
            <option value="">Choose one</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="field-label">
          Anything we should know?
        </label>
        <textarea
          id="message"
          rows={5}
          className="field-input"
          placeholder="Dates you have in mind, how many people, anything that would help us prepare a quote."
          {...register('message')}
        />
        <p className="field-hint">Optional. Rough dates and group size help us reply faster.</p>
      </div>

      <div>
        <label className="flex items-start gap-3">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-aubergine" {...register('consent')} />
          <span className="t-small text-body">
            I am happy for umrah.ae to contact me about this enquiry. We do not share your details with anyone else.
          </span>
        </label>
        {errors.consent && <p className="field-error">{errors.consent.message}</p>}
      </div>

      {status === 'error' && serverError && (
        <p role="alert" className="field-error text-sm">
          {serverError}
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto">
        {isSubmitting ? 'Sending' : submitLabel || 'Send enquiry'}
      </button>
    </form>
  )
}
