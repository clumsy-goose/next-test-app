import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') || 'World';

  const timestamp = new Date().toISOString();
  const userAgent = request.headers.get('user-agent') || 'Unknown';
  const acceptLanguage = request.headers.get('accept-language') || 'Unknown';

  return NextResponse.json({
    message: `Hello ${name} from Edge Runtime!`,
    runtime: 'edge',
    timestamp,
    userAgent,
    acceptLanguage,
    features: [
      'Global edge deployment',
      'Ultra-low latency',
      'Instant cold start',
      'Web APIs support',
      'Geolocation data',
    ],
    limitations: [
      'No Node.js specific APIs',
      'No file system access',
      'Limited package support',
      'No long-running tasks',
    ],
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const processed = {
      ...body,
      processed: true,
      edge: true,
      timestamp: new Date().toISOString(),
      edgeFeatures: {
        global: true,
        lowLatency: true,
        instantStart: true,
      },
    };

    return NextResponse.json(processed);
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid JSON payload' },
      { status: 400 },
    );
  }
}
