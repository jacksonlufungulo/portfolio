import "server-only";
import { randomUUID } from "node:crypto";
import { promises as fs } from "fs";
import path from "path";
import { list, put } from "@vercel/blob";
import { defaultContent, type SiteContent } from "@/lib/data";
import { publicHref } from "@/lib/utils";

/**
 * Storage strategy:
 * - On Vercel (BLOB_READ_WRITE_TOKEN present) the filesystem is read-only, so
 *   content is persisted to Vercel Blob.
 * - Locally, saves go to a separate file so the seed remains reusable.
 *
 * Read order in Blob mode: saved blob → committed seed file → defaults, so a
 * fresh deploy shows the content committed to the repo until the first admin
 * save in production.
 */
const useBlob = !!process.env.BLOB_READ_WRITE_TOKEN;
const BLOB_KEY = "site-content.json";
const CONTENT_DIR = path.join(process.cwd(), "content");
const CONTENT_FILE = path.join(CONTENT_DIR, "site-content.json");
const LOCAL_CONTENT_FILE = path.join(CONTENT_DIR, "site-content.local.json");

/**
 * Shallow-merge persisted content over the defaults, deep-merging siteConfig so
 * newly added keys still resolve even if the saved data predates them.
 */
export function withDefaults(saved: Partial<SiteContent>): SiteContent {
  return {
    ...defaultContent,
    ...saved,
    siteConfig: { ...defaultContent.siteConfig, ...(saved.siteConfig ?? {}) },
    sectionCopy: { ...defaultContent.sectionCopy, ...saved.sectionCopy },
  };
}

async function readContentFile(file = CONTENT_FILE): Promise<SiteContent | null> {
  try {
    const raw = await fs.readFile(file, "utf8");
    return withDefaults(JSON.parse(raw) as Partial<SiteContent>);
  } catch {
    return null;
  }
}

/** Read the current site content (falls back to seed file, then defaults). */
export async function getContent(): Promise<SiteContent> {
  try {
    if (useBlob) {
      const { blobs } = await list({ prefix: BLOB_KEY });
      const found = blobs.find((b) => b.pathname === BLOB_KEY);
      if (found) {
        const url = new URL(found.url);
        url.searchParams.set("version", String(found.uploadedAt.getTime()));
        const res = await fetch(url, { cache: "no-store" });
        if (res.ok) {
          return withDefaults((await res.json()) as Partial<SiteContent>);
        }
      }
      // No saved blob yet → use the committed seed file, else defaults.
      return (await readContentFile()) ?? defaultContent;
    }

    return (await readContentFile(LOCAL_CONTENT_FILE)) ?? (await readContentFile()) ?? defaultContent;
  } catch {
    return defaultContent;
  }
}

export function publicContent(content: SiteContent): SiteContent {
  const visibleLinks = <T extends { href: string }>(links: T[]) =>
    links.map((link) => ({ ...link, href: publicHref(link.href) })).filter(({ href }) => href);
  return {
    ...content,
    siteConfig: { ...content.siteConfig, cvUrl: publicHref(content.siteConfig.cvUrl) },
    navLinks: visibleLinks(content.navLinks),
    socials: visibleLinks(content.socials),
    projects: content.projects.filter((project) => project.published !== false).map((project) => ({
      ...project,
      demo: publicHref(project.demo),
      repo: publicHref(project.repo),
      links: visibleLinks(project.links ?? []),
    })),
    blogPosts: content.blogPosts.map((post) => ({ ...post, href: publicHref(post.href) })),
  };
}

/** Persist site content (Blob in production, filesystem locally). */
export async function saveContent(content: SiteContent): Promise<void> {
  if (useBlob) {
    await put(BLOB_KEY, JSON.stringify(content, null, 2), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    return;
  }

  if (process.env.VERCEL) throw new Error("Connect a Vercel Blob store to save portfolio changes.");
  await fs.mkdir(CONTENT_DIR, { recursive: true });
  const temporary = `${LOCAL_CONTENT_FILE}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(temporary, JSON.stringify(content, null, 2), "utf8");
    await fs.rename(temporary, LOCAL_CONTENT_FILE);
  } finally {
    await fs.rm(temporary, { force: true });
  }
}
