
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      titleBg: true,
      titleEn: true,
      slug: true,
      published: true,
      createdAt: true,
    },
  });

  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const data = await request.json();

  const author = session.user?.email
    ? await prisma.user.findUnique({ where: { email: session.user.email } })
    : null;
  if (!author) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const published = !!data.published;
  const post = await prisma.post.create({
    data: {
      titleBg: data.titleBg,
      titleEn: data.titleEn,
      slug: data.slug,
      excerptBg: data.excerptBg || null,
      excerptEn: data.excerptEn || null,
      contentBg: data.contentBg,
      contentEn: data.contentEn,
      image: data.image || null,
      published,
      publishedAt: published ? new Date() : null,
      authorId: author.id,
    },
  });

  return NextResponse.json(post, { status: 201 });
}
