// Static / Cloudflare R2 media helpers (Supabase removed 2026-12-29).
import { mediaUrl } from "@/lib/media";

export interface VideoReviewData {
  id: string; customer_name: string; location: string; rating: number;
  system_capacity: string; monthly_savings: string; review_text: string;
  video_url: string; poster_url?: string; is_featured: boolean; created_at: string;
}

class MediaManager {
  getOptimizedUrl(path: string, _options?: unknown): string { return mediaUrl(path); }
  getResponsiveSrcSet(path: string): string {
    const url = mediaUrl(path);
    return [640, 768, 1024, 1280, 1920].map((w) => `${url} ${w}w`).join(", ");
  }
  getSEOImageProps(path: string, alt: string, options?: { width?: number; height?: number; priority?: boolean }) {
    return {
      src: mediaUrl(path), alt, srcSet: this.getResponsiveSrcSet(path),
      sizes: options?.priority ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" : "(max-width: 768px) 100vw, 50vw",
      loading: options?.priority ? ("eager" as const) : ("lazy" as const),
      decoding: "async" as const, ...options,
    };
  }
}
export const mediaManager = new MediaManager();
export const supabaseMedia = mediaManager; // legacy alias, remove after callers migrate
export function getOptimizedImageUrl(path: string, _options?: unknown): string { return mediaUrl(path); }
export function getResponsiveImageProps(path: string, alt: string, options?: { width?: number; height?: number; priority?: boolean }) {
  return mediaManager.getSEOImageProps(path, alt, options);
}
// Real video reviews only — none verified yet, so none shown. Add verified
// industrial project videos (R2 URLs) here when client supplies them.
export const getVideoReviews = async (): Promise<VideoReviewData[]> => [];
export const getSampleVideoReviews = (): VideoReviewData[] => [];
