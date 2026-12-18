import { ArrowUpRight, Crosshair, Focus, Mail, PenTool, ShieldCheck, Terminal } from 'lucide-react';
import { guideCardHref, productGuides, type ProductGuide } from '../../../shared/product-guides';
import styles from './ProductGuideShelf.module.css';

const brand = {
  dizzy: { icon: PenTool, mark: 'DZ' },
  devcontext: { icon: Terminal, mark: 'DC' },
  sortmail: { icon: Mail, mark: 'SM' },
  axiomos: { icon: Focus, mark: 'AX' },
  osa: { icon: ShieldCheck, mark: 'OS' },
  revealr: { icon: Crosshair, mark: 'RV' },
} satisfies Record<ProductGuide['project'], { icon: typeof PenTool; mark: string }>;

const groups: { id: string; title: string; description: string; projects: readonly ProductGuide['project'][] }[] = [
  { id: 'design-build', title: 'Design & development', description: 'From a design revision to explaining how a project works.', projects: ['dizzy', 'devcontext'] },
  { id: 'focus-inbox', title: 'Focus & inbox', description: 'Find the next thing that actually needs your attention.', projects: ['sortmail', 'axiomos'] },
  { id: 'security-ops', title: 'Security & operations', description: 'Review local logs and keep track of changes to your network inventory.', projects: ['osa', 'revealr'] },
];

export function ProductGuideShelf({ projectPreview }: { projectPreview?: string }) {
  return (
    <section id="product-guides" className={styles.shelf} aria-labelledby="product-guides-title">
      <header className={styles.intro}>
        <p className="journal-label">On the project sites</p>
        <h2 id="product-guides-title" className="archive-title">Product guides and comparisons</h2>
        <p className={styles.description}>See what each project is for, how it fits into your work, and when another tool might be a better choice. Each guide opens on its project site.</p>
      </header>
      {groups.map(group => {
        const guides = productGuides.filter(guide => group.projects.includes(guide.project));
        if (!guides.length) return null;
        return (
          <section key={group.id} className={styles.group} aria-labelledby={group.id}>
            <header className={styles.groupHeader}>
              <h3 id={group.id}>{group.title}</h3>
              <p>{group.description}</p>
            </header>
            <ul className={styles.grid}>
              {guides.map(guide => {
                const { icon: Icon, mark } = brand[guide.project];
                return (
                  <li key={guide.project + '/' + guide.slug}>
                    <a className={styles.card} data-guide-brand={guide.project} href={guideCardHref(guide, projectPreview)}>
                      <div className={styles.art}>
                        <span className={styles.icon} aria-hidden="true"><Icon size={27} strokeWidth={1.65} /></span>
                        <span className={styles.projectName}>{guide.name}</span>
                        <span className={styles.monogram} aria-hidden="true">{mark}</span>
                      </div>
                      <div className={styles.cardBody}>
                        <span className={styles.type}>{guide.kind}</span>
                        <h4>{guide.title}</h4>
                        <p>{guide.excerpt}</p>
                        <span className={styles.go}>Read on {guide.name} <ArrowUpRight size={17} aria-hidden="true" /></span>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </section>
  );
}
