'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => { const f=()=>setIsScrolled(window.scrollY>50); window.addEventListener('scroll',f); return ()=>window.removeEventListener('scroll',f); },[]);
  return (<div className="min-h-screen bg-blue-50"><Header isScrolled={isScrolled} />
    <main className="mx-auto max-w-5xl px-6 pb-20 pt-28">
      <h1 className="text-4xl font-bold text-slate-900">Certifications & Approvals</h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-700">Certification and empanelment documents are shared with clients during proposal and vendor-registration stage. This page will list only documents verified from the issuing authority.</p>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
            <li className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">Company and GST documents for vendor registration</li>
            <li className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">Distribution authorisations, where applicable</li>
            <li className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">DISCOM net-metering process support in Madhya Pradesh</li>
            <li className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">Quality and safety documentation shared on request</li>
      </ul>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/contact" className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white">Request documents</Link>
        <a href="https://wa.me/918818880540?text=Hello%20Autosys%20Sunergy%2C%20I%20want%20details%20for%20a%20commercial%2Findustrial%20solar%20project." target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white">WhatsApp +91 88188 80540</a>
      </div>
      <p className="mt-8 text-sm text-slate-600">For home rooftop solar and PM Surya Ghar subsidy, visit our sister company <a className="font-semibold text-blue-700 underline" href="https://www.autosyssolar.com" target="_blank" rel="noopener noreferrer">Autosys Indore</a>.</p>
    </main><Footer /></div>);
}
