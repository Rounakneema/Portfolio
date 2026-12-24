export type CaseStudyStory = {
    title: string;
    pitch: string;
    audience: string;
    problem: string;
    example: string;
    built: string;
    otherUses: { title: string; text: string }[];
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
        built: "Revealr combines an inventory run, a record of earlier observations, and a comparison view. The history lets an operator explain a change with evidence instead of relying on a one-time snapshot.",
        otherUses: [
            { title: "Check a planned change", text: "Compare snapshots before and after a maintenance window to confirm that the services you expected to change did so." },
            { title: "Review a retired service", text: "Check whether a service you expected to remove still appears in the next inventory." },
        ],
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
        built: "MetroMind handles the journey from an uploaded transit document to a result someone can open. It combines document processing, search, and access rules so staff can find useful material without giving every department the same access.",
        otherUses: [
            { title: "Find information in a scanned PDF", text: "Look for a procedure mentioned in an older document even when the original is only a scanned image." },
            { title: "Review access to restricted material", text: "Give staff different access based on their roles, and review the activity record when a privileged action needs explaining." },
        ],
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
        built: "OSA is designed to take in local logs, flag patterns worth checking, and leave the decision with an analyst. It examines event counts and event order separately because an unusual sequence can matter even when the total count looks ordinary.",
        otherUses: [
            { title: "Investigate an unusual sequence", text: "Look at events that occur in an unfamiliar order, even if each event is common on its own." },
            { title: "Work on an isolated system", text: "Carry out a first pass on sensitive logs in the environment that holds them, without sending the records to an outside service." },
        ],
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
        built: "SortMail brings together an inbox briefing, priority and task extraction, reply drafting, and attachment checks. The goal is to shorten the time between opening your inbox and deciding what to do, while keeping the original email available for verification.",
        otherUses: [
            { title: "Catch up before a meeting", text: "Use a short thread summary to see what changed and which requests still need a response." },
            { title: "Prepare a reply", text: "Use a draft as a starting point, then check the facts and tone against the original thread before sending." },
        ],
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
        built: "PipelineForge pairs a small Go application with the process for releasing it. The repository shows how the application is packaged, when its image is checked, how the deployment is configured, and where the rollback procedure lives.",
        otherUses: [
            { title: "Review a release before rollout", text: "Check that the intended version was built and that the Trivy scan ran before it is deployed." },
            { title: "Walk through recovery", text: "Use the separate rollback workflow in the local environment to see how an earlier release would be restored." },
        ],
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
        built: "DevContext.AI separates mapping a repository, explaining it with file references, and generating practice questions. That lets someone browse a walkthrough, verify an explanation in the source, or practice describing their own project.",
        otherUses: [
            { title: "Onboard to a repository", text: "Start with a map of the important files before opening the source for a specific component." },
            { title: "Prepare to present your work", text: "Use questions tied to the code to practice explaining a design decision and the trade-offs you made." },
        ],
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
        built: "AXIOM OS separates the information gathered on the device, the rules you choose, and the AI explanation you receive. Its local-first design keeps the activity history and model on the same computer.",
        otherUses: [
            { title: "Review progress after a session", text: "Use the proposed local history to look back at whether activity matched the goal you set." },
            { title: "Change when reminders appear", text: "Adjust the rules for a different working session so the assistant’s suggestions reflect that goal." },
        ],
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
        pitch: 'Dizzy is a standalone AI design editor in development for UI/UX, graphics, presentations and brands, with element-level AI generation and editing.',
        audience: 'Designers, founders, product teams, marketers and creators working across UI/UX, graphics, slides and brands.',
        problem: 'A localized AI edit can unintentionally alter approved layout, typography, reusable components or colors.',
        example: 'Generate an interface, poster or presentation from a brief, then change one chart color, headline or graphic without disturbing the rest.',
        built: 'Dizzy is being built as an all-in-one AI design workspace for UI/UX, graphics, presentations and brand assets. Start with a brief or an existing canvas, generate editable design elements, refine individual objects with voice, text or direct edits, review changes and prepare the final design for delivery. Element-level generation and precision editing are the central product goals; the editor is pre-launch.',
        otherUses: [
            { title: 'Refine an existing component', text: 'Ask for a label or spacing change without recreating the full screen.' },
            { title: 'Preserve a design system', text: 'Evaluate whether component references, brand styles and layout constraints remain intact.' },
        ],
        steps: [
            { title: 'Describe the change', text: 'Choose the target and state what should change or remain protected.' },
            { title: 'Review the proposal', text: 'Compare the edit against the original and inspect changed properties.' },
            { title: 'Accept and continue', text: 'Continue editing in the intended standalone workspace after approval.' },
        ],
        shows: 'The engineering investigation focuses on native object identity, protected edits, candidate review and native save/reopen.',
        scope: 'Dizzy is pre-launch and in development. Full editor capability and editable Figma interoperability are not independently qualified.',
        tools: ['TypeScript', 'Native design document', 'Semantic diff', 'Voice and text'],
        evidence: [{ label: 'Explore the standalone Dizzy editor concept', href: 'https://dizzy.rounakneema.in/' }, { label: 'Compare the design workflows', href: '/blog/posts/dizzy-figma-make-stitch-v0' }],
    },
};

export function getCaseStudyStory(slug: string): CaseStudyStory | undefined {
    return stories[slug];
}
