import Script from 'next/script';
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from 'next';
import { UnifiedFooter } from '@/components/UnifiedFooter';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';
import './globals.css';
import './editorial.css';
import './journal-brand.css';

export const metadata: Metadata = {
  title: 'Engineering Notes | Rounak Neema',
  description: 'A personal archive of engineering logs, security research, and CTF writeups.',
  metadataBase: new URL('https://rounakneema.in'),
  alternates: { types: { 'application/rss+xml': '/blog/feed.xml' } },
  keywords: ['Cybersecurity', 'DevOps', 'Engineering', 'Go', 'Security Research', 'CTF'],
  authors: [{ name: 'Rounak Neema', url: 'https://rounakneema.in' }],
  openGraph: {
    title: 'Engineering Notes | Rounak Neema',
    description: 'A personal archive of engineering logs, security research, and CTF writeups.',
    url: 'https://rounakneema.in/blog',
    siteName: 'Engineering Notes',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering Notes | Rounak Neema',
    description: 'Security Research & Engineering Logs',
    creator: '@rounakneema',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400..800&amp;family=JetBrains+Mono:wght@400;700&amp;family=Newsreader:opsz,wght@6..72,400..700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col selection:bg-blue-100 selection:text-blue-900 bg-white text-black">
        <a className="journal-skip" href="#blog-main">Skip to content</a>
        <header className="journal-header">
          <nav className="journal-shell" aria-label="Site">
            <a href="/blog" className="journal-wordmark"><span className="rn-mark" aria-hidden="true">RN</span> Engineering Notes</a>
            <div>
              <a href="/blog/feed.xml">RSS</a>
              <a href="/portfolio">Portfolio</a>
            </div>
          </nav>
        </header>
        <div className="flex-1">{children}</div>
        <UnifiedFooter />
        <Analytics />
        <AnalyticsTracker />
      
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-9VE98GTMDY" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9VE98GTMDY');
            }
          `}
        </Script>
      </body>
    </html>
  );
}


