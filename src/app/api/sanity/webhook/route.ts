import { NextResponse } from 'next/server';
// Supabase removed 2026-12-29: Sanity content is read directly, no DB sync.
export async function POST() { return NextResponse.json({ ok: true, synced: false }); }
