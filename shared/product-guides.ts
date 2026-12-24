// Card metadata and canonical URLs are shared. Article text belongs to project-sites only.
export const productGuides = [
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Use case",
    "slug": "edit-existing-design-with-ai",
    "title": "How to edit an existing design with AI without changing the rest",
    "seo": "Edit an Existing Design with AI | Dizzy",
    "excerpt": "Learn how to preserve editable elements across screens, posters, slides and branding while changing one selected object."
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Guide",
    "slug": "choose-ai-ui-design-editor",
    "title": "How to choose an AI UI design editor in 2026",
    "seo": "How to Choose an AI UI Design Editor | Dizzy",
    "excerpt": "Evaluate AI design tools from blank-canvas generation to editable layers, iteration, design systems and final handoff.",
    "published": "2026-12-22"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Workflow",
    "slug": "voice-and-text-ui-design",
    "title": "Voice and text AI design: from creative brief to precise edit",
    "seo": "Voice and Text AI Design Workflows | Dizzy",
    "excerpt": "Use voice or text to create a design from scratch, then select and edit individual elements without disturbing the rest.",
    "published": "2026-12-22"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Comparison",
    "slug": "ai-ui-design-tools-comparison",
    "title": "AI design tools compared: generation, editing and handoff",
    "seo": "AI Design Tools Compared | Dizzy",
    "excerpt": "Compare design workflows from initial creation through element-level refinement, prototyping and final delivery.",
    "published": "2026-12-22"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Use case",
    "slug": "rapid-ui-iteration-product-teams",
    "title": "From idea to handoff: AI design for product teams",
    "seo": "Rapid UI Iteration for Product Teams | Dizzy",
    "excerpt": "Create new product concepts, refine existing screens, and prepare launch graphics or pitch slides with consistent editable elements.",
    "published": "2026-12-22"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Guide",
    "slug": "design-system-aware-ai-ui-editing",
    "title": "How to keep design tokens and brand elements consistent with AI",
    "seo": "Design System-Aware AI Editing | Dizzy",
    "excerpt": "Test whether generated interfaces, graphics and presentations preserve shared typography, colors, spacing and reusable components.",
    "published": "2026-12-22"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Technical guide",
    "slug": "semantic-ui-diff-review",
    "title": "Semantic design diffs: reviewing individual AI-generated edits",
    "seo": "Semantic Design Diff Review | Dizzy",
    "excerpt": "Understand how element-level changes can be evaluated by changed properties, protected content, editable layers and safe acceptance.",
    "published": "2026-12-22"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Guide",
    "slug": "ai-poster-and-graphic-design",
    "title": "AI poster and graphic design with editable elements",
    "seo": "AI Poster & Graphic Design | Dizzy",
    "excerpt": "From concept and typography to individual image and layout edits.",
    "published": "2026-12-24"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Guide",
    "slug": "ai-presentation-design",
    "title": "AI presentation design from outline to editable slides",
    "seo": "AI Presentation Design | Dizzy",
    "excerpt": "Create a cohesive deck and refine individual slide elements.",
    "published": "2026-12-24"
  },
  {
    "project": "dizzy",
    "name": "Dizzy",
    "kind": "Guide",
    "slug": "ai-brand-design-workflow",
    "title": "AI brand design: from identity to consistent assets",
    "seo": "AI Brand Design Workflow | Dizzy",
    "excerpt": "Use a shared identity across UI, posters, decks and marketing graphics.",
    "published": "2026-12-24"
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
