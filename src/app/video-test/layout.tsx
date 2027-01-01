import type { Metadata } from "next";
// Internal video test page: it was indexable and inherited the site-wide
// title/description, so search engines could index a thin test page
// under the homepage title. Keep it crawlable (so this noindex is seen) but out of the
// index; real commercial/industrial pages are unaffected.
export const metadata: Metadata = {
  title: 'Video Test | Autosys Sunergy',
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
