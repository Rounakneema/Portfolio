const groups = [
    {
        title: 'Explore',
        links: [['Portfolio', '/portfolio'], ['Projects', '/projects'], ['Writing', '/blog'], ['Engineering tools', '/tools'], ['Open source', '/open-source'], ['RSS feed', '/blog/feed.xml']],
    },
    {
        title: 'Services',
        links: [['All services', '/freelance'], ['Software development', '/freelance/software-development'], ['DevSecOps', '/freelance/devsecops'], ['Cybersecurity', '/freelance/cybersecurity'], ['AI development', '/freelance/ai-development']],
    },
    {
        title: 'Hiring',
        links: [['Hiring profile', '/hire'], ['DevOps / SRE résumé', '/resume-sre.pdf'], ['Cybersecurity résumé', '/resume-cybersec.pdf'], ['GitHub', 'https://github.com/rounakneema'], ['LinkedIn', 'https://www.linkedin.com/in/Rnks23']],
    },
] as const;

export function SiteFooter() {
    return (
        <footer className="rn-site-footer">
            <div className="rn-site-footer-inner">
                <div className="rn-footer-intro">
                    <a className="rn-site-brand" href="/" aria-label="Rounak Neema home">
                        <span className="rn-site-mark" aria-hidden="true">RN</span> Rounak Neema
                    </a>
                    <p>DevOps, cloud infrastructure, and Go systems.</p>
                    <a className="rn-footer-contact" href="/contact">Get in touch <span aria-hidden="true">↗</span></a>
                </div>
                {groups.map(group => (
                    <nav key={group.title} aria-label={`Footer ${group.title.toLowerCase()}`}>
                        <p>{group.title}</p>
                        <ul>{group.links.map(([label, href]) => (
                            <li key={href}><a href={href}>{label}</a></li>
                        ))}</ul>
                    </nav>
                ))}
                <div className="rn-footer-bottom">
                    <small>© {new Date().getFullYear()} Rounak Neema</small>
                    <a href="#site-content">Back to top ↑</a>
                </div>
            </div>
        </footer>
    );
}
