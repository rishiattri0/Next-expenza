import { auth } from "@clerk/nextjs/server";
import { sealRecords } from "@/lib/liveRecords";

const noStore = { "Cache-Control": "private, no-store" };

/**
 * Renews the sealed live query. A Route Handler (not a Server Action) so a
 * pending write cannot queue ahead of the renewal.
 */
export async function POST(request: Request) {
  const { userId } = await auth();

  if (!userId) {
    return Response.json({ error: "UNAUTHENTICATED" }, { status: 401, headers: noStore });
  }

  // The page sends the user it was loaded for: refuse if the session changed.
  let requestedUserId: string | undefined;
  try {
    const body = (await request.json()) as { userId?: string };
    requestedUserId = body?.userId;
  } catch {
    requestedUserId = undefined;
  }

  if (requestedUserId && requestedUserId !== userId) {
    return Response.json({ error: "UNAUTHENTICATED" }, { status: 401, headers: noStore });
  }

  try {
    const sealed = await sealRecords(userId);
    return Response.json(sealed, { headers: noStore });
  } catch (error) {
    console.error("Failed to seal the live expenses query:", error);
    return Response.json({ error: "REALTIME_UNAVAILABLE" }, { status: 503, headers: noStore });
  }
}
