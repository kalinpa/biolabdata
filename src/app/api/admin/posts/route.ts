import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { slugify } from '@/lib/utils';

const postSchema = z.object({
  titleBg: z.string().min(1),
  titleEn: z.string().min(1),
  slug: z.string().max(200).optional(),
  excerptBg: z.string().optional(),
  excerptEn: z.string().optional(),
  contentBg: z.string().min(1),
  contentEn: z.string().min(1),
  image: z.string().url().optional().or(z.literal('')),
  published: z.boolean().default(false),
});

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
      include: { author: { select: { name: true, email: true } } },
    });

    return NextResponse.json(posts);
  } catch (error) {
    console.error('Posts list error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const data = postSchema.parse(body);

    const author = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!author) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const slug = slugify(data.slug || data.titleEn || data.titleBg);

    if (!slug) {
      return NextResponse.json({ error: 'Invalid slug' }, { status: 400 });
    }

    const existing = await prisma.post.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json(
        { error: 'Публикация с този slug вече съществува' },
        { status: 409 }
      );
    }

    const post = await prisma.post.create({
      data: {
        slug,
        titleBg: data.titleBg,
        titleEn: data.titleEn,
        excerptBg: data.excerptBg || null,
        excerptEn: data.excerptEn || null,
        contentBg: data.contentBg,
        contentEn: data.contentEn,
        image: data.image || null,
        published: data.published,
        publishedAt: data.published ? new Date() : null,
        authorId: author.id,
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }
    console.error('Post create error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
