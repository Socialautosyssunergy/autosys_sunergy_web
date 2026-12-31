import React from 'react'

// CMS admin must never be indexed (robots.txt already disallows /studio/).
export const metadata = { title: 'Studio | Autosys Sunergy', robots: { index: false, follow: false } }

export const dynamic = 'force-dynamic'
export const revalidate = 0
export const runtime = 'nodejs'

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
