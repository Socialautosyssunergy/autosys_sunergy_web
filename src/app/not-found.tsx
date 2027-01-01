import Link from 'next/link';
export const metadata = { title: 'Page Not Found | Autosys Sunergy', robots: { index: false } };
export default function NotFound() {
  return (<main className="mx-auto max-w-3xl px-6 py-32 text-center">
    <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">404</p>
    <h1 className="mt-3 text-4xl font-bold text-slate-900">Page not found</h1>
    <p className="mt-4 text-slate-600">This page may have moved. Explore our industrial and commercial solar services, or contact the team on 8818880540. Looking for home rooftop solar? Visit our sister company Autosys Indore at autosyssolar.com.</p>
    <div className="mt-8 flex flex-wrap justify-center gap-4">
      <Link href="/services" className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white">Industrial Solar Services</Link>
      <Link href="/contact" className="rounded-lg border border-blue-700 px-6 py-3 font-semibold text-blue-700">Contact Autosys Sunergy</Link>
      <a href="https://autosyssolar.com" className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-800">Home Solar — Autosys Indore</a>
      <a href="https://wa.me/918818880540" className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white">WhatsApp +91 88188 80540</a>
    </div></main>);
}
