import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { canonicalProjectHost } from '@/lib/canonical-host';

export async function GET() {
  const headersList = await headers();
  const host = headersList.get('host') || 'revealr.rounakneema.in';
  
  // llms.txt remains public but is not a Sitemap protocol file.
  const origin = canonicalProjectHost(host)?.origin ?? `https://${host}`;
  const sitemapLines = `Sitemap: ${origin}/sitemap.xml`;

  const content = `User-agent: *
Allow: /

# AI & LLM Crawlers
User-agent: GPTBot
Allow: /

User-agent: CCBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: Google-Extended
Allow: /

# Sitemaps
${sitemapLines}
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
