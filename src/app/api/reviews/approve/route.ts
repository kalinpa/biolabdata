import { NextRequest } from 'next/server';
import prisma from '@/lib/prisma';
import { ensureReviewTable, initials, verifyReviewSig } from '@/lib/reviews';
import { esc, ownerPage, stars } from '@/lib/review-html';

export const dynamic = 'force-dynamic';

async function load(request: NextRequest, id: string | null, sig: string | null) {
  if (!id || !verifyReviewSig(id, sig)) return null;
  await ensureReviewTable();
  return prisma.review.findUnique({ where: { id } });
}

/** Shows the review with Publish / Delete buttons. A GET never changes anything,
 *  so mail scanners that open links cannot publish a review by themselves. */
export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id');
  const sig = request.nextUrl.searchParams.get('sig');
  const r = await load(request, id, sig);
  if (!r || !r.submittedAt) return ownerPage('Няма такова ревю', '<h1>Няма такова ревю</h1>', 404);

  const action = `/api/reviews/approve?id=${encodeURIComponent(r.id)}&sig=${encodeURIComponent(sig!)}`;
  return ownerPage(
    'Ревю',
    `<h1>${r.approved ? 'Публикувано ревю' : 'Ново ревю'}</h1>
<div class="card"><div class="stars">${stars(r.rating ?? 0)}</div><p>${esc(r.text ?? '').replace(/\n/g, '<br>')}</p>
<p class="muted">${esc(r.name ?? '')} · на сайта: <b>${esc(initials(r.name))}</b>${r.role ? ` · ${esc(r.role)}` : ''}${r.service ? ` · ${esc(r.service)}` : ''}</p></div>
<form method="post" action="${action}">
${r.approved ? '' : '<button class="btn blue" name="action" value="approve">Публикувай на сайта</button>'}
<button class="btn red" name="action" value="delete" onclick="return confirm('Да изтрия ли ревюто?')">${r.approved ? 'Махни от сайта' : 'Не публикувай'}</button>
</form>`
  );
}

export async function POST(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id');
  const sig = request.nextUrl.searchParams.get('sig');
  const r = await load(request, id, sig);
  if (!r || !r.submittedAt) return ownerPage('Няма такова ревю', '<h1>Няма такова ревю</h1>', 404);

  const form = await request.formData();
  const action = form.get('action');
  if (action === 'approve') {
    await prisma.review.update({ where: { id: r.id }, data: { approved: true, approvedAt: new Date() } });
  } else if (action === 'delete') {
    await prisma.review.delete({ where: { id: r.id } });
  } else {
    return ownerPage('Грешка', '<h1>Непознато действие</h1>', 400);
  }

  return ownerPage(
    'Готово',
    action === 'approve'
      ? '<h1>Ревюто е публикувано</h1><p>Ще се появи на началната страница до няколко минути.</p><a class="btn grey" href="/bg">Към сайта</a>'
      : '<h1>Ревюто е изтрито</h1>'
  );
}
