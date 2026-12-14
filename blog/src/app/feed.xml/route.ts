import { blogAuthor, getAllPosts } from '@/lib/posts';

export const dynamic = 'force-static';

function escapeXml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

export function GET() {
  const site = 'https://rounakneema.in/blog';
  const items = getAllPosts().map(post => {
    const link = `${site}/posts/${encodeURIComponent(post.slug)}`;
    const pubDate = post.publishedDate && new Date(post.publishedDate);
    const date = pubDate && Number.isFinite(pubDate.valueOf()) ? `<pubDate>${pubDate.toUTCString()}</pubDate>` : '';
    return `<item><title>${escapeXml(post.title)}</title><link>${link}</link><guid>${link}</guid>${date}<description>${escapeXml(post.excerpt)}</description></item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Engineering Notes | ${escapeXml(blogAuthor.name)}</title><link>${site}</link><description>Systems, infrastructure, security, and experiments.</description>${items.join('')}</channel></rss>`, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
