import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import prisma from '@/lib/prisma';
import { SITE_URL } from '@/lib/seo';
import { ensureReviewTable, signReviewId } from '@/lib/reviews';
import { esc, stars } from '@/lib/review-html';

export const dynamic = 'force-dynamic';

const TOKEN = /^[A-Za-z0-9_-]{8,32}$/;

const reviewSchema = z.object({
  t: z.string().regex(TOKEN),
  rating: z.number().int().min(1).max(5),
  text: z.string().trim().min(20).max(2000),
  name: z.string().trim().min(2).max(120),
  role: z.string().trim().max(120).optional(),
  service: z.string().trim().max(120).optional(),
  locale: z.enum(['bg', 'en']).optional(),
  consent: z.literal(true),
  website: z.string().optional(), // honeypot
});

/** Status of a review link: open (can be filled in), used, or invalid. */
export async function GET(request: NextRequest) {
  const t = request.nextUrl.searchParams.get('t') ?? '';
  if (!TOKEN.test(t)) return NextResponse.json({ status: 'invalid' });
  try {
    await ensureReviewTable();
    const r = await prisma.review.findUnique({ where: { token: t } });
    const status = !r ? 'invalid' : r.submittedAt ? 'used' : 'open';
    return NextResponse.json({ status }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    console.error('Review status error:', e);
    return NextResponse.json({ status: 'error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  let data: z.infer<typeof reviewSchema>;
  try {
    data = reviewSchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'Validation failed' }, { status: 400 });
  }
  if (data.website) return NextResponse.json({ success: true });

  try {
    await ensureReviewTable();
    // Only an unused link can be filled in, and only once.
    const updated = await prisma.review.updateMany({
      where: { token: data.t, submittedAt: null },
      data: {
        rating: data.rating,
        text: data.text,
        name: data.name,
        role: data.role || null,
        service: data.service || null,
        locale: data.locale ?? 'bg',
        submittedAt: new Date(),
      },
    });
    if (updated.count === 0) return NextResponse.json({ error: 'Link used or invalid' }, { status: 409 });

    const review = await prisma.review.findUnique({ where: { token: data.t } });
    if (review) await notifyOwner(review.id, data);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error('Review submit error:', e);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

async function notifyOwner(id: string, data: z.infer<typeof reviewSchema>) {
  const sig = signReviewId(id);
  const link = sig ? `${SITE_URL}/api/reviews/approve?id=${encodeURIComponent(id)}&sig=${encodeURIComponent(sig)}` : null;
  const summary = `${stars(data.rating)} от ${data.name}${data.role ? ` (${data.role})` : ''}`;

  const tg = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (tg && chat) {
    try {
      await fetch(`https://api.telegram.org/bot${tg}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chat,
          text: `<b>Ново ревю</b>\n${esc(summary)}\n\n${esc(data.text.slice(0, 1500))}${link ? `\n\n<a href="${esc(link)}">Преглед и одобрение</a>` : ''}`,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(8000),
      });
    } catch (e) {
      console.error('Telegram review notify error:', e);
    }
  }

  if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
    try {
      await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: process.env.EMAIL_FROM || 'BioLabData <noreply@biolabdata.com>',
        to: process.env.CONTACT_EMAIL,
        subject: `Ново ревю: ${summary}`,
        html: `<h2>Ново ревю от клиент</h2>
<p style="color:#f59e0b;font-size:20px">${stars(data.rating)}</p>
<p>${esc(data.text).replace(/\n/g, '<br />')}</p>
<p><strong>Име:</strong> ${esc(data.name)}${data.role ? ` · ${esc(data.role)}` : ''}${data.service ? ` · ${esc(data.service)}` : ''}</p>
${link ? `<p><a href="${esc(link)}" style="display:inline-block;background:#1A61F5;color:#fff;padding:12px 18px;border-radius:10px;text-decoration:none;font-weight:600">Преглед и публикуване</a></p>` : ''}
<p style="color:#64748b">На сайта ще се вижда само с инициали. Нищо не се публикува, докато не натиснете „Публикувай“.</p>`,
      });
    } catch (e) {
      console.error('Review email error:', e);
    }
  }
}
