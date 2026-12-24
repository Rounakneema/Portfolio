// Project guides intentionally do not live in the technical journal's post store.
export const guideCopy = {
  "edit-existing-design-with-ai": {
    "sections": [
      [
        "Define what a successful edit leaves unchanged",
        "If the team approved the checkout screen and asks for one label to change, you don't need a new mockup. You need to verify that the requested label changed and that the parts already approved still match the original."
      ],
      [
        "Give the editor a change and a boundary",
        "Take a checkout screen and ask: “Change ‘Continue’ to ‘Review order’. Keep the button component and layout. Leave the order summary alone.” Judge the editing result against each constraint separately. A polished result still fails this brief if it changes the order summary or swaps out the approved button."
      ],
      [
        "Know when you actually need a prototype",
        "If the team needs to click through an entirely new checkout flow, an interactive prototype may be the right output. Figma describes Make as a way to turn prompts and designs into web apps or functional prototypes. For a revision to approved work, ask to review before and after side by side. Check that reusable components and their variants survive, and that typography and the rest of the frame remain as specified."
      ],
      [
        "Check the one component and the rest of the layout",
        "After the edit, inspect the target property and unchanged siblings. For a one-component change, check its instance identity, variant, typography, spacing, and position at the original viewport. A design that looks polished but has changed unrelated colors or replaced approved layers is not the requested revision."
      ],
      [
        "Review the diff before applying it",
        "Compare the proposed screen to the original and ask what changed. Prefer a workflow that shows the difference, lets you reject it, and preserves the approved baseline. If you rely on undo or version history, verify a round trip before trusting the tool with a production design."
      ],
      [
        "Where Dizzy is headed",
        "Dizzy is being built as a standalone design editor starting with targeted revisions to existing dashboards by voice or text. The goal is to show the requested change and protect the parts of the design you named. Editable Figma interchange is a goal, not a confirmed release feature. This example is an acceptance test, not a benchmark or a live demo."
      ]
    ],
    "sources": [
      [
        "Figma’s guide to Make",
        "https://help.figma.com/hc/en-us/articles/31304412302231-Explore-Figma-Make"
      ]
    ],
    "cta": "/#waitlist",
    "ctaText": "Join the free waitlist"
  },
  "choose-ai-ui-design-editor": {
    "sections": [
      [
        "Choose the output before choosing the tool",
        "A website mockup, a clickable prototype, an editable layer-based design, and a working web application solve different problems. A founder exploring a SaaS dashboard may need a quick wireframe; a designer refining an approved app interface needs control of individual components; an engineer shipping an app needs actual code and integration tests. Don't compare tools by the prettiest initial image alone."
      ],
      [
        "Test a standalone AI design canvas",
        "Start with two connected product screens and a reused button component. Change one label, then inspect the second screen. Can you still select and edit the individual layers? Do the original constraints and shared styles survive? Is it clear which frame and object the assistant is acting on? These are more useful criteria than a generic claim about project context memory."
      ],
      [
        "Evaluate speed after the first generation",
        "Time three tasks separately: create a low-fidelity wireframe, refine it into an approved mockup, and change one approved component after a stakeholder review. Include the time spent undoing unrelated edits and correcting inconsistent typography. The fastest initial UI generator may not be the fastest tool for ongoing iterations."
      ],
      [
        "Check code and design handoff separately",
        "An export to editable layers is different from exporting HTML or React. Open the exported file, inspect text, spacing and component structure, and make a small edit. Test code output by building it, checking accessibility, and reviewing changes in Git. Ask whether the tool supports the artifact that your team actually needs."
      ],
      [
        "Where Dizzy fits",
        "Dizzy is a standalone AI design editor in development, starting with targeted revisions to existing dashboards by voice or text. The goal is to preserve approved design context, review the change and keep the result editable. Its planned workflow centers on a reviewable proposed edit and protected design context. Join the free waitlist if this workflow matters to you; do not treat the concept as an available free UI generator, a fastest-tool benchmark, or verified code/Figma export."
      ]
    ],
    "sources": [],
    "cta": "/#waitlist",
    "ctaText": "Join the free waitlist"
  },
  "voice-and-text-ui-design": {
    "sections": [
      [
        "Voice is an input method, not a substitute for control",
        "A spoken brief can be useful during a design review or when you want to make a small adjustment without switching tools. But hands-free input does not remove the need to confirm which element you selected or check the text the system understood. Use speech or typing depending on your environment and the complexity of the change."
      ],
      [
        "Use a three-part prompt",
        "Name the screen or selected component, state the exact change, and identify the protected context. Try: “In the dashboard header, rename Revenue to Net revenue. Keep the existing type style, spacing, chart and navigation.” Use the same wording when typing to keep the request reproducible."
      ],
      [
        "Handle unclear commands before applying changes",
        "A command like “make this tighter” could refer to the padding, line height, column gap, or container width. Ask the assistant to clarify the intended target. If a name is transcribed incorrectly, correct the draft before generating an edit. A visible transcript and a reviewable proposal make this workflow easier to verify."
      ],
      [
        "Move from proposal to acceptance",
        "Read the proposed change, compare it with the original design, and reject unexpected changes before they reach the approved version. If a tool supports undo or version history, verify that an undo restores the previous state. Voice and text should lead to the same review process."
      ],
      [
        "Dizzy’s planned conversational workflow",
        "Dizzy is in development as a standalone editable canvas, starting with spoken or typed revisions to existing dashboards. It aims to make specific changes rather than turn spoken commands into an unreviewed redesign. The public site shows a concept and invites early-access interest; an operational hands-free editor has not been released."
      ]
    ],
    "sources": [],
    "cta": "/#waitlist",
    "ctaText": "Join the free waitlist"
  },
  "ai-ui-design-tools-comparison": {
    "sections": [
      [
        "Figma Make vs Google Stitch vs Dizzy",
        "Figma Make is documented as a prompt-driven way to turn ideas and existing designs into interactive apps, including direct preview and code edits. Google Stitch supports exploration, multi-screen prototyping, voice interaction, design-system context and handoff. Dizzy starts with targeted dashboard revisions by voice or text inside an intended standalone editor; the evaluation is editable output, preservation and explicit review. Dizzy remains pre-launch; this comparison is about documented workflows, not measured superiority."
      ],
      [
        "Flowstep, UXMagic, Uizard and UX Pilot",
        "Flowstep documents generating and refining screens on its canvas and exporting to Figma or code. UXMagic describes editable screens, project-level theme tokens, and Figma and code export. Uizard's Autodesigner supports component-level prompt edits and editable prototypes. UX Pilot offers generated wireframes and screens, design-system support, and Figma/code handoff. These tools already address parts of the iterative workflow, so test the actual preservation of your chosen components rather than assuming any competitor always regenerates an entire screen."
      ],
      [
        "v0, Lovable, Bolt and Framer AI",
        "v0 focuses on prompting to build and refine interfaces and deployable applications. Lovable and Bolt are natural-language application builders, with code and application delivery as key outputs. Framer combines AI-assisted website design with an editable canvas and publishing. If you need a live website or a functioning application, evaluate those workflows directly. If you need only a design revision before coding, check whether the tool maintains an editable artifact suitable for your handoff."
      ],
      [
        "Run the same test in every candidate",
        "Use two approved screens that share components and design tokens. Ask to rename one label, change one chart color and move one explicitly selected section, as separate requests. Review the diff after each step, inspect whether protected content remains intact, and record the time for manual cleanup. Export and re-open the result if interchange matters. This is a test protocol, not a claim that any tool has passed or failed it."
      ],
      [
        "Which alternative should you choose?",
        "Choose a UI generation tool for exploring multiple directions; a design canvas for editing approved layouts; or an application builder when working code is the deliverable. Dizzy intends to serve the second workflow, without requiring Figma as its primary workspace. Its promised native editing and optional editable interchange still require qualification. There is no independent basis yet to rank Dizzy the best or fastest of these products."
      ]
    ],
    "sources": [
      [
        "Figma Make documentation",
        "https://help.figma.com/hc/en-us/articles/31304412302231-Explore-Figma-Make"
      ],
      [
        "Google Stitch overview",
        "https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/"
      ],
      [
        "Flowstep introduction",
        "https://flowstep.ai/docs/introduction"
      ],
      [
        "UXMagic documentation",
        "https://app.uxmagic.ai/help/getting-started/what-is-uxmagic"
      ],
      [
        "Uizard Autodesigner",
        "https://uizard.io/autodesigner/"
      ],
      [
        "UX Pilot features",
        "https://uxpilot.ai/features"
      ],
      [
        "v0 documentation",
        "https://v0.app/docs"
      ],
      [
        "Lovable documentation",
        "https://docs.lovable.dev/introduction/welcome"
      ],
      [
        "Bolt introduction",
        "https://support.bolt.new/get-started/intro-bolt"
      ],
      [
        "Framer AI",
        "https://www.framer.com/ai/"
      ]
    ],
    "cta": "/#waitlist",
    "ctaText": "Join the free waitlist"
  },
  "rapid-ui-iteration-product-teams": {
    "sections": [
      [
        "Designers: spend less time fixing approved work",
        "Keep a baseline of the approved frame. If your reviewer wants a shorter headline or smaller icon, define the exact object and permitted change, then compare the proposal with the baseline. Measure whether this saves time after accounting for any manual corrections."
      ],
      [
        "Founders: find the right fidelity for an MVP",
        "For a new idea, sketch a low-fidelity dashboard with the important user actions before polishing it. For a pitch, revise the existing UI mockup rather than rebuilding it just to change a chart or headline. A working product is a different deliverable; don't confuse a convincing mockup with tested functionality."
      ],
      [
        "Product managers: turn sprint feedback into an actionable brief",
        "Record the screen, feedback, acceptance criteria, and unchanged elements. For example: “In onboarding step three, change the CTA to Verify email; preserve the navigation, illustration and spacing.” Bring a before-and-after mockup to design review so the team can approve the change, not rediscover the original intent."
      ],
      [
        "Design engineers: make handoff testable",
        "Identify affected components and responsive constraints, then check the change at mobile and desktop widths. When code is the next step, include a description of the design delta and confirm token usage before migrating it. Avoid promising production-ready code when your tool only produces design layers."
      ],
      [
        "Where Dizzy is headed",
        "Dizzy is in development as an editable AI canvas starting with dashboard revisions by voice or text. Its free waitlist is for early-access updates, not immediate access to a collaborative production editor. Try the before-and-after illustration on the homepage to understand the planned interaction."
      ]
    ],
    "sources": [],
    "cta": "/#waitlist",
    "ctaText": "Join the free waitlist"
  },
  "design-system-aware-ai-ui-editing": {
    "sections": [
      [
        "Protect design rules, not just the appearance",
        "Two buttons can look identical while only one is tied to the team’s shared component. A design-system-aware edit must account for both visual changes and structural relationships. Make explicit which component instances, variants and token bindings are part of the approved design."
      ],
      [
        "Define the edit scope in terms of the system",
        "For a dashboard change, specify the exact frame, object and permitted property. For example: “Apply the approved warm slate chart color to the growth chart only. Keep text styles, layout constraints, spacing tokens, and navigation component instances.” Avoid vague requests that inadvertently authorize changes to a shared master or global theme."
      ],
      [
        "Verify across screens and states",
        "Test at least two frames using the same component. Inspect whether token references still point at the right variable, whether the variant selection is unchanged, and whether the requested revision has unexpectedly propagated. Check mobile and desktop frames separately when the layout depends on responsive constraints."
      ],
      [
        "Review, reject, and hand off",
        "Use a before-and-after comparison to identify changed properties and inspect protected items. A visual comparison catches obvious drift; native layer structure and variable bindings need additional checks. Reopen exported artifacts before relying on Figma import or code handoff."
      ],
      [
        "Dizzy's design system direction",
        "Starting with existing dashboards, Dizzy aims to preserve layout, brand styles, components and design context while proposing localized edits. It is still in development; the full professional editor, native identity preservation, and editable Figma interoperability have not yet been independently qualified. This is a candidate validation checklist, not a feature guarantee."
      ]
    ],
    "sources": [],
    "cta": "/#waitlist",
    "ctaText": "Join the free waitlist"
  },
  "semantic-ui-diff-review": {
    "sections": [
      [
        "What a semantic UI diff measures",
        "A pixel diff tells you whether two rendered images differ. A semantic diff describes which document objects and properties changed: text content, fills, positions, hierarchy, component references and styles. A reviewable editor can combine both approaches because a visually identical result may still have altered the underlying design structure."
      ],
      [
        "Why changes should be scoped to document objects",
        "In a structured design editor, an AI request can be represented as a candidate operation against a selected frame or node. Conceptually this resembles editing a document tree or AST rather than replacing a screenshot. A stable object identity is essential when validating a revision, and component-instance regeneration can complicate the comparison."
      ],
      [
        "Keep proposal and accepted document separate",
        "An editor should evaluate proposed edits on a candidate revision and compare it against the approved base. A reject action must leave the base unchanged. An accept action should bind to the exact reviewed candidate, not a later regenerated result. Undo and version history should be tested against the actual document, not just a thumbnail."
      ],
      [
        "A compact validation fixture",
        "Create two frames with a shared master component, local overrides, a text node, design variables and an image. Request a localized change and check the intended object, untouched siblings, protected world positions, component bindings, and render output. Reopen the accepted native file and verify the result. Repeat the test for reject, undo and redo."
      ],
      [
        "Dizzy’s research direction",
        "The intended editor accepts voice or text and aims for targeted, reviewable edits. The engineering work is still in development, including qualification of native object identity and editable export. This guide describes evaluation principles and acceptance criteria, not an assertion that the production editor already implements them."
      ]
    ],
    "sources": [],
    "cta": "/#waitlist",
    "ctaText": "Join the free waitlist"
  },
  "github-project-interview-prep": {
    "sections": [
      [
        "Pick one flow, not your whole stack",
        "Choose a flow you can explain end to end, such as creating a booking or deploying a service. Identify where the work starts, what changes, and which test or log you can use to show the outcome. Bring one example rather than a list of libraries."
      ],
      [
        "What DevContext is for",
        "DevContext is designed to turn a repository into a project-specific interview prep guide. Use it to find decisions worth discussing and questions to rehearse. Read the linked files yourself before treating a generated explanation as true."
      ],
      [
        "Ask questions that force you back to the code",
        "Start with “Where does this request enter?” Then ask “What goes wrong if the second operation fails?” and “Which test would catch it?” Look up the answer in the repo, close the report, and explain it in your own words."
      ],
      [
        "When a regular code assistant is enough",
        "GitHub Copilot can answer questions about a repository. If you only need to find a handler or understand a file, start there. Use the DevContext workflow when you want to turn those findings into a practice session built around what you personally did and can defend."
      ]
    ],
    "sources": [
      [
        "GitHub: Using Copilot to explore a codebase",
        "https://docs.github.com/en/copilot/tutorials/explore-a-codebase"
      ]
    ],
    "cta": "/",
    "ctaText": "Explore DevContext"
  },
  "email-triage-vs-gmail-filters": {
    "sections": [
      [
        "Keep the filters that already work",
        "A recurring receipt or newsletter is usually a matching problem. Gmail filters can label or archive incoming messages automatically. A rule is easy to explain and cheap to maintain when the sender or subject reliably tells you what the message is."
      ],
      [
        "Reserve triage for threads that need reading",
        "A customer can ask for an updated quote near the end of an otherwise routine reply. A sender-based rule won’t tell you what changed. SortMail explores a review-first workflow: surface the request, the proposed deadline, and what may need a response."
      ],
      [
        "Use one thread as a test",
        "Take a non-sensitive thread with an old date and a later correction. Write down the current deadline, who owes the next step, and the line that supports each. A summary that picks the old date or assigns the action to the wrong person hasn’t saved you time."
      ],
      [
        "Keep decisions with the reader",
        "Open the original message before sending a suggested response or relying on an extracted deadline. SortMail is a project showcase; the examples here explain the intended workflow, not a verified service-level or inbox automation guarantee."
      ]
    ],
    "sources": [
      [
        "Gmail Help: Create rules to filter emails",
        "https://support.google.com/mail/answer/6579?hl=en"
      ]
    ],
    "cta": "/",
    "ctaText": "Explore SortMail"
  },
  "local-first-focus-assistant": {
    "sections": [
      [
        "The useful moment is when you get interrupted",
        "After a call, you may remember the project but not the next action. A timer tells you how long you worked. A focus assistant should help you find your place and leave you in charge of what it can see."
      ],
      [
        "What AXIOM OS explores",
        "AXIOM OS is a concept for a desktop companion that relates work activity to goals and helps you return to the task. Local-first is a design direction, not a blanket guarantee about deployed data handling or power consumption."
      ],
      [
        "A refocus workflow worth testing",
        "Choose one project goal and write a next action before a meeting. After the interruption, ask whether the assistant can surface that next action without opening unrelated files. Then check whether you can turn the assistance off or remove its context."
      ],
      [
        "When a timer is enough",
        "If the problem is remembering to take breaks, use a timer. If the problem is recovering decisions and next steps, test whether the extra context actually saves time. Ask what stays local, what gets sent out, and what you can delete before trusting any tool with work data."
      ]
    ],
    "sources": [],
    "cta": "/",
    "ctaText": "Explore AXIOM OS"
  },
  "offline-log-review": {
    "sections": [
      [
        "Choose for the environment, not the feature list",
        "An isolated system may not allow you to ship raw logs to a hosted service. Start with the policy and the question you want to answer. For a narrow review of a local export, you may not need a continuously running central platform."
      ],
      [
        "Where OSA fits",
        "OSA is a prototype for reviewing logs locally and flagging unusual patterns for human review. It’s intended to narrow down what an analyst reads first. An anomaly is a candidate to investigate, not proof that something went wrong."
      ],
      [
        "Use a small fixture first",
        "Try the workflow on an approved synthetic export with normal events, one expected spike, and one unusual sample. Check that the resulting view helps you locate the original events and that any sensitive fields you expect to leave out are absent."
      ],
      [
        "Where it stops",
        "If you need long-term retention, organization-wide alerting, or audit-ready access controls, evaluate a managed internal platform against those requirements. Don’t treat a local review tool as a substitute for them."
      ]
    ],
    "sources": [],
    "cta": "/",
    "ctaText": "Explore OSA"
  },
  "network-inventory-change-tracking": {
    "sections": [
      [
        "Inventory is a recurring question",
        "Once you know what your team operates, the useful question becomes what changed. A spreadsheet can record assets, but the next reviewer needs to see what’s new, what’s gone, and what merely changed names or addresses."
      ],
      [
        "Where Revealr fits",
        "Revealr is a network inventory prototype for environments you own or are authorized to manage. Its showcase emphasizes saved results and comparison over time. It isn’t a managed monitoring service or proof that an inventory covers every asset."
      ],
      [
        "What a useful handoff looks like",
        "Compare two approved snapshots and document one meaningful difference. Add an owner, the expected change or ticket if one exists, and a next action if it doesn’t. Separate a confirmed inventory change from an item that still needs human verification."
      ],
      [
        "When you need a different tool",
        "If you need corporate asset lifecycle management, purchase records, ownership approval, or alerting across sites, use a platform built for that job. Keep the inventory prototype focused on making changes easier to review in a controlled environment."
      ]
    ],
    "sources": [],
    "cta": "/",
    "ctaText": "Explore Revealr"
  }
} as const;
