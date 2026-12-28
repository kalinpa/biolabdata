import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import prisma from '@/lib/prisma';

const contactSchema = z.object({
  name: z.string().min(2).max(200),
  email: z.string().email().max(320),
  phone: z.string().max(50).refine((v) => v.replace(/\D/g, '').length >= 8, 'Invalid phone'),
  university: z.string().max(200).optional(),
  subject: z.string().max(300).optional(),
  serviceType: z.string().max(100).optional(),
  message: z.string().min(10).max(10000),
  privacy: z.literal(true),
  // Honeypot: hidden field that humans leave empty
  website: z.string().optional(),
});

// Best-effort in-memory rate limit: max 5 submissions per IP per 10 minutes.
// On serverless hosting each instance keeps its own counter, so this slows
// down bursts rather than enforcing a hard global limit.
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

const SERVICE_LABELS: Record<string, string> = {
  notSure: 'Не е сигурен',
  academic: 'Академично изследване',
  publication: 'Научна публикация',
  clinical: 'Клинични данни',
  consulting: 'Консултация',
  other: 'Друго',
};

type ContactData = z.infer<typeof contactSchema>;

/** Instant notification to the owner's phone via a Telegram bot. */
async function notifyTelegram(data: ContactData): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;
  const e = escapeHtml;
  const lines = [
    '<b>Ново запитване от сайта</b>',
    '',
    `<b>Име:</b> ${e(data.name)}`,
    `<b>Email:</b> ${e(data.email)}`,
    data.phone ? `<b>Телефон:</b> ${e(data.phone)}` : null,
    data.university ? `<b>Организация:</b> ${e(data.university)}` : null,
    data.serviceType ? `<b>Услуга:</b> ${e(SERVICE_LABELS[data.serviceType] ?? data.serviceType)}` : null,
    data.subject ? `<b>Тема:</b> ${e(data.subject)}` : null,
    '',
    e(data.message.length > 3000 ? `${data.message.slice(0, 3000)}…` : data.message),
  ].filter((l) => l !== null);
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error('Telegram notify failed:', res.status);
    return res.ok;
  } catch (err) {
    console.error('Telegram notify error:', err);
    return false;
  }
}

const SERVICE_NAMES: Record<string, string> = {
  academic: 'академично изследване',
  publication: 'научна публикация',
  clinical: 'клинични данни',
  consulting: 'консултация',
  other: 'друго',
};

/**
 * Viber chat link with a prefilled message, so the client can continue the
 * conversation in Viber right after sending the form. The number lives only in
 * the VIBER_NUMBER env var and is returned only after a real submission, so it
 * never appears in the page source or to bots.
 */
function viberLink(data: z.infer<typeof contactSchema>): string | undefined {
  const number = process.env.VIBER_NUMBER?.replace(/[^\d]/g, '');
  if (!number) return undefined;
  const service = data.serviceType ? SERVICE_NAMES[data.serviceType] : undefined;
  const draft =
    `Здравейте! Аз съм ${data.name} и току-що изпратих запитване от biolabdata.com` +
    (service ? ` за ${service}` : '') +
    '.';
  return `viber://chat?number=%2B${number}&draft=${encodeURIComponent(draft)}`;
}

/** Client's phone in international digits for a viber:// link (Bulgarian numbers default to +359). */
function clientViberLink(phone: string): string | undefined {
  let d = phone.replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  else if (d.startsWith('0') && d.length === 10) d = '359' + d.slice(1);
  if (d.length < 8) return undefined;
  return `viber://chat?number=%2B${d}`;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const body = await request.json();
    const data = contactSchema.parse(body);

    // Bot filled the honeypot: pretend success, store nothing
    if (data.website) {
      return NextResponse.json({ success: true }, { status: 201 });
    }

    // Save first, but never lose a lead because the database is down:
    // the notifications below still go out.
    let saved = false;
    try {
      await prisma.inquiry.create({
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
      saved = true;
    } catch (dbError) {
      console.error('Inquiry save error:', dbError);
    }

    let notified = await notifyTelegram(data);

    if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const e = escapeHtml;

        await resend.emails.send({
          from: process.env.EMAIL_FROM || 'BioLabData <noreply@biolabdata.com>',
          to: process.env.CONTACT_EMAIL,
          replyTo: data.email,
          subject: `Ново запитване от ${data.name}`,
          html: `
            <h2>Ново запитване от сайта</h2>
            <p><strong>Име:</strong> ${e(data.name)}</p>
            <p><strong>Email:</strong> ${e(data.email)}</p>
            <p><strong>Телефон:</strong> ${e(data.phone)}${
              clientViberLink(data.phone)
                ? ` &nbsp;<a href="${clientViberLink(data.phone)}">Пиши на клиента във Viber</a>`
                : ''
            }</p>
            <p><strong>Университет:</strong> ${e(data.university || 'Не е посочен')}</p>
            <p><strong>Тема:</strong> ${e(data.subject || 'Не е посочена')}</p>
            <p><strong>Тип услуга:</strong> ${e(data.serviceType || 'Не е посочен')}</p>
            <hr />
            <p><strong>Съобщение:</strong></p>
            <p>${e(data.message).replace(/\n/g, '<br />')}</p>
          `,
        });
        notified = true;
      } catch (emailError) {
        console.error('Email send error:', emailError);
      }
    }

    if (!saved && !notified) {
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }

    return NextResponse.json({ success: true, viber: viberLink(data) }, { status: 201 });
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
