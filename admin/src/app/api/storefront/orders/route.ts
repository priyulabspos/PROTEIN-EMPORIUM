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

export async function GET() {
  const orders = store.getOrders();
  return NextResponse.json({
    success: true,
    count: orders.length,
    data: orders
  }, { headers: corsHeaders });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customer_name, customer_email, customer_phone, items, total_amount, payment_method, shipping_address } = body;

    if (!customer_name || !total_amount) {
      return NextResponse.json({ success: false, message: 'Customer name and total amount required' }, { status: 400, headers: corsHeaders });
    }

    const newOrder = store.createOrder({
      customer_name,
      customer_email: customer_email || `${customer_name.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
      customer_phone: customer_phone || '+91 98000 00000',
      total_amount: Number(total_amount),
      subtotal: Number(body.subtotal) || Number(total_amount),
      discount_amount: Number(body.discount_amount) || 0,
      payment_method: payment_method || 'COD',
      payment_status: payment_method === 'COD' ? 'PENDING' : 'PAID',
      status: 'CONFIRMED',
      items: items || [],
      shipping_address: shipping_address || {
        name: customer_name,
        phone: customer_phone || '9800000000',
        address: 'Customer Address',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110001'
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Order created successfully',
      data: newOrder
    }, { headers: corsHeaders });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message || 'Failed to place order' }, { status: 400, headers: corsHeaders });
  }
}
