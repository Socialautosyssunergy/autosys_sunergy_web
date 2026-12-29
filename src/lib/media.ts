// R2-ready media resolver. Set NEXT_PUBLIC_MEDIA_BASE_URL to the Cloudflare R2
// public/custom domain (e.g. https://media.autosyssunergy.com) once the bucket
// exists; until then media falls back to local /public assets. No database.
const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL || "").replace(/\/$/, "");

export function mediaUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  const clean = path.replace(/^\//, "");
  return MEDIA_BASE ? `${MEDIA_BASE}/${clean}` : `/${clean}`;
}
