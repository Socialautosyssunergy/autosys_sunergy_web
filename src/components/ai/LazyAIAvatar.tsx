'use client';

import dynamic from 'next/dynamic';

// The assistant launcher (JS + 728KB avatar video) is not needed for first
// paint on any page; load it after hydration instead of in the root bundle.
const AIAvatar = dynamic(() => import('./AIAvatar'), { ssr: false });

export default function LazyAIAvatar() {
  return <AIAvatar />;
}
