import { NextRequest, NextResponse } from 'next/server';
import { runSocialMediaAgent } from '@/lib/agent';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { platform, topic, facebookCredentials, instagramCredentials } = body;

    if (!platform || !topic) {
      return NextResponse.json(
        { error: 'Platform and topic are required' },
        { status: 400 }
      );
    }

    const results = await runSocialMediaAgent({
      platform,
      topic,
      facebookCredentials,
      instagramCredentials,
    });

    return NextResponse.json({ results });
  } catch (error: any) {
    console.error('Error in post API:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
