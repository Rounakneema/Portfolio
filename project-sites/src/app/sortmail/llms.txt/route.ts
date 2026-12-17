import { NextResponse } from 'next/server';
import { productReference } from '@/lib/product-reference';
export async function GET() {
  return new NextResponse(productReference('sortmail'), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=600' } });
}
