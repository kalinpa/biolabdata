import { NextResponse } from 'next/server';
import { getApprovedReviews } from '@/lib/reviews';

export const dynamic = 'force-dynamic';

/** Approved reviews (initials only). Cached at the edge for a few minutes. */
export async function GET() {
  const reviews = await getApprovedReviews();
  return NextResponse.json(
    { reviews },
    { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600' } }
  );
}
