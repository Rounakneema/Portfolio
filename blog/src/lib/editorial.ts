export const topics = ['Systems', 'Cloud', 'Security', 'AI', 'Research'] as const;

const articles: Record<string, { topics: (typeof topics)[number][]; art: string; project?: [string, string] }> = {
  'ast-code-indexing-vs-naive-rag': { topics: ['AI', 'Research'], art: 'graph', project: ['DevContext.AI', 'devcontext'] },
  'distroless-docker-go-apps': { topics: ['Cloud', 'Systems'], art: 'layers', project: ['PipelineForge', 'pipelineforge'] },
  'dizzy-figma-make-stitch-v0': { topics: ['AI', 'Research'], art: 'interface', project: ['Dizzy', 'dizzy'] },
  'go-packet-scanner-vs-nmap-benchmarks': { topics: ['Systems', 'Research'], art: 'bars', project: ['Revealr', 'revealr'] },
  'go-raw-packet-scanner': { topics: ['Systems', 'Security'], art: 'packets', project: ['Revealr', 'revealr'] },
  'kubernetes-rbac-audit-lessons': { topics: ['Cloud', 'Security'], art: 'roles', project: ['PipelineForge', 'pipelineforge'] },
  'zero-trust-aws-lambda-api-gateway': { topics: ['Cloud', 'Security'], art: 'trust' },
};

export function editorial(slug: string) {
  return articles[slug] ?? { topics: [], art: 'layers' };
}
