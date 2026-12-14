// Canonical public origins for the shared project deployment.
const projectSlugs = [
  'axiomos', 'devcontext', 'dizzy', 'metromind', 'osa',
  'pipelineforge', 'revealr', 'sortmail',
] as const;

type ProjectSlug = typeof projectSlugs[number];

export function canonicalProjectHost(host: string): { slug: ProjectSlug; origin: string } | null {
  const normalized = host.toLowerCase().replace(/:\d+$/, '').replace(/^www\./, '');
  const suffix = '.rounakneema.in';
  if (!normalized.endsWith(suffix)) return null;
  const candidate = normalized.slice(0, -suffix.length);
  const slug = candidate === 'axiom-os' ? 'axiomos' : candidate;
  const match = projectSlugs.find(project => project === slug);
  return match ? { slug: match, origin: `https://${match}${suffix}` } : null;
}
