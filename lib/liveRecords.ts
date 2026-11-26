import "server-only";

import { createRealtime, rawSql } from "@neon/realtime/server";
import type { SealedLiveQuery } from "@neon/realtime/client";

import { db } from "@/lib/db";
import type { LiveExpenseRow } from "@/types/live";

let realtime: ReturnType<typeof createRealtime> | undefined;

/** Realtime server (holds the secret). Created lazily so `next build` works without env vars. */
function getRealtime() {
  const secret = process.env.NEON_REALTIME_SECRET;
  const databaseUrl = process.env.DATABASE_URL;

  if (!secret || !databaseUrl) {
    throw new Error(
      "Neon Realtime is not configured: NEON_REALTIME_SECRET and DATABASE_URL are required."
    );
  }

  return (realtime ??= createRealtime({
    secret,
    db: new URL(databaseUrl).pathname.slice(1),
    debugMode: process.env.NODE_ENV === "development",
  }));
}

export const getRealtimeUrl = () => process.env.NEON_REALTIME_URL ?? "";

/**
 * The only place the live query is built: the server read, the seal and every
 * renewal use it, so their fingerprints match. `userId` always comes from the
 * Clerk session, never from the client.
 */
export function recordsQuery(userId: string) {
  return rawSql<LiveExpenseRow>(
    `SELECT id, text, amount, category, date FROM "Record"
     WHERE "userId" = $1
     ORDER BY date DESC, id DESC
     LIMIT 10`,
    [userId]
  );
}

export const sealRecords = (
  userId: string
): Promise<SealedLiveQuery<LiveExpenseRow>> =>
  getRealtime().seal({ query: recordsQuery(userId) });

/** Read the same rows with Prisma and seal the live query in one go. */
export async function loadLiveRecords(userId: string): Promise<{
  rows: LiveExpenseRow[];
  sealedQuery: SealedLiveQuery<LiveExpenseRow>;
}> {
  const [rows, sealedQuery] = await Promise.all([
    db.record.findMany({
      where: { userId },
      orderBy: [{ date: "desc" }, { id: "desc" }],
      take: 10,
      select: {
        id: true,
        text: true,
        amount: true,
        category: true,
        date: true,
      },
    }),
    sealRecords(userId),
  ]);

  return {
    rows: rows.map((row) => ({
      id: row.id,
      text: row.text,
      amount: row.amount,
      category: row.category,
      date: row.date.toISOString(),
    })),
    sealedQuery,
  };
}
