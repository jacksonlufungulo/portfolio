import "server-only";
import path from "node:path";

export const MEDIA_DIR = path.join(process.cwd(), "content", "uploads");

export const mediaTypes = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/svg+xml": "svg",
  "application/pdf": "pdf",
} as const;
