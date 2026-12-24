export type Tag = {
    text: string;
    type: 'blue' | 'green' | 'purple' | 'red' | 'yellow' | 'default';
};

export type TerminalLine = {
    text: string;
    color: string;
};

export type ProjectLink = {
    label: string;
    icon: string; // icon name key: 'Github' | 'FileCode' | 'LayoutDashboard'
    primary: boolean;
    url: string;
};

export type Project = {
    slug: string;
    title: string;
    subtitle: string;
    status: 'active' | 'wip' | 'archived' | 'concept';
    category: string;
    tags: Tag[];
    challenge: string;
    solution: string;
    fullDescription: string;
    bullets: { label: string; text: string }[];
    links: ProjectLink[];
    subdomain: string;
    terminal?: {
        command: string;
        output: TerminalLine[];
    };
    metrics?: { label: string; value: string }[];
    tech: string[];
};

export const projects: Project[] = [
    {
        slug: 'revealr',
        title: 'Revealr',
        subtitle: 'Network Inventory and Service Drift',
        status: 'active',
        category: 'Cybersecurity',
        subdomain: 'revealr.rounakneema.in',
        tags: [
            { text: 'GO', type: 'blue' },
            { text: 'PYTHON', type: 'default' },
            { text: 'SQLITE', type: 'default' },
        ],
        tech: ['Go', 'Python', 'SQLite'],
        challenge:
            'Defenders need to know when the services exposed on an authorized network differ from its expected inventory.',
        solution:
            'Keep a record of earlier discovery runs and show what changed, so operators can review differences against a known baseline.',
        fullDescription:
            'Revealr is a Go network inventory and drift analysis project for systems you own or have permission to assess. Its design separates discovery, SQLite-backed scan history, and optional Python enrichment. The inventory helps prioritize what to review; an observed service or version is not proof of a vulnerability.',
        bullets: [
            { label: 'Baseline', text: 'Keep previous inventories in SQLite and compare them with new observations.' },
            { label: 'Separation', text: 'Keep collection and optional enrichment separate from persistence.' },
            { label: 'Defensive review', text: 'Investigate unexpected service changes alongside asset records and approved change windows.' },
        ],
        links: [],
        metrics: [
            { label: 'Language', value: 'Go' },
            { label: 'State', value: 'SQLite' },
            { label: 'Extensions', value: 'Python' },
        ],
    },
    {
        slug: 'metromind',
        title: 'MetroMind',
        subtitle: 'Enterprise AI Document Intelligence',
        status: 'archived',
        category: 'Microservices / AI',
        subdomain: 'metromind.rounakneema.in',
        tags: [
            { text: 'MICROSERVICES', type: 'purple' },
            { text: 'DOCKER', type: 'default' },
            { text: 'AI/OCR', type: 'default' },
        ],
        tech: ['Go', 'Python', 'Docker', 'RabbitMQ', 'Vector DB', 'OCR', 'RBAC'],
        challenge:
            'Managing and semantically searching large volumes of transit documents across departments is inefficient without intelligent tooling and strict role-based access.',
        solution:
            'AI-powered document intelligence platform with 12+ containerized microservices, OCR pipelines, vector search, and audit logging.',
        fullDescription:
            'MetroMind is a microservices-based document intelligence platform built for the Smart India Hackathon (Kochi Metro problem statement). It orchestrates 12+ Dockerized services to provide OCR, vector search, and RBAC-controlled document management. The system includes an API Gateway, strict Multi-Tenancy isolation, and audit logging for privileged operations, ensuring enterprise-level security for transit document retrieval.',
        bullets: [
            { label: 'Scale', text: '12+ containerized microservices fully managed via Docker Compose.' },
            { label: 'Security', text: 'API Gateway, Role-Based Access Control (RBAC), and audit logging for privileged operations.' },
            { label: 'Stack', text: 'Go & Python backends, Docker, Vector DB, RabbitMQ for async messaging.' },
            { label: 'Achievement', text: 'Built and deployed a full-stack multi-tenant solution for the Smart India Hackathon.' },
        ],
        links: [
            { label: 'VIEW SOURCE', icon: 'Github', primary: true, url: 'https://github.com/rounakneema/MetroMind' },
            { label: 'ARCHITECTURE', icon: 'LayoutDashboard', primary: false, url: '#' },
        ],
        metrics: [
            { label: 'Services', value: '12+' },
            { label: 'Search', value: 'Vector' },
            { label: 'Queue', value: 'RabbitMQ' },
            { label: 'Auth', value: 'RBAC' },
        ],
    },
    {
        slug: 'osa',
        title: 'OSA',
        subtitle: 'Offline Security Log Analysis',
        status: 'wip',
        category: 'Security Analytics',
        subdomain: 'osa.rounakneema.in',
        tags: [
            { text: 'GO', type: 'blue' },
            { text: 'OFFLINE ANALYSIS', type: 'green' },
        ],
        tech: ['Go', 'Z-Score', 'Markov Chains', 'Log Ingestion'],
        challenge:
            'Teams working on isolated systems still need to review logs, even when those records cannot be sent to a hosted analytics service.',
        solution:
            'A work-in-progress Go design for local log analysis, with statistical signals to help an analyst prioritize review.',
        fullDescription:
            'OSA is a work-in-progress offline security analysis project. The architecture packages log ingestion and statistical scoring in a Go application so analysis can run where the logs reside. It explores z-scores for unusual event counts and transition models for event sequences. A statistical anomaly is a lead for an analyst, not proof of an incident.',
        bullets: [
            { label: 'Offline design', text: 'Process log data locally rather than requiring a cloud service in the analysis path.' },
            { label: 'Detection approach', text: 'Explore frequency outliers and sequence changes as separate review signals.' },
            { label: 'Evaluation', text: 'Measure false positives separately for each log source against a labeled dataset before relying on alerts.' },
        ],
        links: [],
        metrics: [
            { label: 'Runtime design', value: 'Local' },
            { label: 'Language', value: 'Go' },
            { label: 'Status', value: 'In progress' },
        ],
    },
    {
        slug: 'sortmail',
        title: 'SortMail',
        subtitle: 'AI Operating Layer for Professional Email',
        status: 'wip',
        category: 'AI SaaS',
        subdomain: 'sortmail.rounakneema.in',
        tags: [
            { text: 'PYTHON', type: 'blue' },
            { text: 'AI', type: 'purple' },
            { text: 'SAAS', type: 'yellow' },
        ],
        tech: ['Python', 'SQLAlchemy', 'OAuth', 'Docker', 'Stripe', 'Claude/LLMs'],
        challenge:
            'Professionals receiving 40+ emails daily struggle with prioritization, actionable task extraction, and secure attachment analysis without giving up data privacy.',
        solution:
            'An AI operating layer that ingests email via OAuth, performs BLUF summarization, extracts tasks & deadlines, and handles secure attachment analysis.',
        fullDescription:
            'SortMail is an AI operating layer over professional email (Gmail/Outlook). It features an Executive Briefing Engine for BLUF-style summaries, an Attachment Intelligence engine with strict security controls (virus scanning, size limits), a Smart Reply generator, and a Deadline Extractor that syncs with calendars. Built with enterprise SaaS security in mind, utilizing JWT auth, Stripe billing, GDPR compliance mechanisms, and extensive rate limiting.',
        bullets: [
            { label: 'AI Engines', text: 'Executive Briefing, Task & Priority, Smart Reply, and Deadline Extraction engines.' },
            { label: 'Security', text: 'Strict OAuth handling, MIME/size validation, virus scanning, and SQL injection protection.' },
            { label: 'SaaS Architecture', text: 'Built with Stripe webhooks, GDPR deletion processes, and comprehensive API rate limiting.' },
            { label: 'Observability', text: 'Production monitoring using Sentry, Better Stack, and AWS CloudWatch.' },
        ],
        links: [],
        metrics: [
            { label: 'Engines', value: '4 AI Models' },
            { label: 'Integration', value: 'Gmail/Outlook' },
            { label: 'Security', value: 'GDPR/PCI' },
            { label: 'Status', value: 'SaaS WIP' },
        ],
    },
    {
        slug: 'pipelineforge',
        title: 'PipelineForge',
        subtitle: 'GitOps CI/CD for Kubernetes',
        status: 'wip',
        category: 'DevSecOps',
        subdomain: 'pipelineforge.rounakneema.in',
        tags: [
            { text: 'DEVOPS', type: 'yellow' },
            { text: 'KUBERNETES', type: 'blue' },
            { text: 'SECURITY', type: 'red' },
        ],
        tech: ['GitHub Actions', 'Docker', 'Kubernetes', 'Helm', 'Trivy', 'k6'],
        challenge:
            'When container builds and cluster changes are manual, it is harder to tell which revision is deployed, how it was checked, and what to roll back.',
        solution:
            'A GitOps reference project that separates image builds and vulnerability checks from Kubernetes rollout configuration.',
        fullDescription:
            'PipelineForge documents a GitOps delivery workflow for Kubernetes. The design combines multi-stage Docker builds, a Trivy scan gate, and versioned deployment configuration. Readiness probes, resource settings, and network policies are part of the rollout design. Scan gates and readiness checks are controls to validate, not guarantees of security or uninterrupted releases.',
        bullets: [
            { label: 'Packaging', text: 'Use multi-stage builds to keep build tools out of the runtime image; choose the runtime base for each workload.' },
            { label: 'Build gate', text: 'Scan container artifacts with Trivy and make the policy for failing builds and handling exceptions explicit.' },
            { label: 'Rollout design', text: 'Keep deployment configuration versioned and use readiness checks to control traffic during a rollout.' },
            { label: 'Evaluation', text: 'Use k6 to measure failed requests and latency before, during, and after a rollout under a documented test load.' },
        ],
        links: [
            { label: 'RUNTIME-IMAGE GUIDE', icon: 'FileCode', primary: true, url: '/blog/posts/distroless-docker-go-apps' },
        ],
        metrics: [
            { label: 'Image gate', value: 'Trivy' },
            { label: 'Orchestration', value: 'Kubernetes' },
            { label: 'Status', value: 'In progress' },
        ],
    },
    {
        slug: 'devcontext',
        title: 'Klarity.ai / DevContext.AI',
        subtitle: 'AI-Assisted Repository Review',
        status: 'active',
        category: 'AI Tooling',
        subdomain: 'devcontext.rounakneema.in',
        tags: [
            { text: 'TYPESCRIPT', type: 'blue' },
            { text: 'AWS', type: 'yellow' },
            { text: 'LLMs', type: 'purple' },
        ],
        tech: ['React', 'TypeScript', 'AWS SAM', 'Amazon Bedrock', 'DynamoDB'],
        challenge:
            'A reviewer opening an unfamiliar repository needs a quick map of the important files and a way to verify what the code actually does.',
        solution:
            'A repository analysis project that organizes review notes around file references and uses those notes to generate interview practice questions.',
        fullDescription:
            'DevContext.AI explores repository ingestion, evidence-linked review, and interview practice using a React frontend and an AWS serverless architecture. File paths and line references let reviewers check model outputs against the source. Citations are reviewable pointers, not proof that a claim is correct or that a particular person wrote the code. These outputs should not be used to score candidates or make hiring decisions.',
        bullets: [
            { label: 'Pipeline', text: 'Separate repository ingestion, report synthesis, and interview practice.' },
            { label: 'Evidence', text: 'Link observations to specific files and lines so a reviewer can verify whether the source supports the summary.' },
            { label: 'Limitations', text: 'Generated code, framework scaffolding, and shared contributions can be difficult to distinguish.' },
            { label: 'Architecture', text: 'Document a React frontend, AWS SAM serverless components, Bedrock, and DynamoDB.' },
        ],
        links: [],
        metrics: [
            { label: 'Frontend', value: 'React' },
            { label: 'Model access', value: 'Bedrock' },
            { label: 'Backend design', value: 'AWS Serverless' },
        ],
    },
    {
        slug: 'axiomos',
        title: 'AXIOM OS',
        subtitle: 'Zero-Cloud Local Personal Operating System',
        status: 'concept',
        category: 'Local AI / OS',
        subdomain: 'axiomos.rounakneema.in',
        tags: [
            { text: 'GO', type: 'blue' },
            { text: 'LOCAL AI', type: 'purple' },
            { text: 'SYSTEMS', type: 'green' },
        ],
        tech: ['Go', 'SQLite', 'Ollama', 'Qwen 2.5', 'Telemetry'],
        challenge:
            'Current productivity assistants rely on cloud LLMs (privacy concerns) and act generically rather than enforcing personal accountability based on actual system behavior.',
        solution:
            'A local-first, zero-cloud personal operating system that observes telemetry, understands structured goals, and intervenes contextually using local AI.',
        fullDescription:
            'AXIOM OS is an architectural design for a personal OS layer. It features a Go telemetry daemon (Specter) to collect local signals, a SQLite memory layer, and an AI brain powered by Ollama (Qwen 2.5). The core principle separates deterministic system state (measurement, policy) from AI interpretation, ensuring interventions are based on factual data, not LLM hallucinations. It includes a confrontational personality layer for strict goal alignment.',
        bullets: [
            { label: 'Local-First', text: 'Zero-cloud architecture ensuring all behavioral telemetry stays on the local machine.' },
            { label: 'Telemetry', text: 'Go-based Specter daemon collecting file, shell, and browser activity.' },
            { label: 'Determinism', text: 'Strict separation of deterministic measurement/policy from AI reasoning and conversation.' },
            { label: 'Intervention', text: 'Policy-controlled accountability system capable of contextual roasts and Focus Scoring.' },
        ],
        links: [],
        metrics: [
            { label: 'Cloud Deps', value: '0' },
            { label: 'Telemetry', value: 'Specter (Go)' },
            { label: 'Memory', value: 'SQLite' },
            { label: 'AI Layer', value: 'Ollama' },
        ],
    },
    {
        slug: 'dizzy',
        title: 'Dizzy | All-in-One AI Design Editor',
        subtitle: 'All-in-one AI design workspace in development. Design anything. Control everything.',
        status: 'wip',
        category: 'Design Engineering',
        subdomain: 'dizzy.rounakneema.in',
        tags: [
            { text: 'AI DESIGN', type: 'purple' },
            { text: 'VOICE + TEXT', type: 'red' },
            { text: 'REVIEWABLE EDITS', type: 'blue' },
        ],
        tech: ['TypeScript', 'Native design document', 'Voice and text intent', 'Semantic diff'],
        challenge: 'Generating a polished design is only the beginning; designers also need editable elements, consistent brand context and precise control through final delivery.',
        solution: 'Dizzy is being built as an all-in-one AI design workspace for UI/UX, graphics, presentations and brand assets. Start with a brief or an existing canvas, generate editable design elements, refine individual objects with voice, text or direct edits, review changes and prepare the final design for delivery. Element-level generation and precision editing are the central product goals; the editor is pre-launch.',
        fullDescription: 'Dizzy is a standalone AI design editor in development for UI/UX, graphics, presentations and brands, with element-level AI generation and editing. Figma is an optional interchange goal, not a required workspace.',
        bullets: [
            { label: 'Native canvas', text: 'Intended standalone editable document and conventional design controls.' },
            { label: 'Revision review', text: 'Compare candidate edits with the approved baseline before acceptance.' },
            { label: 'Protected context', text: 'Aim to preserve typography, components, token bindings and layout.' },
            { label: 'Interchange', text: 'Optional editable Figma export remains under qualification.' },
        ],
        links: [],
        metrics: [
            { label: 'Input', value: 'Voice or text' },
            { label: 'Workspace', value: 'Standalone canvas (planned)' },
            { label: 'Review', value: 'Before acceptance (planned)' },
            { label: 'Status', value: 'In development' },
        ],
    },
];

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}

