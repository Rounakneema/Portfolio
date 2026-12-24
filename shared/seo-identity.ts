export const siteOrigin = 'https://rounakneema.in';
export const authorName = 'Rounak Neema';
export const authorProfile = siteOrigin + '/portfolio';
export const personId = siteOrigin + '/#person';
export const authorDescription = 'Final-year B.Tech Computer Science student at NMIMS, graduating in June 2027. Projects in DevOps, cloud, secure software delivery and Go. Open to six-month internships in India.';

export const person = {
  '@type': 'Person',
  '@id': personId,
  name: authorName,
  url: authorProfile,
  image: authorProfile + '/me.jpg',
  description: authorDescription,
  sameAs: ['https://github.com/rounakneema', 'https://www.linkedin.com/in/Rnks23'],
  affiliation: { '@type': 'EducationalOrganization', name: 'SVKM’s NMIMS' },
  knowsAbout: ['DevOps', 'Cloud Infrastructure', 'Site Reliability', 'Kubernetes', 'CI/CD', 'Go', 'Cybersecurity', 'Applied AI'],
} as const;

type ProjectIdentity = { name: string; description: string; applicationCategory: string; listing?: string; collaborative?: true };

// These references identify the project itself, not its creator, related tools or queued listings.
export const projectIdentities: Record<string, ProjectIdentity> = {
  revealr: { name: "Revealr", description: "Network inventory and change tracking for authorized environments.", applicationCategory: 'SecurityApplication' },
  osa: { name: "OSA", description: "A prototype for local log review and anomaly triage when logs cannot leave the environment.", applicationCategory: 'SecurityApplication' },
  metromind: { name: "MetroMind", description: "A team-built document intelligence project for multilingual discovery in metro operations.", applicationCategory: 'BusinessApplication', collaborative: true },
  pipelineforge: { name: "PipelineForge", description: "An engineering reference for testing, scanning and deploying a Go service to local Kubernetes.", applicationCategory: 'DeveloperApplication', listing: 'https://devpost.com/software/pipelineforge' },
  sortmail: { name: "SortMail", description: "An email triage project for identifying follow-ups and messages that need attention.", applicationCategory: 'BusinessApplication' },
  devcontext: { name: "DevContext", description: "A repository analysis and interview preparation project that links explanations back to code.", applicationCategory: 'DeveloperApplication', listing: 'https://devpost.com/software/devcontext-ai', collaborative: true },
  axiomos: { name: "AXIOM OS", description: "A local-first desktop assistant concept for recovering work context.", applicationCategory: 'BusinessApplication' },
  dizzy: { name: "Dizzy", description: "Dizzy is a standalone AI design editor in development for UI/UX, graphics, presentations and brands, with element-level AI generation and editing.", applicationCategory: 'MultimediaApplication', listing: 'https://devpost.com/software/dizzy-sgq386' },
};

export const projectUrl = (slug: string) => 'https://' + slug + '.rounakneema.in/';
export const projectEntityId = (slug: string) => projectUrl(slug) + '#software';
export const projectWebsiteId = (slug: string) => projectUrl(slug) + '#website';
export const projectCaseStudy = (slug: string) => siteOrigin + '/projects/' + slug;

export function projectEntity(slug: string) {
  if (!Object.hasOwn(projectIdentities, slug)) return undefined;
  const { name, description, applicationCategory, listing, collaborative } = projectIdentities[slug];
  const credit = collaborative ? { contributor: { '@id': personId } } : { creator: { '@id': personId } };
  return {
    '@type': 'SoftwareApplication',
    '@id': projectEntityId(slug),
    name, description, applicationCategory,
    url: projectUrl(slug),
    subjectOf: { '@type': 'WebPage', url: projectCaseStudy(slug) },
    ...credit,
    ...(listing ? { sameAs: [listing] } : {}),
    ...(slug === 'dizzy' ? { applicationSubCategory: 'All-in-one AI design editor for element-level creation and editing', potentialAction: { '@type': 'RegisterAction', name: 'Join the free early-access waitlist', target: projectUrl(slug) + '#waitlist' } } : {}),
  };
}

export const projectEntities = Object.keys(projectIdentities).map(slug => projectEntity(slug)!);
export const projectsItemList = {
  '@type': 'ItemList',
  '@id': siteOrigin + '/#projects',
  name: 'Rounak Neema Projects',
  itemListElement: projectEntities.map((project, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: { '@id': project['@id'], name: project.name, url: project.url },
  })),
};
