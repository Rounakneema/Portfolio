import { NextResponse } from 'next/server';
import { productForHost } from '@/lib/product-copy';
import { productReference } from '@/lib/product-reference';
export async function GET(request: Request) {
  const slug = productForHost(request.headers.get('host') || '');
  if (!slug) return new NextResponse('Unknown project', { status: 404 });
  return new NextResponse(productReference(slug), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=600' } });
}
