import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { slugify } from '@/lib/utils';

const updateSchema = z.object({
  titleBg: z.string().min(1).optional(),
  titleEn: z.string().min(1).optional(),
  slug: z.string().max(200).optional(),
  excerptBg: z.string().nullable().optional(),
  excerptEn: z.string().nullable().optional(),
  contentBg: z.string().min(1).optional(),
  contentEn: z.string().min(1).optional(),
  image: z.string().url().nullable().optional().or(z.literal('')),
  published: z.boolean().optional(),
});

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const post = await prisma.post.findUnique({
      where: { id: params.id },
      include: { tags: true },
    });

    if (!post) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error('Post get error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const data = updateSchema.parse(body);

    const existing = await prisma.post.findUnique({
      where: { id: params.id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    let slug = existing.slug;
    if (data.slug) {
      slug = slugify(data.slug);
      if (!slug) {
        return NextResponse.json({ error: 'Invalid slug' }, { status: 400 });
      }
      const conflict = await prisma.post.findFirst({
        where: { slug, NOT: { id: params.id } },
      });
      if (conflict) {
        return NextResponse.json(
          { error: 'Публикация с този slug вече съществува' },
          { status: 409 }
        );
      }
    }

    const post = await prisma.post.update({
      where: { id: params.id },
      data: {
        ...(data.titleBg !== undefined ? { titleBg: data.titleBg } : {}),
        ...(data.titleEn !== undefined ? { titleEn: data.titleEn } : {}),
        slug,
        ...(data.excerptBg !== undefined
          ? { excerptBg: data.excerptBg || null }
          : {}),
        ...(data.excerptEn !== undefined
          ? { excerptEn: data.excerptEn || null }
          : {}),
        ...(data.contentBg !== undefined ? { contentBg: data.contentBg } : {}),
        ...(data.contentEn !== undefined ? { contentEn: data.contentEn } : {}),
        ...(data.image !== undefined ? { image: data.image || null } : {}),
        ...(data.published !== undefined
          ? {
              published: data.published,
              publishedAt: data.published
                ? existing.publishedAt || new Date()
                : existing.publishedAt,
            }
          : {}),
      },
    });

    return NextResponse.json(post);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }
    console.error('Post update error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await prisma.post.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Post delete error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
