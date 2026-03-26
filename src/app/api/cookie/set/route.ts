import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name');
  const value = searchParams.get('value');

  if (!name || !value) {
    return NextResponse.json(
      { error: 'Missing name or value query parameter' },
      { status: 400 },
    );
  }

  const response = NextResponse.json({
    success: true,
    cookie: { name, value },
  });

  response.cookies.set(name, value, {
    path: '/',
  });

  return response;
}
