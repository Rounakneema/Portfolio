import { authorDescription, authorName, authorProfile, siteOrigin } from '../../../shared/seo-identity';
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from 'next/script';
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from 'next';
import { TitleHandler } from '@/components/TitleHandler';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';
import './globals.css';
import '../../../shared/site-header.css';
import '../../../shared/site-footer.css';
import '../../../shared/career-review.css';
import { SiteFooter } from '../../../shared/SiteFooter';
import { SiteHeader } from '../../../shared/SiteHeader';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: 'Rounak Neema | Engineering Portfolio',
  description: authorDescription,
  authors: [{ name: authorName, url: authorProfile }],
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400..800&amp;display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col selection:bg-blue-100 selection:text-blue-900 bg-white text-black">
        <TitleHandler />
        <SiteHeader />
        <div id="site-content" tabIndex={-1} className="flex-1 w-full text-black">
          {children}
        </div>

        <SiteFooter />
        <SpeedInsights />
        <Analytics />
        <AnalyticsTracker />
      
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-9VE98GTMDY" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            if (window.location.hostname === 'rounakneema.in') {
              window.dataLayer = window.dataLayer || [];
              window.gtag = function () { window.dataLayer.push(arguments); };
              window.gtag('js', new Date());
              window.gtag('config', 'G-9VE98GTMDY');
            }
          `}
        </Script>
      </body>
    </html>
  );
}


