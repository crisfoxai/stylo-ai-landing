import { NextRequest, NextResponse } from 'next/server';
import { postWaitlist } from '@/lib/api-client';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, locale } = body as { email?: string; locale?: string };

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    await postWaitlist({ email, locale: locale ?? 'es' });
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error('[waitlist]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
