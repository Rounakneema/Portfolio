export function TableOfContents({ headings }: { headings: { title: string; id: string }[] }) {
  if (!headings.length) return null;

  return (
    <details className="journal-contents">
      <summary>On this page</summary>
      <nav aria-label="Article sections">
        <ul>
          {headings.map(({ id, title }) => <li key={id}><a href={`#${encodeURIComponent(id)}`}>{title}</a></li>)}
        </ul>
      </nav>
    </details>
  );
}
