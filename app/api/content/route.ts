import { NextResponse } from "next/server";
import { getContent, publicContent, saveContent, withDefaults } from "@/lib/content-store";
import { isAdmin } from "@/lib/admin-auth";
import { defaultContent, type SiteContent } from "@/lib/data";

export const dynamic = "force-dynamic";

/** GET /api/content — public read of the current site content. */
export async function GET(request: Request) {
  const password = request.headers.get("x-admin-password");
  if (password !== null && !isAdmin(password)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const content = await getContent();
  return NextResponse.json(
    password !== null ? content : publicContent(content),
    { headers: { "Cache-Control": "no-store" } }
  );
}

/** PUT /api/content — protected write. Requires x-admin-password header. */
export async function PUT(request: Request) {
  const password = request.headers.get("x-admin-password");
  if (!isAdmin(password)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Partial<SiteContent>;
  try {
    body = (await request.json()) as Partial<SiteContent>;
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Light validation: every top-level key from the schema must be present.
  const requiredKeys = Object.keys(defaultContent) as (keyof SiteContent)[];
  const missing = requiredKeys.filter((k) => k !== "sectionCopy" && !(k in body));
  if (missing.length) {
    return NextResponse.json(
      { error: `Missing fields: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  if (!body.siteConfig || typeof body.siteConfig !== "object" ||
      requiredKeys.some((key) => Array.isArray(defaultContent[key]) && !Array.isArray(body[key]))) {
    return NextResponse.json({ error: "Invalid portfolio content." }, { status: 400 });
  }
  try {
    await saveContent(withDefaults(body));
    return NextResponse.json({ ok: true });
  } catch {
    const error = process.env.VERCEL && !process.env.BLOB_READ_WRITE_TOKEN
      ? "Connect a Vercel Blob store to save portfolio changes."
      : "Could not save your changes. Keep this page open and try again.";
    return NextResponse.json({ error }, { status: 500 });
  }
}
