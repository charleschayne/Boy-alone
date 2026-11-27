import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Please check your signup details and try again.' }, { status: 400 });
    }
    const { name, email, phone } = body as Record<string, unknown>;
    if (typeof name !== 'string' || !name.trim() || name.length > 120 || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || email.length > 254 || typeof phone !== 'string' || phone.trim().length < 7 || phone.length > 40) {
      return NextResponse.json({ error: 'Enter your name, a valid email address, and phone number.' }, { status: 400 });
    }
    if (!supabase) {
      console.error('Waitlist database is not configured.');
      return NextResponse.json({ error: 'Signups are temporarily unavailable. Please try again later.' }, { status: 503 });
    }
    const { error } = await supabase.from('waitlist').insert([{ name: name.trim(), email: email.trim().toLowerCase(), phone: phone.trim() }]);
    if (error) {
      console.error('Waitlist insert failed:', { code: error.code, message: error.message });
      if (error.code === '23505') return NextResponse.json({ error: 'That email is already on the list. Thanks for joining!' }, { status: 200 });
      if (error.code === '42501' || error.code === 'PGRST301') return NextResponse.json({ error: 'Signups are temporarily unavailable. Please try again later.' }, { status: 503 });
      return NextResponse.json({ error: 'We could not save your signup. Please try again shortly.' }, { status: 503 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Waitlist request failed:', error instanceof Error ? error.message : 'Invalid request');
    return NextResponse.json({ error: 'We could not process your signup. Please check your details and try again.' }, { status: 400 });
  }
}
