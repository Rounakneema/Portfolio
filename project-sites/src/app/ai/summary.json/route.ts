import { NextResponse } from 'next/server';
import { productCopy, productForHost, productOrigin } from '@/lib/product-copy';
export async function GET(request: Request) {
  const slug = productForHost(request.headers.get('host') || '');
  if (!slug) return NextResponse.json({ error: 'Unknown project' }, { status: 404 });
  const p = productCopy[slug];
  return NextResponse.json({ name: p.name, description: p.desc, url: productOrigin(slug) + '/', author: 'Rounak Neema', type: 'SoftwareApplication', status: p.status, capabilities: p.features.map(([title, detail]) => ({ title, detail })), outcomes: p.outcomes });
}
