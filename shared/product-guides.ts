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
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Guide",
    "slug": "choose-ai-ui-design-editor",
    "title": "How to choose an AI UI design editor in 2026",
    "seo": "How to Choose an AI UI Design Editor | Dizzy",
    "excerpt": "Compare standalone design canvases, wireframe generators, and app builders by editable output, project context, and the cost of making a small change.",
    "published": "2026-12-22"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Workflow",
    "slug": "voice-and-text-ui-design",
    "title": "Voice and text UI design: how to speak a precise edit",
    "seo": "Voice and Text UI Design Workflows | Dizzy",
    "excerpt": "Use natural language to describe the target, requested change, and what should stay untouched in an editable interface.",
    "published": "2026-12-22"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Comparison",
    "slug": "ai-ui-design-tools-comparison",
    "title": "AI UI design tools compared: small revisions vs. full generation",
    "seo": "AI UI Design Tools Compared | Dizzy",
    "excerpt": "Compare AI design tools by workflow stage: explore and generate, revise an existing dashboard, prototype interactions, or hand off working code.",
    "published": "2026-12-22"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Use case",
    "slug": "rapid-ui-iteration-product-teams",
    "title": "Rapid UI iteration for designers, founders and product managers",
    "seo": "Rapid UI Iteration for Product Teams | Dizzy",
    "excerpt": "Turn design feedback into clear revisions for dashboards, wireframes, app screens and pitch-ready mockups without unnecessary redesign.",
    "published": "2026-12-22"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Guide",
    "slug": "design-system-aware-ai-ui-editing",
    "title": "How to keep design tokens and components consistent with AI",
    "seo": "Design System-Aware AI Editing | Dizzy",
    "excerpt": "Learn what to check when AI revises a UI that already uses brand guidelines, typography, spacing tokens and reusable components.",
    "published": "2026-12-22"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Technical guide",
    "slug": "semantic-ui-diff-review",
    "title": "Semantic UI diffs vs. screen regeneration: reviewing AI edits",
    "seo": "Semantic UI Diff Review | Dizzy",
    "excerpt": "Understand how a reviewable AI edit can be evaluated by changed properties, protected layout, editable layers and safe acceptance.",
    "published": "2026-12-22"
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
