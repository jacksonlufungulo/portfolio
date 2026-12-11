import "server-only";

export function isAdmin(password: unknown) {
  const configured = process.env.ADMIN_PASSWORD;
  const expected = configured || (process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN ? undefined : "admin");
  return Boolean(expected && password === expected);
}
