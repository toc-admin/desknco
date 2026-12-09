import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type WebhookRecord = {
  slug?: string;
  site?: string;
} | null;

type RevalidateBody = {
  type?: string;
  table?: string;
  slug?: string;
  record?: WebhookRecord;
  old_record?: WebhookRecord;
};

/**
 * Supabase Database Webhook / ručni trigger za ISR revalidaciju.
 * Header: x-revalidate-secret mora odgovarati REVALIDATE_SECRET.
 */
export async function POST(request: Request) {
  const secret = request.headers.get("x-revalidate-secret");
  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: RevalidateBody = {};
  try {
    body = (await request.json()) as RevalidateBody;
  } catch {
    // prazan/neispravan body je dozvoljen — revalidiramo samo listu i naslovnicu
  }

  const record = body.record ?? null;
  const oldRecord = body.old_record ?? null;

  // Ako je site odrediv i nije desknco, preskoči.
  const sites = [record?.site, oldRecord?.site].filter(
    (s): s is string => typeof s === "string" && s.length > 0
  );
  if (sites.length > 0 && !sites.includes("desknco")) {
    return NextResponse.json({ skipped: true });
  }

  const slugs = new Set(
    [body.slug, record?.slug, oldRecord?.slug].filter(
      (s): s is string => typeof s === "string" && s.length > 0
    )
  );

  const paths = ["/", "/novosti", ...[...slugs].map((slug) => `/novosti/${slug}`)];
  for (const path of paths) {
    revalidatePath(path);
  }

  return NextResponse.json({ revalidated: true, paths });
}
