import { NextResponse } from 'next/server';
import { store } from '@/lib/store';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { code } = body;

    if (!code) {
      return NextResponse.json({ success: false, message: 'Scratch code is required' }, { status: 400, headers: corsHeaders });
    }

    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
    const result = store.verifyScratchCode(code, ip);

    return NextResponse.json(result, { headers: corsHeaders });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Invalid request' }, { status: 400, headers: corsHeaders });
  }
}
