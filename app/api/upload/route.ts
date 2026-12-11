import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { isAdmin } from "@/lib/admin-auth";
import { MEDIA_DIR, mediaTypes } from "@/lib/media";

export const dynamic = "force-dynamic";

const useBlob = !!process.env.BLOB_READ_WRITE_TOKEN;

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
/** POST /api/upload — protected image and PDF upload. */
export async function POST(request: Request) {
  if (!isAdmin(request.headers.get("x-admin-password"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }
  const extension = Object.hasOwn(mediaTypes, file.type)
    ? mediaTypes[file.type as keyof typeof mediaTypes]
    : undefined;
  if (!extension) {
    return NextResponse.json(
      { error: "Unsupported file type. Use JPG, PNG, WEBP, GIF, AVIF, SVG or PDF." },
      { status: 400 }
    );
  }
  if (file.size === 0 || file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Choose a non-empty file under 8 MB." },
      { status: 400 }
    );
  }

  const base =
    (file.name || "image")
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-z0-9-_]+/gi, "-")
      .slice(0, 40)
      .toLowerCase() || "image";
  const name = `${base}-${randomUUID()}.${extension}`;

  if (process.env.VERCEL && !useBlob) {
    return NextResponse.json({ error: "Connect a Vercel Blob store to upload files." }, { status: 500 });
  }
  try {
    if (useBlob) {
      const blob = await put(`uploads/${name}`, file, {
        access: "public",
        contentType: file.type,
      });
      return NextResponse.json({ url: blob.url });
    }
    await fs.mkdir(MEDIA_DIR, { recursive: true });
    await fs.writeFile(path.join(MEDIA_DIR, name), Buffer.from(await file.arrayBuffer()), { flag: "wx" });
    return NextResponse.json({ url: `/media/${name}` });
  } catch {
    return NextResponse.json({ error: "Could not store the file. Try uploading it again." }, { status: 500 });
  }
}
