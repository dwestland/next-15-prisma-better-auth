'use server'

import { Resend } from 'resend'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const messageSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must not exceed 1000 characters'),
})

export async function sendMessage(formData: FormData) {
  try {
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      message: formData.get('message') as string,
    }

    const validated = messageSchema.parse(data)

    const resend = new Resend(process.env.AUTH_RESEND_KEY)

    await resend.emails.send({
      from: process.env.AUTH_RESEND_FROM!,
      to: process.env.AUTH_RESEND_TO!,
      subject: `New next-15-prisma-better-auth message from ${validated.name}`,
      text: `Name: ${validated.name}\nEmail: ${validated.email}\nMessage: ${validated.message}`,
    })

    await prisma.message.create({
      data: {
        name: validated.name,
        email: validated.email,
        message: validated.message,
      },
    })

    return { success: true }
  } catch (error) {
    console.error('Error sending message:', error)

    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.issues[0].message,
      }
    }

    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'Failed to send message. Please try again.',
    }
  }
}
