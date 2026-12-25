import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';

interface Props {
  params: { id: string };
}

async function isAdmin() {
  const session = await getServerSession(authOptions);
  return !!session && session.user.role === 'ADMIN';
}

// Keep publishedAt in step with the published flag: set it the first time a
// post is published, keep the original date on later edits.
function publishedAtFor(published: boolean, current: Date | null) {
  if (!published) return current;
  return current || new Date();
}

export async function GET(request: NextRequest, { params }: Props) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const post = await prisma.post.findUnique({ where: { id: params.id } });
  if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(post);
}

export async function PUT(request: NextRequest, { params }: Props) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const existing = await prisma.post.findUnique({ where: { id: params.id } });
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const data = await request.json();
  const published = !!data.published;
  const post = await prisma.post.update({
    where: { id: params.id },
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
      publishedAt: publishedAtFor(published, existing.publishedAt),
    },
  });
  return NextResponse.json(post);
}

// Used by the publish/unpublish toggle in the admin blog list
export async function PATCH(request: NextRequest, { params }: Props) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const existing = await prisma.post.findUnique({ where: { id: params.id } });
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const data = await request.json();
  if (typeof data.published !== 'boolean') {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const post = await prisma.post.update({
    where: { id: params.id },
    data: {
      published: data.published,
      publishedAt: publishedAtFor(data.published, existing.publishedAt),
    },
  });
  return NextResponse.json(post);
}

export async function DELETE(request: NextRequest, { params }: Props) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await prisma.post.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
