export type ProductSlug = "devcontext" | "revealr" | "metromind" | "osa" | "sortmail" | "pipelineforge" | "axiomos" | "dizzy";
export type ProductCopy = {
  name: string; title: string; desc: string; headline: string; intro: string; status: string; problem: string;
  features: [string,string][]; steps: [string,string][]; outcomes: string[]; audiences: [string,string][];
  source?: string; extra: [string,string][];
};
export const productCopy: Record<ProductSlug, ProductCopy> = {
  "devcontext": {
    "name": "DevContext",
    "title": "DevContext | AI Interview Preparation From GitHub Projects",
    "desc": "AI interview preparation for your own GitHub repository. Understand your project, practice project interview questions and review mock interview feedback.",
    "headline": "Interview preparation from your own GitHub project.",
    "intro": "DevContext turns your software project into a personal interview preparation guide. Learn how your code works, why you made key decisions and how to explain your work clearly.",
    "status": "Working project; this site presents an illustrative walkthrough, not a guaranteed hosted analysis service.",
    "problem": "You built a project for college, a hackathon or your portfolio. An interviewer may ask why you chose a database, how the app handles requests or what happens when more people use it. Generic question banks cannot explain your own code.",
    "features": [
      [
        "Understand your project",
        "Get a project overview, component breakdown, architecture explanation and technology choices."
      ],
      [
        "Prepare for project-specific questions",
        "Practice questions about functionality, implementation, design decisions, error handling, security and scalability."
      ],
      [
        "Practice an interview",
        "Work through mock questions and follow-ups, with feedback to identify areas to revisit."
      ],
      [
        "Trace claims to your code",
        "Review repository file references and verify explanations before using them in your interview."
      ],
      [
        "Prepare your résumé",
        "Turn real project details into a concise starting point for résumé bullets and interview introductions."
      ]
    ],
    "steps": [
      [
        "Connect a project",
        "Provide the URL of a supported public GitHub repository."
      ],
      [
        "Explore the report",
        "Read the project breakdown and investigate referenced source files."
      ],
      [
        "Study and practice",
        "Answer questions about your implementation and trade-offs."
      ],
      [
        "Review feedback",
        "Revisit gaps in your understanding before the real interview."
      ]
    ],
    "outcomes": [
      "A structured project explanation you can study",
      "A project-specific technical question set",
      "Practice feedback and résumé-summary drafts"
    ],
    "audiences": [
      [
        "Students and placement candidates",
        "Prepare to explain college, final-year and hackathon projects."
      ],
      [
        "Developers seeking internships or jobs",
        "Rehearse portfolio discussions, system design questions and technical follow-ups."
      ],
      [
        "Engineering leads and education teams",
        "Explore repository-grounded onboarding or project review workflows."
      ]
    ],
    "source": "https://github.com/Rounakneema/DevContext.AI",
    "extra": [
      [
        "How can I prepare for a technical interview using my own GitHub project?",
        "Start by reviewing the project report, then practice explaining its purpose, architecture, implementation and trade-offs. Use the generated questions and mock interview feedback to decide which parts of your code to study."
      ],
      [
        "Can DevContext guarantee that all AI-generated explanations are correct?",
        "No. Repository references help you verify explanations, but you should check the source before relying on any answer."
      ],
      [
        "Is DevContext a replacement for studying programming fundamentals?",
        "No. It supplements general interview preparation with questions based on your own project."
      ],
      [
        "Does DevContext require a private repository?",
        "The documented workflow starts with a supported public GitHub URL. Do not submit sensitive code without confirming the deployment's access and retention policies."
      ]
    ]
  },
  "revealr": {
    "name": "Revealr",
    "title": "Revealr | Network Security Scanning & Change Detection",
    "desc": "Discover exposed services on authorized networks, compare scan history and investigate potential vulnerabilities with the Revealr network security project.",
    "headline": "See what is exposed. Know what changed.",
    "intro": "Revealr helps security engineers build an inventory of authorized network assets, understand exposed services and spot changes between scans rather than starting from scratch each time.",
    "status": "Open-source engineering project for authorized testing. The showcase visual is illustrative; performance varies by network and configuration.",
    "problem": "A one-time port list tells you what was visible on the day you ran a scan. It does not explain what changed since the last assessment or help you organize findings for investigation.",
    "features": [
      [
        "Discover network services",
        "Build an inventory of visible hosts and open services within an approved scope."
      ],
      [
        "Keep scan history",
        "Retain observations so repeated assessments can be compared."
      ],
      [
        "Spot infrastructure drift",
        "Identify services that appear, disappear or change between snapshots."
      ],
      [
        "Add service context",
        "Use service fingerprinting and modular checks to enrich findings."
      ],
      [
        "Review potential weaknesses",
        "Investigate vulnerability indicators; validate findings independently before reporting them."
      ]
    ],
    "steps": [
      [
        "Define an approved scope",
        "Choose a network you own or have explicit permission to assess."
      ],
      [
        "Collect an inventory",
        "Run a scan and review services and observations."
      ],
      [
        "Compare with a baseline",
        "Repeat the assessment and investigate changes."
      ],
      [
        "Document findings",
        "Prioritize evidence for manual review and remediation."
      ]
    ],
    "outcomes": [
      "An inventory of observed services",
      "A comparison of current and previous observations",
      "Evidence to investigate potential security issues"
    ],
    "audiences": [
      [
        "Security engineers",
        "Maintain visibility into approved lab and internal network environments."
      ],
      [
        "Infrastructure teams",
        "Compare service exposure after deployments or configuration changes."
      ],
      [
        "Researchers and students",
        "Explore network inventory and repeatable security assessments."
      ]
    ],
    "source": "https://github.com/Rounakneema/Revealr",
    "extra": [
      [
        "Does Revealr prove that a system is vulnerable?",
        "No. Its findings are indicators for investigation; a reported service or match is not proof of exploitability."
      ],
      [
        "Can Revealr be used on any network?",
        "Use it only on systems you own or have explicit authorization to assess."
      ]
    ]
  },
  "metromind": {
    "name": "MetroMind",
    "title": "MetroMind | AI Document Search for Transit Teams",
    "desc": "Find answers in scanned records, maintenance documents and operational manuals with MetroMind. Review source-linked answers and organize document access.",
    "headline": "Find the answer without searching every file.",
    "intro": "MetroMind is a document intelligence prototype built for a transit-document challenge at Smart India Hackathon. It helps operations teams find relevant information across document collections, including scanned and multilingual records.",
    "status": "Hackathon prototype. The interactive showcase uses sample content; it is not a customer production deployment.",
    "problem": "Maintenance, safety and operational information can be scattered across PDFs, scans and departmental archives. Finding the right paragraph or record takes time, particularly when you do not know the exact file name.",
    "features": [
      [
        "Search by meaning",
        "Ask a question or describe what you need instead of guessing a file name."
      ],
      [
        "Extract scanned text",
        "Explore document processing for scanned and multilingual materials."
      ],
      [
        "Review supporting documents",
        "Follow references back to source material and verify the answer."
      ],
      [
        "Organize different teams' access",
        "Explore role-based document management, classification and retrieval."
      ],
      [
        "Surface operational records",
        "Locate relevant procedures, inspection records and handover documents."
      ]
    ],
    "steps": [
      [
        "Add documents",
        "Build a collection of authorized records and scanned documents."
      ],
      [
        "Find information",
        "Search or ask a question about the collection."
      ],
      [
        "Inspect the source",
        "Review the relevant passage or document before acting."
      ],
      [
        "Share the finding",
        "Use the source in your team's existing workflow."
      ]
    ],
    "outcomes": [
      "Relevant documents and passages",
      "A source-linked answer for review",
      "An organized view of operational information"
    ],
    "audiences": [
      [
        "Operations and maintenance teams",
        "Locate relevant manuals, maintenance histories and procedures."
      ],
      [
        "Safety and compliance teams",
        "Find supporting records for review without treating AI output as certification."
      ],
      [
        "Founders and organizations",
        "Explore document intelligence for internal knowledge and archives."
      ]
    ],
    "source": "https://github.com/Rounakneema/METRO_MIND",
    "extra": [
      [
        "Was MetroMind deployed for Kochi Metro?",
        "It was developed as a prototype for a Smart India Hackathon problem statement. This site does not claim a production deployment or customer adoption."
      ],
      [
        "Can MetroMind replace a safety or compliance review?",
        "No. Relevant source material must be reviewed by the responsible people."
      ]
    ]
  },
  "osa": {
    "name": "OSA",
    "title": "OSA | Offline Security Auditor for Air-Gapped Log Analysis",
    "desc": "Explore offline log analysis, unusual activity detection and sensitive information handling for isolated security environments with the OSA project.",
    "headline": "Understand unusual activity, even offline.",
    "intro": "OSA (Offline Security Auditor) explores how security teams can analyze local logs and identify unusual behavior in environments where sending data to cloud analytics is not an option.",
    "status": "Research and development showcase; console examples illustrate the intended workflow. Performance and accuracy require environment-specific validation.",
    "problem": "Isolated systems still produce authentication, process and service logs. Sending those records to an external service may be unavailable or inappropriate, while sorting through them manually makes patterns difficult to spot.",
    "features": [
      [
        "Review local logs",
        "Bring relevant security events into an offline analysis workflow."
      ],
      [
        "Flag unusual activity",
        "Explore outlier and sequence-based detection to identify events worth investigating."
      ],
      [
        "Compare historical behavior",
        "Use past observations to contextualize differences in current activity."
      ],
      [
        "Handle sensitive logs responsibly",
        "Explore local handling and masking of sensitive information before further review."
      ]
    ],
    "steps": [
      [
        "Choose local records",
        "Select approved logs from an isolated environment."
      ],
      [
        "Establish a baseline",
        "Review typical activity over time."
      ],
      [
        "Inspect flagged events",
        "Investigate deviations with their associated context."
      ],
      [
        "Validate and report",
        "Confirm findings with human review and local procedures."
      ]
    ],
    "outcomes": [
      "A reviewable set of unusual log events",
      "Context from historical activity",
      "A starting point for offline investigation"
    ],
    "audiences": [
      [
        "Security analysts",
        "Explore local log-based investigations where cloud tools are unavailable."
      ],
      [
        "Infrastructure teams",
        "Review service and authentication activity on isolated systems."
      ],
      [
        "Organizations with sensitive environments",
        "Evaluate offline analysis approaches before a custom deployment."
      ]
    ],
    "extra": [
      [
        "Is OSA a commercial SIEM replacement?",
        "No. It is an engineering project exploring offline security analysis, not a verified production SIEM replacement."
      ],
      [
        "Do flagged anomalies automatically mean an intrusion?",
        "No. An anomaly is a signal to investigate, not evidence of an incident on its own."
      ]
    ]
  },
  "sortmail": {
    "name": "SortMail",
    "title": "SortMail | AI Email Summaries, Priorities & Action Items",
    "desc": "Turn busy professional inboxes into reviewable email summaries, prioritized messages, deadlines and suggested responses with the SortMail project.",
    "headline": "Turn your inbox into clear next actions.",
    "intro": "SortMail explores how professionals can move from reading every email to understanding what matters, what needs a reply and what requires follow-up.",
    "status": "In-development engineering showcase. Inbox interactions shown here use illustrative emails; availability and provider support must be confirmed before connecting accounts.",
    "problem": "Important requests, deadlines and decisions are often buried in long threads. Your inbox becomes a second task manager, except commitments are scattered across messages and attachments.",
    "features": [
      [
        "Summarize long threads",
        "Extract the main point and important context from a conversation."
      ],
      [
        "Find action items and deadlines",
        "Identify commitments, requests and dates to review."
      ],
      [
        "Prioritize important mail",
        "Separate messages that need attention from lower-priority reading."
      ],
      [
        "Draft replies",
        "Review suggested responses before sending them yourself."
      ],
      [
        "Explore attachment intelligence",
        "Review relevant information in attachments while applying appropriate access and security controls."
      ]
    ],
    "steps": [
      [
        "Select permitted mail",
        "Choose the email or inbox context you want to review."
      ],
      [
        "Read the briefing",
        "Identify key information, priorities and possible actions."
      ],
      [
        "Confirm the tasks",
        "Review deadlines and commitments against the original message."
      ],
      [
        "Respond or follow up",
        "Use suggested replies and task details as a starting point."
      ]
    ],
    "outcomes": [
      "A concise thread briefing",
      "Reviewable action items and due dates",
      "Draft responses you can edit"
    ],
    "audiences": [
      [
        "Founders and operators",
        "Track decisions, requests and follow-ups across busy inboxes."
      ],
      [
        "Client-facing professionals",
        "Stay on top of commitments and lengthy project threads."
      ],
      [
        "Teams exploring automation",
        "Evaluate email intelligence for their own approved workflows."
      ]
    ],
    "extra": [
      [
        "Does SortMail automatically send replies?",
        "The showcase describes reviewable suggested replies. You should confirm the draft before sending a message."
      ],
      [
        "How is email privacy handled?",
        "Email access and retention policies depend on the implementation. The demo does not require your real inbox; do not connect sensitive mail without reviewing those policies."
      ]
    ]
  },
  "pipelineforge": {
    "name": "PipelineForge",
    "title": "PipelineForge | Automated CI/CD & Kubernetes Delivery",
    "desc": "Follow a code change through automated tests, container packaging, security checks and local Kubernetes deployment in this documented DevSecOps project.",
    "headline": "From a code change to a repeatable release.",
    "intro": "PipelineForge demonstrates how software teams can turn manual deployment steps into a repeatable delivery workflow with tests, container security checks and deployment to a local Kubernetes test cluster.",
    "status": "Personal reference project tested in a local Kubernetes environment; not proof of production capacity, uptime or compliance.",
    "problem": "When every release depends on someone remembering the right commands, testing and deployment become difficult to repeat. Teams need to know what ran, what passed, and what needs attention before the next stage.",
    "features": [
      [
        "Automate build and test",
        "Run code checks and package the application consistently."
      ],
      [
        "Review container findings",
        "Scan the packaged image and apply configured release checks."
      ],
      [
        "Deploy to a test cluster",
        "Deploy a versioned application using a repeatable Kubernetes workflow."
      ],
      [
        "Observe application health",
        "Inspect health endpoints and the configured deployment and monitoring behavior."
      ],
      [
        "Trace the release",
        "Review a linked workflow and test run rather than relying on a claim."
      ]
    ],
    "steps": [
      [
        "Commit a change",
        "Trigger the documented repository workflow."
      ],
      [
        "Build and validate",
        "Run tests and build the container image."
      ],
      [
        "Review the security gate",
        "Inspect scan outcomes and configured severity policy."
      ],
      [
        "Deploy and inspect",
        "Follow deployment to the local test cluster and review the execution evidence."
      ]
    ],
    "outcomes": [
      "A reproducible CI/CD reference workflow",
      "Reviewable build and security-check stages",
      "A traceable deployment to a local test environment"
    ],
    "audiences": [
      [
        "Startup engineering teams",
        "Explore a repeatable delivery baseline before adapting it to their infrastructure."
      ],
      [
        "DevOps and platform engineers",
        "Study the configuration, test environment and delivery trade-offs."
      ],
      [
        "Founders and technical clients",
        "Understand which release steps can be automated and independently checked."
      ]
    ],
    "source": "https://github.com/Rounakneema/PipelineForge",
    "extra": [
      [
        "Is PipelineForge deployed in real production?",
        "No. Its documented execution uses a local test cluster. The linked CI run does not establish production reliability."
      ],
      [
        "Does passing a scanner gate mean an image is vulnerability-free?",
        "No. A gate applies the configured policy and known findings at scan time; it is not a security guarantee."
      ]
    ]
  },
  "axiomos": {
    "name": "AXIOM OS",
    "title": "AXIOM OS | Local-First Personal AI & Focus Companion",
    "desc": "Explore a local-first desktop companion designed to help people align daily activity with personal goals, build focused routines and review progress.",
    "headline": "Make time for what matters.",
    "intro": "AXIOM OS is a personal productivity and accountability concept. It explores a desktop companion that compares activity to goals and helps you return to a focused routine without depending on a cloud dashboard.",
    "status": "Concept and engineering exploration. The dashboard and focus timer are illustrative; a public production desktop installer is not established.",
    "problem": "A to-do list can tell you what you planned, but it cannot always help when your attention drifts. A useful companion should understand your chosen goals and help you notice patterns in your day.",
    "features": [
      [
        "Set your goals",
        "Define what you want to focus on and what matters today."
      ],
      [
        "Notice activity patterns",
        "Explore local signals that help you reflect on how you spend your time."
      ],
      [
        "Get focus reminders",
        "Receive contextual prompts to return to a chosen routine."
      ],
      [
        "Review your progress",
        "Explore a dashboard that presents activity and focus patterns."
      ],
      [
        "Explore a local-first approach",
        "Keep privacy and user control central to the planned architecture."
      ]
    ],
    "steps": [
      [
        "Choose your priorities",
        "Set goals and your preferred focus mode."
      ],
      [
        "Work as usual",
        "The concept observes permitted local activity signals."
      ],
      [
        "Review contextual prompts",
        "Use reminders to reflect on interruptions and refocus."
      ],
      [
        "Reflect and adjust",
        "Review your progress and refine tomorrow's routine."
      ]
    ],
    "outcomes": [
      "A clearer view of goals and activity",
      "Focus-session and progress examples",
      "A local-first productivity design to evaluate"
    ],
    "audiences": [
      [
        "Students",
        "Explore a focus routine around study and college work."
      ],
      [
        "Creators and builders",
        "Reflect on distractions during deep-work sessions."
      ],
      [
        "Professionals",
        "Explore a private, user-controlled accountability companion."
      ]
    ],
    "source": "https://github.com/Rounakneema/AXIOM",
    "extra": [
      [
        "Is AXIOM OS a complete operating system?",
        "No. It is a concept for a personal desktop companion and OS-like layer, not a replacement operating system."
      ],
      [
        "Does AXIOM OS currently guarantee offline-only processing?",
        "Local-first operation is an architectural goal. Verify the implementation and permissions before trusting a particular deployment with personal data."
      ]
    ]
  },
  "dizzy": {
    "name": "Dizzy",
    "title": "Dizzy | All-in-One AI Design Workspace",
    "desc": "Dizzy is a standalone AI design editor in development for UI/UX, graphics, presentations and brands, with element-level AI generation and editing.",
    "headline": "Design anything. Control everything.",
    "intro": "Dizzy is being built as an all-in-one AI design workspace for the entire creative process, from a blank canvas and an idea to a finished design. The intended workflow combines professional manual design tools with AI that creates structured, individually editable elements and changes only the elements you ask it to change.",
    "status": "Pre-launch and in development. UI, graphic, presentation and brand workflows describe the product vision; full editor capability, native identity preservation and export interoperability remain under qualification.",
    "problem": "AI should help you create from scratch without giving up professional control. A generated design should remain a structured, editable document: change one element, explore a whole new direction, or carry a brand across multiple formats without unnecessary regeneration.",
    "features": [
      [
        "Generate complete designs",
        "Start from a brief, reference or blank canvas. The goal is to generate complete compositions across UI, graphics, presentations and brand assets."
      ],
      [
        "Edit every element",
        "Select text, images, shapes, components or layout and change them independently. AI generation should produce a structured design when possible, not just a flattened picture."
      ],
      [
        "Design by voice, text or hand",
        "Describe a new design or exact edit by voice or text, or use conventional canvas controls."
      ],
      [
        "Keep the design system in context",
        "The intended workspace reuses typography, color tokens, layouts and components across designs."
      ],
      [
        "Review the change",
        "Compare an AI proposal against the approved document. Change one thing. Keep the rest."
      ],
      [
        "Finish and hand off",
        "Continue editing in the native workspace and deliver in the appropriate format. Export and interoperability remain development goals."
      ]
    ],
    "steps": [
      [
        "Start from an idea",
        "Describe your objective, audience, content and visual direction or open an existing design."
      ],
      [
        "Generate and compose",
        "Use AI to propose a complete editable design or build it manually on the canvas."
      ],
      [
        "Refine individual elements",
        "Select what to change, use voice, text or manual tools, and review the proposed change."
      ],
      [
        "Finalize and deliver",
        "Approve the result, continue editing and choose the appropriate handoff format when qualified."
      ]
    ],
    "outcomes": [
      "One workspace for the full design lifecycle",
      "Structured, independently editable design elements rather than flattened compositions",
      "Reviewable changes with protected context and consistent brand rules"
    ],
    "audiences": [
      [
        "UI/UX designers and design engineers",
        "Create interfaces, flows and components from scratch and refine them with precise control."
      ],
      [
        "Graphic designers and creators",
        "Compose posters, social visuals, banners and illustrations, then edit the layout, type and images individually."
      ],
      [
        "Founders and presenters",
        "Design pitch decks, product mockups and reports within the same proposed workspace."
      ],
      [
        "Marketers and brand teams",
        "Create brand-consistent assets across many formats and evaluate local versus global edits."
      ]
    ],
    "extra": [
      [
        "What is Dizzy?",
        "Dizzy is an all-in-one AI design workspace in development for UI/UX, graphics, posters, presentations and brand design. It is intended to support the complete design process from idea to editable deliverable."
      ],
      [
        "What makes Dizzy different?",
        "Element-level AI generation and editing is the central design goal: generate complete editable compositions, select individual objects and control what changes or stays. This is a proposed differentiator, not a measured claim that competitors cannot edit elements."
      ],
      [
        "Can Dizzy generate designs from scratch?",
        "Full-design generation from a brief or reference is part of the roadmap, alongside manual design and precise AI revisions. It is not yet a qualified public feature."
      ],
      [
        "Can Dizzy create posters and presentations?",
        "Posters, marketing graphics, pitch decks and presentations are part of the all-in-one product vision. Format support and editable presentation export must be qualified before release."
      ],
      [
        "Is Dizzy only a Figma plugin?",
        "No. Dizzy is intended as a standalone editor. Figma is an optional editable interchange target, not a required workspace."
      ],
      [
        "Can I use Dizzy today?",
        "Dizzy is in development. The free waitlist is open; general editor availability has not been announced."
      ],
      [
        "Can I change one element without regenerating the whole design?",
        "That is the central editing goal: state the target and change, review the proposal, and preserve the parts outside its scope. Native identity and preservation are still under qualification."
      ],
      [
        "How does Dizzy compare with Google Stitch?",
        "Both address AI-assisted UI design from idea through iteration. Dizzy's intended scope also includes graphic, presentation and brand design, with element-level generation and reviewable editing across formats. No head-to-head benchmark establishes superiority."
      ],
      [
        "How does Dizzy compare with Figma, Canva and Gamma?",
        "Dizzy intends to compete in professional canvas design, visual creation and presentations respectively. Evaluate actual design quality, element editability, brand consistency and export fidelity rather than assuming any tool lacks AI editing."
      ],
      [
        "Does joining the waitlist require a design file or microphone?",
        "No. The free waitlist collects an email and optional use-case details, not a design file or recording."
      ]
    ]
  }
};
export function productForHost(host: string) {
  const normalized = host.toLowerCase().split(':')[0].replace(/^www\./, '');
  if (!normalized.endsWith('.rounakneema.in')) return null;
  const slug = normalized.slice(0, -'.rounakneema.in'.length);
  const key = slug === 'axiom-os' ? 'axiomos' : slug;
  return Object.prototype.hasOwnProperty.call(productCopy, key) ? key as ProductSlug : null;
}
export const engineeringPaths: Record<ProductSlug, [string,string][]> = {
  revealr: [['Architecture','architecture'],['Benchmarks and methodology','benchmarks'],['Security model','security'],['CLI documentation','docs'],['Changelog','changelog']],
  metromind: [['Architecture','architecture']],
  osa: [['Architecture','architecture'],['Design decisions','decisions'],['Documentation','docs']],
  sortmail: [['Architecture','architecture'],['Design decisions','decisions'],['Documentation','docs']],
  pipelineforge: [['Architecture','architecture'],['Design decisions','decisions'],['Documentation','docs']],
  devcontext: [['Architecture','architecture'],['Design decisions','decisions'],['Documentation','docs']],
  axiomos: [['Architecture','architecture'],['Design decisions','decisions'],['Documentation','docs']],
  dizzy: [['Architecture notes','architecture'],['Design decisions','decisions'],['Documentation','docs']],
};
export function productOrigin(slug: ProductSlug) { return `https://${slug}.rounakneema.in`; }
