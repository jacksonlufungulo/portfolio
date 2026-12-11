import { promises as fs } from "node:fs";
import path from "node:path";
import { MEDIA_DIR, mediaTypes } from "@/lib/media";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;
  const match = /^[a-z0-9_-]+\.([a-z0-9]+)$/.exec(filename);
  const type = match && Object.entries(mediaTypes).find(([, ext]) => ext === match[1])?.[0];
  if (!type) return new Response(null, { status: 404 });

  try {
    const bytes = await fs.readFile(path.join(MEDIA_DIR, filename));
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Security-Policy": "sandbox; default-src 'none'; style-src 'unsafe-inline'",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
