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
        title: "Revealr",
        subtitle: "Discover exposed services on authorized networks, compare scan history, and investigate potential vulnerabilities with Revealr, an extensible network security project.",
        status: 'active',
        category: 'Cybersecurity',
        subdomain: 'revealr.rounakneema.in',
        tags: [
            { text: 'GO', type: 'blue' },
            { text: 'PYTHON', type: 'default' },
            { text: 'SQLITE', type: 'default' },
        ],
        tech: ['Go', 'Python', 'SQLite', 'Raw Sockets', 'Concurrency'],
        challenge: "A one-time port list tells you what was visible on the day you ran a scan. It does not explain what changed since the last assessment or help you organize findings for investigation.",
        solution: "Revealr helps security engineers build an inventory of authorized network assets, understand exposed services and spot changes between scans rather than starting from scratch each time.",
        fullDescription: "Revealr helps security engineers build an inventory of authorized network assets, understand exposed services and spot changes between scans rather than starting from scratch each time.",
        bullets: [
            { label: 'Throughput', text: 'Stores inventory observations for later comparison on authorized networks.' },
            { label: 'Architecture', text: 'Stateful engine with SQLite for resuming interrupted scans and historical service diffing (Network Drift).' },
            { label: 'Extensibility', text: 'Python plugin system for custom service fingerprinting and offline vulnerability mapping.' },
            { label: 'Outcome', text: 'Reduced recon time significantly and provided actionable difference reports between scans.' },
        ],
        links: [
            { label: 'VIEW SOURCE', icon: 'Github', primary: true, url: 'https://github.com/rounakneema/Revealr' },
            { label: 'READ WRITEUP', icon: 'FileCode', primary: false, url: '/posts/go-raw-packet-scanner' },
        ],
        metrics: [
            { label: 'Scope', value: 'Authorized inventory' },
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
                { text: '[*] Example inventory complete', color: 'text-blue-400' },
            ],
        },
    },
    {
        slug: 'metromind',
        title: "MetroMind",
        subtitle: "Find information in scanned records, maintenance documents and operational manuals, review source-linked answers, and organize document access with MetroMind.",
        status: 'archived',
        category: 'Microservices / AI',
        subdomain: 'metromind.rounakneema.in',
        tags: [
            { text: 'MICROSERVICES', type: 'purple' },
            { text: 'DOCKER', type: 'default' },
            { text: 'AI/OCR', type: 'default' },
        ],
        tech: ['Go', 'Python', 'Docker', 'RabbitMQ', 'Vector DB', 'OCR', 'RBAC'],
        challenge: "Maintenance, safety and operational information can be scattered across PDFs, scans and departmental archives. Finding the right paragraph or record takes time, particularly when you do not know the exact file name.",
        solution: "MetroMind is a document intelligence prototype built for a transit-document challenge at Smart India Hackathon. It helps operations teams find relevant information across document collections, including scanned and multilingual records.",
        fullDescription: "MetroMind is a document intelligence prototype built for a transit-document challenge at Smart India Hackathon. It helps operations teams find relevant information across document collections, including scanned and multilingual records.",
        bullets: [
            { label: 'Scale', text: '12+ containerized microservices fully managed via Docker Compose.' },
            { label: 'Security', text: 'API Gateway, Role-Based Access Control (RBAC), and audit logging for privileged operations.' },
            { label: 'Stack', text: 'Go & Python backends, Docker, Vector DB, RabbitMQ for async messaging.' },
            { label: 'Achievement', text: 'Built and deployed a full-stack multi-tenant solution for the Smart India Hackathon.' },
        ],
        links: [
            { label: 'VIEW SOURCE', icon: 'Github', primary: true, url: 'https://github.com/Rounakneema/METRO_MIND' },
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
        title: "OSA",
        subtitle: "Explore offline log analysis, unusual activity detection and sensitive-information handling for isolated security environments with the OSA engineering project.",
        status: 'wip',
        category: 'Security Analytics',
        subdomain: 'osa.rounakneema.in',
        tags: [
            { text: 'GO', type: 'blue' },
            { text: 'OFFLINE-SEC', type: 'green' },
            { text: 'ZERO-DEPS', type: 'default' },
        ],
        tech: ['Go', 'Z-Score', 'Markov Chains', 'Probability Matrices', 'Log Ingestion'],
        challenge: "Isolated systems still produce authentication, process and service logs. Sending those records to an external service may be unavailable or inappropriate, while sorting through them manually makes patterns difficult to spot.",
        solution: "OSA (Offline Security Auditor) explores how security teams can analyze local logs and identify unusual behavior in environments where sending data to cloud analytics is not an option.",
        fullDescription: "OSA (Offline Security Auditor) explores how security teams can analyze local logs and identify unusual behavior in environments where sending data to cloud analytics is not an option.",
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
        title: "SortMail",
        subtitle: "Turn busy professional inboxes into reviewable email summaries, prioritized messages, deadlines and suggested responses with the SortMail project.",
        status: 'wip',
        category: 'AI SaaS',
        subdomain: 'sortmail.rounakneema.in',
        tags: [
            { text: 'PYTHON', type: 'blue' },
            { text: 'AI', type: 'purple' },
            { text: 'SAAS', type: 'yellow' },
        ],
        tech: ['Python', 'SQLAlchemy', 'OAuth', 'Docker', 'Stripe', 'Claude/LLMs'],
        challenge: "Important requests, deadlines and decisions are often buried in long threads. Your inbox becomes a second task manager, except commitments are scattered across messages and attachments.",
        solution: "SortMail explores how professionals can move from reading every email to understanding what matters, what needs a reply and what requires follow-up.",
        fullDescription: "SortMail explores how professionals can move from reading every email to understanding what matters, what needs a reply and what requires follow-up.",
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
        title: "PipelineForge",
        subtitle: "Follow a code change through automated tests, container packaging, security checks and Kubernetes deployment with PipelineForge, a documented DevSecOps reference project.",
        status: 'wip',
        category: 'DevSecOps',
        subdomain: 'pipelineforge.rounakneema.in',
        tags: [
            { text: 'DEVOPS', type: 'yellow' },
            { text: 'KUBERNETES', type: 'blue' },
            { text: 'SECURITY', type: 'red' },
        ],
        tech: ['GitHub Actions', 'Docker', 'Kubernetes', 'Helm', 'Trivy', 'k6', 'Go'],
        challenge: "When every release depends on someone remembering the right commands, testing and deployment become difficult to repeat. Teams need to know what ran, what passed, and what needs attention before the next stage.",
        solution: "PipelineForge demonstrates how software teams can turn manual deployment steps into a repeatable delivery workflow with tests, container security checks and deployment to a local Kubernetes test cluster.",
        fullDescription: "PipelineForge demonstrates how software teams can turn manual deployment steps into a repeatable delivery workflow with tests, container security checks and deployment to a local Kubernetes test cluster.",
        bullets: [
            { label: 'Packaging', text: 'Build the service in a Go builder and copy the binary to a distroless runtime.' },
            { label: 'Scan policy', text: 'In the archived workflow, fixable Critical findings stop the build; High findings are reported separately.' },
            { label: 'Deployment', text: 'Read the chart and rollout settings in the source repository.' },
        ],
        github: 'https://github.com/Rounakneema/PipelineForge',
        links: [],
        metrics: [
            { label: 'Scope', value: 'Test cluster' },
            { label: 'Image scan', value: 'Trivy' },
        ],
    },
    {
        slug: 'devcontext',
        title: "DevContext",
        subtitle: "Prepare for technical interviews using your own GitHub repository. Understand your project, explore design decisions, generate questions and practice mock interviews.",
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
        challenge: "You've built a project for college, a hackathon or your portfolio. But when an interviewer asks why you chose a database, how requests flow through your application or how you would scale it, generic question banks cannot tell you what to say about your code.",
        solution: "DevContext turns a software project into a personalized interview preparation guide. Instead of memorizing generic answers, learn to explain the code, decisions and trade-offs behind your own work.",
        fullDescription: "DevContext turns a software project into a personalized interview preparation guide. Instead of memorizing generic answers, learn to explain the code, decisions and trade-offs behind your own work.",
        bullets: [
            { label: 'Project Analysis', text: 'Full repository analysis (~30s) covering architecture, tech stack, data flow, authentication, infrastructure, and external services.' },
            { label: 'Evidence-Grounded', text: 'Every technical explanation links to actual repository files — learn your own codebase with AI guidance.' },
            { label: 'Interview Simulation', text: 'Progressive interview from "What does your project do?" to "How would you scale to 100k users?" with AI evaluation and follow-ups.' },
            { label: 'Student-Focused', text: 'Designed for college projects, hackathons, internships, portfolio projects, and placement preparation — not for recruiters.' },
        ],
        links: [
            { label: 'VIEW SOURCE', icon: 'Github', primary: true, url: 'https://github.com/Rounakneema/DevContext.AI' },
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
        title: "AXIOM OS",
        subtitle: "Explore a local-first desktop companion designed to help people align daily activity with personal goals, build focused routines and review progress.",
        status: 'concept',
        category: 'Local AI / OS',
        subdomain: 'axiomos.rounakneema.in',
        tags: [
            { text: 'GO', type: 'blue' },
            { text: 'LOCAL AI', type: 'purple' },
            { text: 'SYSTEMS', type: 'green' },
        ],
        tech: ['Go', 'SQLite', 'Ollama', 'Qwen 2.5', 'Telemetry'],
        challenge: "A to-do list can tell you what you planned, but it cannot always help when your attention drifts. A useful companion should understand your chosen goals and help you notice patterns in your day.",
        solution: "AXIOM OS is a personal productivity and accountability concept. It explores a desktop companion that compares activity to goals and helps you return to a focused routine without depending on a cloud dashboard.",
        fullDescription: "AXIOM OS is a personal productivity and accountability concept. It explores a desktop companion that compares activity to goals and helps you return to a focused routine without depending on a cloud dashboard.",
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
        title: "Dizzy",
        subtitle: "Dizzy is a standalone AI design editor in development for UI/UX, graphics, presentations and brands, with element-level AI generation and editing.",
        status: 'wip',
        category: 'Design Engineering',
        subdomain: 'dizzy.rounakneema.in',
        tags: [
            { text: 'GENERATIVE UI', type: 'purple' },
            { text: 'VOICE + TEXT', type: 'red' },
            { text: 'REVIEWABLE EDITS', type: 'blue' },
        ],
        tech: ['TypeScript', 'Native design document', 'Semantic diff', 'Voice and text intent'],
        challenge: "Generative tools can produce attractive mockups, but a small revision can unexpectedly change layout, fonts or components. Designers need the ability to change precisely what they asked for and review what remains untouched.",
        solution: "Dizzy is being built as an all-in-one AI design workspace for UI/UX, graphics, presentations and brand assets. Start with a brief or an existing canvas, generate editable design elements, refine individual objects with voice, text or direct edits, review changes and prepare the final design for delivery. Element-level generation and precision editing are the central product goals; the editor is pre-launch.",
        fullDescription: "Dizzy is being built as an all-in-one AI design workspace for UI/UX, graphics, presentations and brand assets. Start with a brief or an existing canvas, generate editable design elements, refine individual objects with voice, text or direct edits, review changes and prepare the final design for delivery. Element-level generation and precision editing are the central product goals; the editor is pre-launch.",
        bullets: [
            { label: 'Native Editable Output', text: 'Intended standalone document editing; optional Figma interchange remains unverified.' },
            { label: 'Semantic Command Tree', text: 'Proposed document tree for incremental property edits.' },
            { label: 'Speech Pipeline', text: 'Proposed speech transcription and text input feed into the same intent parser.' },
            { label: 'Design System Alignment', text: 'Goal: resolve color and spacing requests against defined design tokens.' },
        ],
        links: [],
        metrics: [
            { label: 'Input', value: 'Voice or text' },
            { label: 'Output', value: 'Editable design (goal)' },
            { label: 'Workspace', value: 'Standalone canvas (planned)' },
            { label: 'State', value: 'AST Buffer' },
        ],
    },
];

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}

