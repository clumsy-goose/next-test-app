import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name');

  if (!name) {
    return NextResponse.json(
      { error: 'Missing name query parameter' },
      { status: 400 },
    );
  }

  const cookieValue = request.cookies.get(name)?.value ?? null;

  return NextResponse.json({
    name,
    value: cookieValue,
  });
}
