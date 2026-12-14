type HeaderSection = 'portfolio' | 'writing';

const destinations = [
    { label: 'Portfolio', href: '/portfolio', section: 'portfolio' },
    { label: 'Projects', href: '/projects' },
    { label: 'Writing', href: '/blog', section: 'writing' },
    { label: 'Tools', href: '/tools' },
    { label: 'Services', href: '/freelance' },
    { label: 'Contact', href: '/contact' },
] as const;

function HeaderLinks({ current }: { current?: HeaderSection }) {
    return (
        <>
            {destinations.map(link => (
                <a key={link.href} href={link.href} aria-current={
                    'section' in link && link.section === current ? 'location' : undefined
                }>{link.label}</a>
            ))}
            <a className="rn-header-hire" href="/hire">Hiring</a>
        </>
    );
}

export function SiteHeader({ current }: { current?: HeaderSection }) {
    return (
        <header className="rn-site-header">
            <a className="rn-site-skip" href="#site-content">Skip to content</a>
            <div className="rn-site-header-inner">
                <a className="rn-site-brand" href="/" aria-label="Rounak Neema home">
                    <span className="rn-site-mark" aria-hidden="true">RN</span>
                    Rounak Neema
                </a>
                <nav className="rn-site-desktop" aria-label="Main navigation">
                    <HeaderLinks current={current} />
                </nav>
                <details className="rn-site-menu">
                    <summary>Menu</summary>
                    <nav aria-label="Main navigation">
                        <HeaderLinks current={current} />
                    </nav>
                </details>
            </div>
        </header>
    );
}
