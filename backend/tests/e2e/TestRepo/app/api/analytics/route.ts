import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Silently skip analytics if Supabase is not configured
  if (!url || !key || url === 'your_supabase_url') {
    return NextResponse.json({ success: true, skipped: true });
  }

  try {
    const body = await req.json();
    const { event, metadata } = body;

    if (!event || typeof event !== 'string') {
      return NextResponse.json({ error: 'Missing event' }, { status: 400 });
    }

    const supabase = createClient(url, key);

    const { error } = await supabase.from('analytics').insert({
      event: String(event).slice(0, 100),
      metadata: metadata ?? {},
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (err) {
    // Analytics failures are non-critical — log but don't surface to client
    console.error('Analytics API error:', err);
    return NextResponse.json({ success: true });
  }
}
