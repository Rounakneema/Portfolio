// Card metadata and canonical URLs are shared. Article text belongs to project-sites only.
export const productGuides = [
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Use case",
    "slug": "edit-existing-design-with-ai",
    "title": "How to edit an existing design with AI without changing the rest",
    "seo": "Edit an Existing Design with AI | Dizzy",
    "excerpt": "A practical test for targeted UI editing: ask for one change, protect approved components and brand styles, and inspect the result."
  },
  {
    "project": "devcontext",
    "name": "DevContext",
    "kind": "Use case",
    "slug": "github-project-interview-prep",
    "title": "How to prepare for an interview using your own GitHub project",
    "seo": "GitHub Project Interview Prep | DevContext",
    "excerpt": "Turn your own repository into interview practice with code references, follow-up questions, and a clear story about your contribution."
  },
  {
    "project": "sortmail",
    "name": "SortMail",
    "kind": "Comparison",
    "slug": "email-triage-vs-gmail-filters",
    "title": "Gmail filters vs. AI email triage: which messages need your attention?",
    "seo": "Gmail Filters vs. AI Email Triage | SortMail",
    "excerpt": "Use Gmail filters for predictable messages. Use a reviewable triage workflow for threads where the deadline or next action is buried in the conversation."
  },
  {
    "project": "axiomos",
    "name": "AXIOM OS",
    "kind": "Use case",
    "slug": "local-first-focus-assistant",
    "title": "What should a local-first focus assistant know about your work?",
    "seo": "A Local-First Focus Assistant | AXIOM OS",
    "excerpt": "See how the AXIOM OS concept approaches getting back to work with useful context without assuming your whole desktop should be monitored."
  },
  {
    "project": "osa",
    "name": "OSA",
    "kind": "Use case",
    "slug": "offline-log-review",
    "title": "How to review logs when you can’t send them to the cloud",
    "seo": "Offline Log Review for Isolated Systems | OSA",
    "excerpt": "See where a local log review tool fits between manual spot checks and a full platform built for continuous monitoring."
  },
  {
    "project": "revealr",
    "name": "Revealr",
    "kind": "Use case",
    "slug": "network-inventory-change-tracking",
    "title": "Network inventory change tracking: what changed since the last review?",
    "seo": "Network Inventory Change Tracking | Revealr",
    "excerpt": "Use an authorized inventory snapshot to spot what changed, record what you know, and hand off the changes somebody needs to review."
  }
] as const;

export type ProductGuide = (typeof productGuides)[number];
export const guidesFor = (project: string) => productGuides.filter(guide => guide.project === project);
export const guidePath = (guide: ProductGuide) => '/blog/' + guide.slug;
export const guideUrl = (guide: ProductGuide) => 'https://' + guide.project + '.rounakneema.in' + guidePath(guide);

export function guideCardHref(guide: ProductGuide, branchUrl?: string) {
  if (branchUrl && /^portfolio-git-[a-z0-9-]+-rnks23s-projects\.vercel\.app$/.test(branchUrl)) {
    return 'https://' + branchUrl.replace(/^portfolio-/, 'project-sites-') + '/' + guide.project + guidePath(guide);
  }
  return guideUrl(guide);
}

const relatedGuideProject: Record<ProductGuide['project'], ProductGuide['project']> = {
  dizzy: 'devcontext', devcontext: 'dizzy',
  sortmail: 'axiomos', axiomos: 'sortmail',
  osa: 'revealr', revealr: 'osa',
};

export function relatedGuide(guide: ProductGuide) {
  return productGuides.find(candidate => candidate.project === relatedGuideProject[guide.project]);
}
