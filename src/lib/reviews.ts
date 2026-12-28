import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import prisma from "@/lib/prisma";

// The table is created on first use, so no separate migration step is needed.
// Column names follow Prisma's conventions for the Review model.
let tableReady: Promise<void> | null = null;
export function ensureReviewTable(): Promise<void> {
  if (!tableReady) {
    tableReady = (async () => {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS "Review" (
          "id" TEXT NOT NULL PRIMARY KEY,
          "token" TEXT NOT NULL,
          "name" TEXT,
          "role" TEXT,
          "service" TEXT,
          "rating" INTEGER,
          "text" TEXT,
          "locale" TEXT,
          "submittedAt" TIMESTAMP(3),
          "approved" BOOLEAN NOT NULL DEFAULT false,
          "approvedAt" TIMESTAMP(3),
          "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`);
      await prisma.$executeRawUnsafe(
        `CREATE UNIQUE INDEX IF NOT EXISTS "Review_token_key" ON "Review"("token")`,
      );
    })().catch((e) => {
      tableReady = null;
      throw e;
    });
  }
  return tableReady;
}

function adminKey(): string | null {
  const k = process.env.REVIEW_ADMIN_KEY;
  return k && k.length >= 16 ? k : null;
}

export function isAdminKey(candidate: string | null): boolean {
  const k = adminKey();
  if (!k || !candidate) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(k);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Signature for the approve link in the owner's email. */
export function signReviewId(id: string): string | null {
  const k = adminKey();
  return k
    ? createHmac("sha256", k).update(`approve:${id}`).digest("base64url")
    : null;
}

export function verifyReviewSig(id: string, sig: string | null): boolean {
  const expected = signReviewId(id);
  if (!expected || !sig) return false;
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function newReviewToken(): string {
  return randomBytes(9).toString("base64url");
}

/** "Иван Петров" -> "И. П."; a single name keeps only its first letter. */
export function initials(name: string | null): string {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean).slice(0, 3);
  if (parts.length === 0) return "";
  return parts.map((p) => `${p.charAt(0).toLocaleUpperCase("bg")}.`).join(" ");
}

export type PublicReview = {
  id: string;
  initials: string;
  role: string | null;
  service: string | null;
  rating: number;
  text: string;
  date: string;
};

/** Approved reviews for the site. Never exposes the full name. */
export async function getApprovedReviews(): Promise<PublicReview[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    await ensureReviewTable();
    const rows = await prisma.review.findMany({
      where: { approved: true, submittedAt: { not: null } },
      orderBy: { approvedAt: "desc" },
      take: 24,
    });
    return rows.map((r) => ({
      id: r.id,
      initials: initials(r.name),
      role: r.role,
      service: r.service,
      rating: r.rating ?? 5,
      text: r.text ?? "",
      date: (r.submittedAt ?? r.createdAt).toISOString().slice(0, 10),
    }));
  } catch (e) {
    console.error("Reviews load error:", e);
    return [];
  }
}
