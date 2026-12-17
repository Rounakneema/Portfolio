import { NextResponse } from 'next/server';
import { productCopy, productForHost, type ProductSlug } from '@/lib/product-copy';
import { projectFaqs } from '@/lib/projectFaqs';
export async function GET(request: Request) {
  const param = new URL(request.url).searchParams.get('project');
  const slug = param && Object.prototype.hasOwnProperty.call(productCopy, param) ? param as ProductSlug : productForHost(request.headers.get('host') || '');
  if (!slug) return NextResponse.json({ error: 'Unknown project' }, { status: 404 });
  const p = productCopy[slug];
  return NextResponse.json({ '@context': 'https://schema.org', '@type': 'FAQPage', about: { '@type': 'SoftwareApplication', name: p.name, description: p.desc, author: { '@type': 'Person', name: 'Rounak Neema', url: 'https://rounakneema.in' } }, mainEntity: projectFaqs[slug].map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) });
}
