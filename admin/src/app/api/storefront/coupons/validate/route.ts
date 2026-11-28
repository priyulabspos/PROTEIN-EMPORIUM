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
    const { code, cartAmount } = body;

    if (!code) {
      return NextResponse.json({ success: false, message: 'Coupon code is required' }, { status: 400, headers: corsHeaders });
    }

    const result = store.validateCoupon(code, Number(cartAmount) || 0);
    return NextResponse.json(result, { headers: corsHeaders });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Invalid request body' }, { status: 400, headers: corsHeaders });
  }
}
