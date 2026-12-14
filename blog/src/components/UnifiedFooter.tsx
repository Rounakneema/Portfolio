export function UnifiedFooter() {
  return (
    <footer className="journal-footer">
      <div className="journal-shell">
        <p>© {new Date().getFullYear()} Rounak Neema</p>
        <nav aria-label="More from Rounak">
          <a href="/projects">Projects</a>
          <a href="/blog/feed.xml">RSS</a>
          <a href="https://github.com/rounakneema">GitHub</a>
          <a href="https://www.linkedin.com/in/Rnks23">LinkedIn</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
