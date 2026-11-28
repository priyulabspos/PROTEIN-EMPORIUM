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

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const search = searchParams.get('q');
  const featured = searchParams.get('featured');

  let products = store.getProducts();

  if (category && category !== 'All') {
    products = products.filter(p => {
      const cat = store.getCategories().find(c => c.id === p.category_id);
      return cat?.name.toLowerCase() === category.toLowerCase() || cat?.slug === category.toLowerCase();
    });
  }

  if (search) {
    const q = search.toLowerCase();
    products = products.filter(p => p.name.toLowerCase().includes(q) || p.slug.includes(q));
  }

  if (featured === 'true') {
    products = products.filter(p => p.is_featured);
  }

  return NextResponse.json({
    success: true,
    count: products.length,
    data: products
  }, { headers: corsHeaders });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const saved = store.saveProduct(body);
    return NextResponse.json({ success: true, data: saved }, { headers: corsHeaders });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to save product' }, { status: 400, headers: corsHeaders });
  }
}
