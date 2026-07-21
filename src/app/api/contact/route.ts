import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import prisma from '@/lib/prisma';

const contactSchema = z.object({
  name: z.string().min(2).max(200),
  email: z.string().email().max(320),
  phone: z.string().max(50).optional(),
  university: z.string().max(200).optional(),
  subject: z.string().max(300).optional(),
  serviceType: z.string().max(100).optional(),
  message: z.string().min(10).max(10000),
  privacy: z.literal(true),
  // Honeypot: hidden field that humans leave empty
  website: z.string().optional(),
});

// Simple in-memory rate limiter: max 5 submissions per IP per 10 minutes.
// Sufficient for a single long-running Node process (PM2); use a shared
// store (Redis/DB) if the app is ever deployed serverless.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const submissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissions.get(ip) || []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT) {
    submissions.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissions.set(ip, recent);
  // Opportunistic cleanup so the map doesn't grow unbounded
  if (submissions.size > 1000) {
    submissions.forEach((times, key) => {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) {
        submissions.delete(key);
      }
    });
  }
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const data = contactSchema.parse(body);

    // Bot filled the honeypot — pretend success, store nothing
    if (data.website) {
      return NextResponse.json({ success: true }, { status: 201 });
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        university: data.university || null,
        subject: data.subject || null,
        serviceType: data.serviceType || null,
        message: data.message,
        status: 'NEW',
      },
    });

    if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const e = escapeHtml;

        await resend.emails.send({
          from: process.env.EMAIL_FROM || 'BioLabData <onboarding@resend.dev>',
          to: process.env.CONTACT_EMAIL,
          replyTo: data.email,
          subject: `Ново запитване от ${data.name}`,
          html: `
            <h2>Ново запитване от сайта</h2>
            <p><strong>Име:</strong> ${e(data.name)}</p>
            <p><strong>Email:</strong> ${e(data.email)}</p>
            <p><strong>Телефон:</strong> ${e(data.phone || 'Не е посочен')}</p>
            <p><strong>Университет:</strong> ${e(data.university || 'Не е посочен')}</p>
            <p><strong>Тема:</strong> ${e(data.subject || 'Не е посочена')}</p>
            <p><strong>Тип услуга:</strong> ${e(data.serviceType || 'Не е посочен')}</p>
            <hr />
            <p><strong>Съобщение:</strong></p>
            <p>${e(data.message).replace(/\n/g, '<br />')}</p>
          `,
        });
      } catch (emailError) {
        // The inquiry is already saved — log and continue
        console.error('Email send error:', emailError);
      }
    }

    return NextResponse.json({ success: true, id: inquiry.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }

    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
