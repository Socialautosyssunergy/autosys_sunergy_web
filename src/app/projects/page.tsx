'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
export default function Page() {
 const [isScrolled,setIsScrolled]=useState(false);
 useEffect(()=>{const f=()=>setIsScrolled(window.scrollY>50);window.addEventListener('scroll',f);return ()=>window.removeEventListener('scroll',f);},[]);
 return (<div className="min-h-screen bg-blue-50"><Header isScrolled={isScrolled}/><main className="mx-auto max-w-5xl px-6 pb-20 pt-28">
 <h1 className="text-4xl font-bold text-slate-900">Industrial & Commercial Solar Projects</h1><p className="mt-5 text-lg leading-relaxed text-slate-700">Verified case studies are published only with client permission, capacity, location and photographs. Until the verified project set is updated here, our team can share relevant references during a proposal discussion.</p>
 <ul className="mt-10 grid gap-4 md:grid-cols-2">
            <li className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">Factory and warehouse rooftop solar</li>
            <li className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">Hospital and school solar plants</li>
            <li className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">Commercial building rooftop systems</li>
            <li className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">O&M, AMC and plant-health support</li>
</ul>
 <div className="mt-10 flex flex-wrap gap-4"><Link href="/contact" className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white">Request project references</Link>
 <Link href="/gallery" className="rounded-lg border border-blue-700 px-6 py-3 font-semibold text-blue-700">Gallery (demo media)</Link>
 <a href="https://wa.me/918818880540?text=Hello%20Autosys%20Sunergy%2C%20please%20share%20industrial%20project%20references." target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white">WhatsApp +91 88188 80540</a></div>
 </main><Footer/></div>);}
