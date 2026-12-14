export type CaseStudyStory = {
    title: string;
    pitch: string;
    audience: string;
    problem: string;
    example: string;
    steps: { title: string; text: string }[];
    shows: string;
    scope: string;
    tools?: string[];
    evidence?: { label: string; href: string }[];
};

const stories: Record<string, CaseStudyStory> = {
    revealr: {
        title: 'Revealr',
        pitch: 'See what changed on a network your team manages.',
        audience: 'IT and security teams responsible for keeping track of their own systems.',
        problem: 'A list of what is running on a network goes stale quickly. When a service appears or disappears, a reviewer needs a previous snapshot to understand whether that change was expected.',
        example: 'A new service appears on a team-owned machine. The operator checks the previous snapshot and asks the owner whether a planned release explains the change.',
        steps: [
            { title: 'Record a snapshot', text: 'Make an inventory of services visible on an authorized network.' },
            { title: 'Compare with the past', text: 'Save the snapshot and compare it with an earlier one to highlight additions and removals.' },
            { title: 'Review the differences', text: 'Use the change list alongside asset records and deployment notes to decide what needs a closer look.' },
        ],
        shows: 'I designed a repeatable review workflow that turns a collection of observations into a useful history. Separating collection from storage lets each part evolve independently.',
        scope: 'Revealr supports authorized inventory review. A change can reflect a planned release or a gap in visibility and needs human review.',
        evidence: [{ label: 'Read the Revealr build notes', href: '/blog/posts/go-raw-packet-scanner' }],
    },
    metromind: {
        title: 'MetroMind',
        pitch: 'Help transit teams find the right document across a large archive.',
        audience: 'Transit staff who need to find operating documents while respecting department access rules.',
        problem: 'Transit teams work with scattered PDFs and scanned paperwork. Staff can lose time opening files or guessing exact keywords, especially when a scan contains no searchable text.',
        example: 'A staff member needs a maintenance procedure. They search in their own words and can inspect relevant documents they are allowed to open.',
        steps: [
            { title: 'Make documents searchable', text: 'Optical character recognition (OCR) turns text in scanned documents into searchable text.' },
            { title: 'Search by meaning', text: 'Search can surface relevant passages even when the question uses words different from the document.' },
            { title: 'Respect access rules', text: 'Role-based access limits what people can open. Audit logging records privileged actions for review.' },
        ],
        shows: 'The project brings document processing, search, and access control into one workflow. Each job has its own service, making responsibilities easier to trace.',
        scope: 'I built it for the Smart India Hackathon’s Kochi Metro problem statement. The case study documents the hackathon project.',
        tools: ['Go', 'Python', 'Docker', 'RabbitMQ', 'OCR', 'Vector search', 'Role-based access control'],
    },
    osa: {
        title: 'OSA',
        pitch: 'Review unusual security activity without sending logs to the cloud.',
        audience: 'Security analysts working with logs on isolated or restricted systems.',
        problem: 'Some teams cannot send sensitive logs to an online service. Manually reading every event makes it difficult to spot an unusual burst or sequence.',
        example: 'Many failed logins appear in a short period. The tool can flag the change so an analyst can investigate with the rest of the evidence.',
        steps: [
            { title: 'Read logs locally', text: 'Load activity records on the system where they can be handled securely.' },
            { title: 'Highlight unusual activity', text: 'Compare event counts and sequences with familiar patterns to flag entries worth reviewing.' },
            { title: 'Let an analyst decide', text: 'Review the flagged events with surrounding logs and operational context.' },
        ],
        shows: 'I explored how to package offline log review in one Go application while keeping count-based and sequence-based signals separate.',
        scope: 'OSA is a work-in-progress design. A flag gives an analyst a starting point, and the detection approach still needs evaluation on labeled logs.',
        tools: ['Go', 'Offline log analysis', 'Statistical detection', 'Markov chains'],
    },
    sortmail: {
        title: 'SortMail',
        pitch: 'Turn a crowded inbox into a brief you can act on.',
        audience: 'Professionals who spend time working out which emails need a response or contain a deadline.',
        problem: 'Important requests get buried in long email threads. A reader may have to open several messages and attachments to work out what is urgent, what is due, and what needs a reply.',
        example: 'A client sends a long update with a Friday deadline. The proposed brief surfaces the key request and its deadline so the reader can confirm them against the original email.',
        steps: [
            { title: 'Connect a mailbox', text: 'The design uses OAuth, a way to grant limited mailbox access without handing the app your password.' },
            { title: 'Pull out what matters', text: 'AI summarizes threads, highlights tasks and deadlines, and can suggest a reply for the reader to review.' },
            { title: 'Check the original', text: 'The reader can confirm details before acting. The attachment workflow includes checks on file type, size, and malware.' },
        ],
        shows: 'I designed the project around the decisions people make after reading email. Summaries, tasks, reply drafts, and attachment checks each have a clear purpose.',
        scope: 'SortMail is an engineering project in progress for Gmail and Outlook workflows. Suggested replies and extracted deadlines need the reader’s review.',
        tools: ['Python', 'SQLAlchemy', 'OAuth', 'Docker', 'Claude'],
    },
    pipelineforge: {
        title: 'PipelineForge',
        pitch: 'Make it easy to see how a software update went out and how to undo it.',
        audience: 'Software delivery teams that need a clear record of what was released and which checks ran.',
        problem: 'When releases rely on manual steps, someone investigating a problem may struggle to tell which version went live, what checks ran, or how to return to the previous release.',
        example: 'A developer ships an update to a small Go service. A teammate can see the build and security check in GitHub Actions, then find the separate rollback workflow if the release has a problem.',
        steps: [
            { title: 'Package and check the update', text: 'GitHub Actions builds a Docker image and Trivy checks it for known security issues.' },
            { title: 'Roll out a known version', text: 'Helm records what to deploy, and Kubernetes uses readiness checks to decide when new copies can receive traffic.' },
            { title: 'Review the release', text: 'The team can inspect what ran and use a separate rollback workflow to return to a previous release.' },
        ],
        shows: 'I built a small Go service and its delivery workflow to make builds, security checks, deployments, and rollback easier for another engineer to review.',
        scope: 'The repository documents a local Kubernetes setup. It provides a reference for evaluating release behavior in other environments.',
        evidence: [
            { label: 'Build and scan workflow', href: 'https://github.com/Rounakneema/PipelineForge/blob/fd9c103ef200ae7bfebfa292871a17a1f71118cd/.github/workflows/ci.yml' },
            { label: 'Rollback workflow', href: 'https://github.com/Rounakneema/PipelineForge/blob/fd9c103ef200ae7bfebfa292871a17a1f71118cd/.github/workflows/rollback.yml' },
            { label: 'Local run screenshots', href: 'https://github.com/Rounakneema/PipelineForge/blob/fd9c103ef200ae7bfebfa292871a17a1f71118cd/README.md#evidence-of-execution' },
        ],
    },
    devcontext: {
        title: 'DevContext.AI',
        pitch: 'Get oriented in an unfamiliar codebase and see where the explanation came from.',
        audience: 'Developers learning a repository and people preparing to talk through their own projects.',
        problem: 'Opening a codebase for the first time can mean reading dozens of files before you know where to start. An AI summary is easier to evaluate when it points back to the code.',
        example: 'A developer asks where configuration is loaded. A walkthrough points to the relevant file and line so they can confirm what happens and keep reading.',
        steps: [
            { title: 'Map the repository', text: 'Organize the important files and relationships so a reader can find a starting point.' },
            { title: 'Explain with references', text: 'Produce a walkthrough that points to files and lines a person can check.' },
            { title: 'Practice the explanation', text: 'Use the walkthrough to generate practice questions about what the code does.' },
        ],
        shows: 'I separated repository analysis, explanation, and interview practice so that the evidence stays visible throughout the experience.',
        scope: 'The tool supports learning and preparation. A file reference is a lead to verify. It cannot establish authorship or evaluate a candidate.',
        evidence: [{ label: 'Read the AST indexing research', href: '/blog/posts/ast-code-indexing-vs-naive-rag' }],
    },
    axiomos: {
        title: 'AXIOM OS',
        pitch: 'Explore a focus assistant that works on your own computer.',
        audience: 'People who want help following personal goals while keeping activity records on their device.',
        problem: 'Generic reminders have little context about what you are doing. Sending detailed activity to an online assistant can also expose more personal data than a user wants to share.',
        example: 'You set a focus goal for the afternoon. The proposed assistant would use local activity signals and the rules you set to decide whether a reminder would help.',
        steps: [
            { title: 'Set a goal and boundaries', text: 'Choose the goal and the rules that govern when the assistant can intervene.' },
            { title: 'Keep activity records on-device', text: 'The design stores activity signals locally and checks them against the rules.' },
            { title: 'Explain a suggestion', text: 'A local AI model turns eligible signals into a reminder or an explanation.' },
        ],
        shows: 'I designed the measurements and policy rules separately from the AI’s interpretation. That makes it clearer which facts a suggestion relies on.',
        scope: 'AXIOM OS is an architecture concept. Its design calls for on-device processing and storage.',
        tools: ['Go', 'SQLite', 'Ollama', 'Qwen 2.5', 'Local telemetry'],
    },
    dizzy: {
        title: 'Dizzy',
        pitch: 'Describe a design change and keep the result editable in Figma.',
        audience: 'Designers who want to iterate by speaking or typing while continuing to work in Figma.',
        problem: 'A generated screenshot can communicate an idea, but a designer may have to recreate it before changing the layout, text, or individual components.',
        example: 'A designer asks for a wider sidebar and then changes the button label. The concept applies both requests to the same editable design.',
        steps: [
            { title: 'Describe the change', text: 'Tell the tool what to create or change using voice or text.' },
            { title: 'Translate the request', text: 'Turn that request into design actions and keep track of the current design.' },
            { title: 'Keep editing in Figma', text: 'Apply actions to native Figma layers so the designer can adjust them by hand or ask for another revision.' },
        ],
        shows: 'I designed the workflow around progressive editing. Keeping track of prior actions allows later requests to modify the same design.',
        scope: 'Dizzy is a voice- and text-to-Figma architecture concept.',
        tools: ['Figma', 'Figma MCP', 'Speech input', 'AI agents'],
        evidence: [{ label: 'Compare the design workflows', href: '/blog/posts/dizzy-figma-make-stitch-v0' }],
    },
};

export function getCaseStudyStory(slug: string): CaseStudyStory | undefined {
    return stories[slug];
}
