'use server'

import { z } from 'zod'

import { getPayload } from '@/lib/payload'

const submissionSchema = z.object({
  type: z.enum(['contact', 'quote']),
  firstName: z.string().trim().min(1, 'First name is required').max(100),
  lastName: z.string().trim().max(100).optional().or(z.literal('')),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s\-()]{6,20}$/, 'Please enter a valid phone number'),
  travellerType: z.string().trim().max(60).optional().or(z.literal('')),
  service: z.string().trim().max(200).optional().or(z.literal('')),
  travelMonth: z.string().trim().min(1, 'Please pick a travel month').max(60),
  travellers: z.coerce.number().int().min(1, 'Please tell us how many are travelling').max(500),
  boardingCity: z.string().trim().max(60).optional().or(z.literal('')),
  message: z.string().trim().max(5000).optional().or(z.literal('')),
  consent: z.boolean().optional(),
  sourcePage: z.string().trim().max(200).optional().or(z.literal('')),
  // Honeypot: humans never fill this
  website: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
})

export type SubmissionInput = z.input<typeof submissionSchema>

export interface SubmissionResult {
  success: boolean
  error?: string
}

export async function submitForm(input: SubmissionInput): Promise<SubmissionResult> {
  const parsed = submissionSchema.safeParse(input)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    return { success: false, error: firstIssue?.message || 'Invalid submission' }
  }

  const { website: _honeypot, ...data } = parsed.data

  try {
    const payload = await getPayload()
    await payload.create({
      collection: 'formSubmissions',
      data: {
        type: data.type,
        firstName: data.firstName,
        lastName: data.lastName || undefined,
        email: data.email,
        phone: data.phone,
        travellerType: data.travellerType || undefined,
        service: data.service || undefined,
        travelMonth: data.travelMonth || undefined,
        travellers: data.travellers ?? undefined,
        boardingCity: data.boardingCity || undefined,
        message: data.message || undefined,
        consent: Boolean(data.consent),
        sourcePage: data.sourcePage || undefined,
      },
      overrideAccess: true,
    })

    const notifyEmail = process.env.NOTIFY_EMAIL
    if (notifyEmail && process.env.SMTP_HOST) {
      try {
        await payload.sendEmail({
          to: notifyEmail,
          subject: `New ${data.type} enquiry: ${data.firstName} ${data.lastName || ''}`.trim(),
          html: [
            `<h2>New ${data.type} enquiry from umrah.ae</h2>`,
            `<p><strong>Name:</strong> ${data.firstName} ${data.lastName || ''}</p>`,
            `<p><strong>Email:</strong> ${data.email}</p>`,
            `<p><strong>Phone:</strong> ${data.phone}</p>`,
            data.travellerType ? `<p><strong>Travelling as:</strong> ${data.travellerType}</p>` : '',
            data.service ? `<p><strong>Interested in:</strong> ${data.service}</p>` : '',
            data.travelMonth ? `<p><strong>Travel month:</strong> ${data.travelMonth}</p>` : '',
            data.travellers ? `<p><strong>Travellers:</strong> ${data.travellers}</p>` : '',
            data.boardingCity ? `<p><strong>Boarding city:</strong> ${data.boardingCity}</p>` : '',
            data.message ? `<p><strong>Message:</strong></p><p>${data.message}</p>` : '',
            data.sourcePage ? `<p><strong>Page:</strong> ${data.sourcePage}</p>` : '',
          ].join('\n'),
        })
      } catch (emailError) {
        payload.logger.error({ err: emailError }, 'Form notification email failed')
      }
    }

    return { success: true }
  } catch (error) {
    console.error('Form submission failed', error)
    return { success: false, error: 'Something went wrong. Please try again, or message us on WhatsApp.' }
  }
}
