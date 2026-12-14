export const reviewProjects = [
    {
        name: 'PipelineForge',
        track: 'DevOps & cloud',
        summary: 'A local Kubernetes reference project with a Go service, container build, image scan, Helm deployment configuration, and a separate rollback workflow.',
        review: 'Inspect the workflow definitions and screenshots from a local kind cluster. The screenshots document one local setup.',
        href: '/projects/pipelineforge',
        artifact: ['Build and scan workflow', 'https://github.com/Rounakneema/PipelineForge/blob/fd9c103ef200ae7bfebfa292871a17a1f71118cd/.github/workflows/ci.yml'],
    },
    {
        name: 'SPQR router observability',
        track: 'SRE & open source',
        summary: 'Added four request-throughput metrics to the PostgreSQL router console and revised the patch through maintainer review.',
        review: 'Read the merged Go diff and the review discussion to see the scope of the contribution.',
        href: '/open-source#spqr',
        artifact: ['Merged pull request #1992', 'https://github.com/pg-sharding/spqr/pull/1992'],
    },
    {
        name: 'Revealr',
        track: 'Go & systems',
        summary: 'A defensive network inventory project that stores observations in SQLite so authorized operators can compare service changes against a baseline.',
        review: 'Review the separation between collection, storage, and optional enrichment. A change is flagged for review and needs context to interpret.',
        href: '/projects/revealr',
        artifact: ['Network inventory case study', '/projects/revealr'],
    },
    {
        name: 'MetroMind',
        track: 'Backend & applied AI',
        summary: 'A hackathon project for retrieving transit documents with OCR and vector search. Its architecture includes a gateway, access controls, and audit logging.',
        review: 'Read the architecture to follow how documents move through the system and where access is checked.',
        href: '/projects/metromind',
        artifact: ['MetroMind architecture', 'https://metromind.rounakneema.in/architecture'],
    },
] as const;

export const reviewSkills = [
    {
        title: 'Software delivery & cloud',
        tools: 'GitHub Actions · Docker · Trivy · Helm · Kubernetes',
        practices: [
            'Separate image builds, dependency scanning, deployment configuration, and rollout checks.',
            'Keep build and rollout decisions visible in version control so a release can be reviewed and traced.',
        ],
        proof: ['PipelineForge', '/projects/pipelineforge'],
    },
    {
        title: 'Go & backend systems',
        tools: 'Go · Python · Java · Bash · SQL · Linux',
        practices: [
            'Separate the code that collects observations from the code that stores and compares them.',
            'Use persistent inventory history to give operators a baseline for understanding changes.',
        ],
        proof: ['Revealr', '/projects/revealr'],
    },
    {
        title: 'Observability & open source',
        tools: 'Go · PostgreSQL · Git · request metrics',
        practices: [
            'Expose request throughput in a format operators can inspect.',
            'Keep contribution scope clear and revise patches in response to upstream review.',
        ],
        proof: ['SPQR contribution', '/open-source#spqr'],
    },
    {
        title: 'Defensive security',
        tools: 'Trivy · Kubernetes RBAC · offline log analysis',
        practices: [
            'Review where deployment workflows check image risk and how access can be scoped to a workload.',
            'Work with offline logs and separate observations from the conclusions an analyst draws.',
        ],
        proof: ['Offline Security Auditor', '/projects/osa'],
    },
    {
        title: 'Applied AI & document systems',
        tools: 'Docker · OCR · vector search · repository indexing',
        practices: [
            'Combine OCR and semantic retrieval for document search while retaining access controls.',
            'Use syntax and symbol relationships to make repository walkthroughs easier to follow.',
        ],
        proof: ['MetroMind case study', '/projects/metromind'],
    },
] as const;
