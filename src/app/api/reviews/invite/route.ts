import { NextRequest } from 'next/server';
import prisma from '@/lib/prisma';
import { SITE_URL } from '@/lib/seo';
import { ensureReviewTable, isAdminKey, newReviewToken, signReviewId } from '@/lib/reviews';
import { esc, ownerPage, stars } from '@/lib/review-html';

export const dynamic = 'force-dynamic';

/**
 * Owner-only page (bookmark it with the secret key): every visit creates a new
 * one-time review link to send to a client, and lists reviews waiting for approval.
 */
export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get('key');
  if (!isAdminKey(key)) return ownerPage('Няма достъп', '<h1>Няма достъп</h1>', 403);

  await ensureReviewTable();
  const token = newReviewToken();
  await prisma.review.create({ data: { token } });

  const link = `${SITE_URL}/bg/review?t=${token}`;
  const message =
    'Здравейте! Благодаря Ви, че работихме заедно. Ще ми отделите ли 2 минути за кратко мнение за BioLabData? ' +
    'Ще бъде публикувано само с инициалите Ви. ' +
    link;

  const pending = await prisma.review.findMany({
    where: { submittedAt: { not: null }, approved: false },
    orderBy: { submittedAt: 'desc' },
    take: 20,
  });

  const pendingHtml = pending.length
    ? pending
        .map((r) => {
          const sig = signReviewId(r.id);
          return `<div class="card"><div class="stars">${stars(r.rating ?? 0)}</div>
<p>${esc((r.text ?? '').slice(0, 300))}</p><p class="muted">${esc(r.name ?? '')}</p>
<a class="btn grey" href="/api/reviews/approve?id=${encodeURIComponent(r.id)}&sig=${encodeURIComponent(sig ?? '')}">Преглед и одобрение</a></div>`;
        })
        .join('')
    : '<p class="muted">Няма ревюта, които чакат одобрение.</p>';

  return ownerPage(
    'Нов линк за ревю',
    `<h1>Нов линк за ревю</h1>
<p>Изпратете този линк на клиента. Работи само веднъж.</p>
<div class="link" id="link">${esc(link)}</div>
<a class="btn viber" href="viber://forward?text=${encodeURIComponent(message)}">Изпрати във Viber</a>
<button class="btn blue" type="button" onclick="navigator.clipboard.writeText(${esc(JSON.stringify(message))}).then(()=>{this.textContent='Копирано'})">Копирай съобщението</button>
<a class="btn grey" href="">Нов линк</a>
<h2>Чакат одобрение (${pending.length})</h2>${pendingHtml}`
  );
}
