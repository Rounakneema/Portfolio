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
    features?: string[];
    github?: string;
    tech: string[];
};

export const projects: Project[] = [
    {
        slug: 'revealr',
        title: 'Revealr',
        subtitle: 'Adaptive Network Scanner with Vulnerability Mapping',
        status: 'active',
        category: 'Cybersecurity',
        subdomain: 'revealr.rounakneema.in',
        tags: [
            { text: 'GO', type: 'blue' },
            { text: 'PYTHON', type: 'default' },
            { text: 'SQLITE', type: 'default' },
        ],
        tech: ['Go', 'Python', 'SQLite', 'Raw Sockets', 'Concurrency'],
        challenge:
            'Traditional scanners give port status and generic vulnerability results, but lack stateful tracking and extensibility to detect network drift or map vulnerabilities offline.',
        solution:
            'A hybrid adaptive network scanner achieving 50k ports/min with a stateful SQLite-backed engine and modular Python vulnerability mapping.',
        fullDescription:
            'Revealr is a high-performance network scanner built in Go. It uses raw sockets for custom packet generation and achieves throughput of 50k ports/minute. It features a stateful engine using SQLite to resume scans and perform historical diffing to detect new services. A Python plugin system allows custom service fingerprinting and offline vulnerability checks without recompiling the core. Scanning profiles (Paranoid, Stealthy, Polite) control timing behavior based on engagement requirements.',
        bullets: [
            { label: 'Throughput', text: 'Achieves 50,000 ports/minute scan throughput on local networks using raw sockets.' },
            { label: 'Architecture', text: 'Stateful engine with SQLite for resuming interrupted scans and historical service diffing (Network Drift).' },
            { label: 'Extensibility', text: 'Python plugin system for custom service fingerprinting and offline vulnerability mapping.' },
            { label: 'Outcome', text: 'Reduced recon time significantly and provided actionable difference reports between scans.' },
        ],
        links: [
            { label: 'VIEW SOURCE', icon: 'Github', primary: true, url: 'https://github.com/rounakneema/Revealr' },
            { label: 'READ WRITEUP', icon: 'FileCode', primary: false, url: '/posts/go-raw-packet-scanner' },
        ],
        metrics: [
            { label: 'Throughput', value: '50k pps' },
            { label: 'Language', value: 'Go' },
            { label: 'Persistence', value: 'SQLite' },
            { label: 'Plugins', value: 'Python' },
        ],
        terminal: {
            command: './revealr -target 10.10.11.0/24 --rate 50000',
            output: [
                { text: '[+] Target: 10.10.11.15 (Linux/Ubuntu)', color: 'text-green-400' },
                { text: '    â”œâ”€â”€ 22/tcp  OPEN  (ssh)', color: 'text-gray-300' },
                { text: '    â”œâ”€â”€ 80/tcp  OPEN  (http) â†’ nginx/1.18.0', color: 'text-gray-300' },
                { text: '    â””â”€â”€ 8080/tcp OPEN (http) â†’ Node.js Express', color: 'text-yellow-400' },
                { text: '[DIFF] New service detected since last scan: 8080/tcp', color: 'text-red-400' },
                { text: '[*] Scan complete in 0.8s (50k pps)', color: 'text-blue-400' },
            ],
        },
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
            'AI-powered document intelligence platform with 12+ containerized microservices, OCR pipelines, vector search, and 100% audit logging.',
        fullDescription:
            'MetroMind is a microservices-based document intelligence platform built for the Smart India Hackathon (Kochi Metro problem statement). It orchestrates 12+ Dockerized services to provide OCR, vector search, and RBAC-controlled document management. The system includes an API Gateway, strict Multi-Tenancy isolation, and 100% Audit Logging for privileged operations, ensuring enterprise-level security for transit document retrieval.',
        bullets: [
            { label: 'Scale', text: '12+ containerized microservices fully managed via Docker Compose.' },
            { label: 'Security', text: 'API Gateway, Role-Based Access Control (RBAC), and 100% Audit Logging for privileged operations.' },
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
        subtitle: 'Offline Security Auditor',
        status: 'wip',
        category: 'Security Analytics',
        subdomain: 'osa.rounakneema.in',
        tags: [
            { text: 'GO', type: 'blue' },
            { text: 'OFFLINE-SEC', type: 'green' },
            { text: 'ZERO-DEPS', type: 'default' },
        ],
        tech: ['Go', 'Z-Score', 'Markov Chains', 'Probability Matrices', 'Log Ingestion'],
        challenge:
            'Security analytics in air-gapped environments is extremely difficult without heavy runtime dependencies like ELK or Splunk.',
        solution:
            'Single-binary offline security auditor with built-in statistical detection engines (Z-Score and Markov Chains) and zero runtime dependencies.',
        fullDescription:
            'OSA (Offline Security Auditor) is an air-gapped security analytics engine compiled as a single Go binary. It performs log ingestion and statistical anomaly detection without any runtime dependencies, making it ideal for isolated secure zones. It supports real-time streaming and historical batch analysis. Detection engines include Z-Score analysis for statistical outliers and Markov Chain models for behavioral sequential deviations. It reduced false positives by 38% in tests compared to baseline methods.',
        bullets: [
            { label: 'Core Innovation', text: 'Zero-dependency single binary architecture that runs anywhere Go compiles (<200ms latency).' },
            { label: 'Detection Engines', text: 'Statistical anomaly detection using Z-Score, Probability Matrices, and Markov Chains.' },
            { label: 'Log Pipeline', text: 'Dual-mode log ingestion pipeline supporting historical backfill and real-time monitoring across 5 sources.' },
            { label: 'Target Use Case', text: 'High-security isolated air-gapped environments where cloud SIEMs are inaccessible.' },
        ],
        links: [],
        metrics: [
            { label: 'Binary Deps', value: '0' },
            { label: 'Latency', value: '<200ms' },
            { label: 'Detection', value: '3 Engines' },
            { label: 'Deploy', value: 'Air-Gapped' },
        ],
        terminal: {
            command: './osa --analyze --mode offline --log /var/log/auth.log',
            output: [
                { text: '[*] Loading log patterns...', color: 'text-blue-400' },
                { text: '[*] Initializing Markov chain transition matrix...', color: 'text-blue-400' },
                { text: '[!] ANOMALY Detected (Z-Score: 4.2): Auth Spike', color: 'text-red-500' },
                { text: '    â””â”€â”€ Source: 192.168.1.105 (User: admin)', color: 'text-gray-400' },
                { text: '[+] Markov Chain: Deviation from standard transition matrix', color: 'text-yellow-400' },
                { text: '[*] Report generated â†’ analysis_report.json', color: 'text-green-400' },
            ],
        },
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
        subtitle: 'DevSecOps GitOps Pipeline Automation',
        status: 'wip',
        category: 'DevSecOps',
        subdomain: 'pipelineforge.rounakneema.in',
        tags: [
            { text: 'DEVOPS', type: 'yellow' },
            { text: 'KUBERNETES', type: 'blue' },
            { text: 'SECURITY', type: 'red' },
        ],
        tech: ['GitHub Actions', 'Docker', 'Kubernetes', 'Helm', 'Trivy', 'k6', 'Go'],
        challenge:
            'Manual deployments lack automated vulnerability scanning, reproducible container packaging, and reliable rollback mechanisms.',
        solution:
            'An automated CI/CD pipeline using GitHub Actions, multi-stage Distroless Docker packaging, Trivy vulnerability gates, and Helm deployments to Kubernetes.',
        fullDescription:
            'PipelineForge demonstrates a complete DevSecOps delivery workflow. The pipeline automates container builds, scans artifacts for CVEs with Trivy before registry push, and deploys to Kubernetes with Helm. Multi-stage Distroless packaging strips OS binaries and package managers, cutting the final container image from 1.1GB to 8.4MB. The deployment includes Horizontal Pod Autoscalers, NetworkPolicies, and was validated under 500 virtual users with k6.',
        bullets: [
            { label: 'Container Optimization', text: 'Reduced container size from 1.1GB to 8.4MB using multi-stage Distroless builds.' },
            { label: 'Security Gates', text: 'Automated Trivy vulnerability gates that block deployment on High or Critical CVEs.' },
            { label: 'Kubernetes Hardening', text: 'Configured NetworkPolicies, resource limits, HPA, and health probes.' },
            { label: 'Load Validation', text: 'Validated zero-downtime rollouts under 500 virtual users using k6.' },
        ],
        links: [],
        metrics: [
            { label: 'Image Reduction', value: '99.3%' },
            { label: 'P95 Latency', value: '<5ms' },
            { label: 'Load Tested', value: '500 VUs' },
            { label: 'Deploy Target', value: 'Kubernetes' },
        ],
    },
    {
        slug: 'devcontext',
        title: 'devcontext.ai',
        subtitle: 'AI Project Understanding & Technical Interview Preparation Platform',
        status: 'active',
        category: 'AI Tooling',
        subdomain: 'devcontext.rounakneema.in',
        tags: [
            { text: 'TYPESCRIPT', type: 'blue' },
            { text: 'AWS', type: 'yellow' },
            { text: 'LLMs', type: 'purple' },
            { text: 'EDTECH', type: 'green' },
        ],
        tech: ['React', 'TypeScript', 'AWS SAM', 'Amazon Bedrock', 'Claude 3.5 Sonnet', 'DynamoDB', 'S3', 'Cognito', 'WebSockets'],
        challenge:
            'Students and developers build projects but struggle to explain them in technical interviews. Building a project and being able to defend its architecture, technology choices, and implementation details are different skills. Generic interview prep doesn\'t cover project-specific questions that interviewers actually ask.',
        solution:
            'An AI-powered platform where students upload their own repository and get a structured learning environment: project analysis, architecture explanation, evidence-based technical deep-dives, project-specific interview questions, and interactive interview simulation — all grounded in their actual codebase.',
        fullDescription:
            'devcontext.ai is a student-focused AI platform that transforms your own software project into a technical interview preparation environment. Connect your GitHub repository and the system analyzes the codebase, architecture, technologies, implementation decisions, and project structure. It then generates: (1) A complete technical project report with architecture, data flow, and component breakdowns; (2) Evidence-based explanations linking every claim to actual repository files and code locations; (3) Project-specific interview questions covering architecture, implementation, design decisions, security, performance, scalability, and failure scenarios; (4) An interactive interview simulation that progresses from basic project overview to deep technical discussion. The platform uses a grounded AI approach via Amazon Bedrock (Claude family) — every explanation references specific files and line numbers so you can verify and learn directly from your code. Built on a serverless AWS architecture (Lambda, API Gateway, DynamoDB, S3, Cognito, WebSockets) with real-time streaming updates during analysis.',
        bullets: [
            { label: 'Project Analysis', text: 'Full repository analysis (~30s) covering architecture, tech stack, data flow, authentication, infrastructure, and external services.' },
            { label: 'Evidence-Grounded', text: 'Every technical explanation links to actual repository files — learn your own codebase with AI guidance.' },
            { label: 'Interview Simulation', text: 'Progressive interview from "What does your project do?" to "How would you scale to 100k users?" with AI evaluation and follow-ups.' },
            { label: 'Student-Focused', text: 'Designed for college projects, hackathons, internships, portfolio projects, and placement preparation — not for recruiters.' },
        ],
        links: [
            { label: 'VIEW SOURCE', icon: 'Github', primary: true, url: 'https://github.com/rounakneema/devcontext' },
            { label: 'LIVE DEMO', icon: 'LayoutDashboard', primary: false, url: 'https://devcontext.rounakneema.in' },
        ],
        metrics: [
            { label: 'Analysis Time', value: '~30s' },
            { label: 'Repo Size', value: '50 MB' },
            { label: 'Context Window', value: '>50k tokens' },
            { label: 'Concurrent', value: '10+' },
            { label: 'Cost/Analysis', value: '~$1.42' },
        ],
        terminal: {
            command: 'devcontext analyze --repo github.com/user/project --mode interview-prep',
            output: [
                { text: '[*] Connecting to repository...', color: 'text-blue-400' },
                { text: '[*] Repository cloned (2.3 MB, 847 files)', color: 'text-green-400' },
                { text: '[*] Extracting project structure & dependencies', color: 'text-blue-400' },
                { text: '[*] Parallel AI analysis: Architecture, Data Flow, Auth, Infra', color: 'text-yellow-400' },
                { text: '[+] Project Report generated — 12 sections, 47 file references', color: 'text-green-400' },
                { text: '[+] Interview Questions: 34 project-specific questions generated', color: 'text-green-400' },
                { text: '[*] Starting Interview Simulation...', color: 'text-blue-400' },
                { text: '    Q1: What problem does your project solve?', color: 'text-white' },
                { text: '    > Your answer...', color: 'text-gray-400' },
                { text: '    [AI Evaluation] Good overview. Follow-up: Explain the auth flow.', color: 'text-yellow-400' },
            ],
        },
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
        title: 'Dizzy — Voice-to-Figma AI Interface Builder',
        subtitle: 'Voice-to-Native-Figma UI Creation Concept',
        status: 'concept',
        category: 'Design Engineering',
        subdomain: 'dizzy.rounakneema.in',
        tags: [
            { text: 'GENERATIVE UI', type: 'purple' },
            { text: 'VOICE', type: 'red' },
            { text: 'FIGMA', type: 'blue' },
        ],
        tech: ['Web Speech API', 'Figma Plugin API', 'Figma MCP', 'TypeScript', 'WebSockets'],
        challenge:
            'Most generative design tools output static images or throwaway mockups. Designers need voice tools that directly update Auto-Layout components and design tokens in Figma.',
        solution:
            'A client-side voice listener that maps spoken instructions to an in-memory document tree, pushing incremental property updates through the Figma Plugin API.',
        fullDescription:
            'Dizzy connects voice input directly to a Figma document. The system transcribes audio in real time, resolves spoken instructions against the active selection, and computes minimal property diffs. When you say "make the card wider" or "change the theme to dark slate", the engine patches only the affected frames and styles while leaving the rest of the canvas intact.',
        bullets: [
            { label: 'Native Figma Output', text: 'Updates editable Auto-Layout frames and design tokens through the Figma Plugin API.' },
            { label: 'Semantic Command Tree', text: 'Maintains document state in memory to allow incremental property edits without regenerating full screens.' },
            { label: 'Speech Pipeline', text: 'Web Speech API with Voice Activity Detection feeds partial transcripts to property-specific parsers.' },
            { label: 'Design System Alignment', text: 'Resolves color and spacing requests against defined design tokens rather than random hex values.' },
        ],
        links: [],
        metrics: [
            { label: 'Input', value: 'Streaming Voice' },
            { label: 'Output', value: 'Figma Native' },
            { label: 'Integration', value: 'Figma Plugin + MCP' },
            { label: 'State', value: 'AST Buffer' },
        ],
    },
];

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}

