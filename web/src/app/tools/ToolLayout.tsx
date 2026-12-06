import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/portfolio/layout/Navbar';
import { Footer } from '@/components/portfolio/layout/Footer';
import type { ReactNode } from 'react';

export const toolsMetadata = (name: string, description: string, path: string): Metadata => ({
    title: `${name} // Rounak Neema`,
    description,
    alternates: { canonical: `https://rounakneema.in${path}` },
    openGraph: {
        title: `${name} // Rounak Neema`, description, url: `https://rounakneema.in${path}`,
        siteName: 'Rounak Neema', type: 'website',
        images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Rounak Neema' }],
    },
    twitter: { card: 'summary_large_image', title: `${name} // Rounak Neema`, description, images: ['/og-image.png'] },
});

export const linkClass = 'font-semibold text-orange-800 underline underline-offset-4 hover:text-black';

export function ToolLayout({ name, description, index = false, children }: {
    name: string; description: string; index?: boolean; children: ReactNode;
}) {
    return (
        <div className="min-h-screen bg-white font-sans text-black">
            <Navbar />
            <main className="mx-auto max-w-5xl px-5 pb-20 pt-28 md:px-10">
                <header className="mb-8 border-b border-gray-200 pb-8">
                    <Link href={index ? '/' : '/tools'} className={`${linkClass} font-mono text-xs uppercase tracking-wider`}>
                        {index ? '← Portfolio' : '← Engineering tools'}
                    </Link>
                    <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">{name}</h1>
                    <p className="mt-4 max-w-3xl text-lg text-gray-700">{description}</p>
                    <p className="mt-3 text-sm text-gray-600">Calculations run in this browser. The tools do not upload or save your input.</p>
                </header>
                {children}
            </main>
            <Footer />
        </div>
    );
}
