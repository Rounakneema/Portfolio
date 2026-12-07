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
