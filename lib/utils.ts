import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names safely (shadcn convention). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function imageSource(value: string) {
  const src = value.trim();
  if (/^\/(?![\/\\])/.test(src)) return src;
  try {
    if (new URL(src).protocol === "https:") return src;
  } catch {
    // An empty or incomplete URL has no public image to render.
  }
}

export function publicHref(value = "") {
  const href = value.trim();
  if (!href || href === "#" || href.includes("\\")) return "";
  if (/^(#|\/(?!\/))/.test(href)) return href;
  const withProtocol = /^[\w-]+(?:\.[\w-]+)+(?:[/:?#]|$)/.test(href) ? `https://${href}` : href;
  try {
    const url = new URL(withProtocol);
    if (["https:", "http:", "mailto:", "tel:"].includes(url.protocol)) return url.href;
  } catch {
    // Omit empty or unfinished links from the public site.
  }
  return "";
}

/**
 * Coerce a possibly-malformed site URL (e.g. a bare host with no protocol, as
 * can be entered via /admin) into a valid absolute URL. Prevents `new URL()`
 * from throwing during metadata generation and crashing every page.
 */
export function normalizeUrl(
  raw: string | undefined | null,
  fallback = "https://example.com"
): string {
  const value = (raw ?? "").trim();
  if (!value) return fallback;
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    return new URL(withProtocol).toString().replace(/\/$/, "");
  } catch {
    return fallback;
  }
}
