export type HubSection = 'features' | 'compare' | 'use-cases' | 'docs';
export type HubPage = {
  section: HubSection; slug: string; title: string; seo: string; description: string;
  sections: [string, string][]; links: string[];
  comparison?: { name: string; source: string; rows: [string, string, string][] };
};
export const dizzyHub: HubPage[] = [
  {
    "section": "features",
    "slug": "voice-ui-editing",
    "title": "Voice and text UI editing",
    "seo": "Voice & Text UI Editing | Dizzy",
    "description": "Describe a targeted change to an existing dashboard by voice or text. Dizzy’s planned standalone workflow reviews the edit against the approved design.",
    "sections": [
      [
        "Select the exact design target",
        "Start from the active frame or selected layer instead of asking to recreate a website or app screen. A voice or typed request should resolve to a precise target."
      ],
      [
        "Describe a change and a boundary",
        "“Rename the checkout button to Review order. Keep its component, text style and spacing.” The intended result is a localized change, not a new screen."
      ],
      [
        "Review before accepting",
        "Voice recognition can misunderstand a component name. A readable proposal should identify the target and intended property change so you can correct or reject it."
      ]
    ],
    "links": [
      "/blog/voice-and-text-ui-design",
      "/features/diff-review",
      "/use-cases/product-teams"
    ]
  },
  {
    "section": "features",
    "slug": "diff-review",
    "title": "Review AI UI changes before applying them",
    "seo": "AI UI Design Diff Review | Dizzy",
    "description": "Dizzy is developing an AI design workflow that compares a proposed edit with the original before you accept and continue editing.",
    "sections": [
      [
        "What a review should reveal",
        "A useful comparison identifies which layers and properties changed, including moved elements, text content and fills. It should also show the protected parts of the frame."
      ],
      [
        "A before-and-after example",
        "Request a warm slate chart color on an approved dashboard. Compare the original and proposal: the chart color changes while its data, height, surrounding layout and type remain the same. See the homepage concept for the intended interaction."
      ],
      [
        "Acceptance criteria",
        "A rejected edit should leave the approved document untouched. An accepted edit should match the candidate you reviewed. Undo and reopening the native file are separate qualification checks, not released guarantees."
      ]
    ],
    "links": [
      "/docs/ast-ui-diffing",
      "/blog/edit-existing-design-with-ai",
      "/features/design-system-memory"
    ]
  },
  {
    "section": "features",
    "slug": "design-system-memory",
    "title": "Design system-aware AI revisions",
    "seo": "Design System-Aware AI Editor | Dizzy",
    "description": "Explore the intended workflow for AI edits that respect project context, typography, color tokens, components and layout in Dizzy.",
    "sections": [
      [
        "Keep the design system in scope",
        "An editor should distinguish token bindings, local overrides and shared components. Two identical-looking buttons can have different relationships to a reusable component."
      ],
      [
        "Change a local property without changing the theme",
        "If the request targets one instance, preserve the component definition and other instances. An intended global design-token change must be named explicitly and reviewed across affected frames."
      ],
      [
        "What project context should remember",
        "Track the approved project, selection, design decisions and protection boundaries. It is not enough to recall a chat message if the current design has changed since it was given."
      ]
    ],
    "links": [
      "/docs/project-context-memory",
      "/blog/design-system-aware-ai-ui-editing",
      "/use-cases/design-systems"
    ]
  },
  {
    "section": "compare",
    "slug": "figma-make-alternative",
    "title": "Figma Make alternative for revising existing UI",
    "seo": "Figma Make Alternative for UI Edits | Dizzy",
    "description": "Compare Figma Make’s interactive app workflow with Dizzy’s planned standalone editor for small, reviewable revisions to existing UI.",
    "sections": [
      [
        "When Figma Make fits",
        "Figma Make supports prompt-based interactive apps and prototypes, existing design context, direct preview edits, and code review. Choose it when the next deliverable must behave like an app."
      ],
      [
        "When a revision-first design canvas fits",
        "If checkout already has approved typography and components, your next artifact may simply be an editable design. Dizzy is being developed for exactly that job: propose a bounded edit and review the difference before acceptance."
      ],
      [
        "Test both using the same brief",
        "Change a button label and preserve the connected component and sidebar. Check the actual output format, whether you can keep editing the underlying layers, and the time spent correcting unexpected changes. Neither product is independently benchmarked here."
      ]
    ],
    "links": [
      "/blog/edit-existing-design-with-ai",
      "/features/diff-review",
      "/blog/ai-ui-design-tools-comparison"
    ],
    "comparison": {
      "name": "Figma Make",
      "source": "https://help.figma.com/hc/en-us/articles/31304412302231-Explore-Figma-Make",
      "rows": [
        [
          "Primary workflow",
          "Interactive apps and functional prototypes",
          "Targeted dashboard revisions in a standalone editor (planned)"
        ],
        [
          "Voice input",
          "Dictation documented in file creation guide",
          "Voice and text (planned)"
        ],
        [
          "Review",
          "Preview edits and code changes",
          "Document proposal and protected design review (planned)"
        ],
        [
          "Design system",
          "Can use existing design resources",
          "Preserve selected component and token context (goal)"
        ]
      ]
    }
  },
  {
    "section": "compare",
    "slug": "google-stitch-vs-dizzy",
    "title": "Google Stitch vs Dizzy for targeted UI editing",
    "seo": "Google Stitch vs Dizzy: AI UI Design & Editing Compared",
    "description": "Google Stitch supports design exploration and handoff; Dizzy is developing targeted voice and text revisions to existing dashboards with editable output and preservation as goals.",
    "sections": [
      [
        "Google Stitch: explore, create, iterate and hand off",
        "Google describes Stitch as an AI design canvas that accepts text, voice, images and code, supports connected screens and prototypes, and carries design rules through DESIGN.md. Google has documented Figma and HTML/CSS export, MCP tools, AI Studio sharing and Antigravity integration. Use it to explore ideas, refine designs and prepare the next handoff."
      ],
      [
        "Dizzy’s revision-first design approach",
        "Dizzy is built around the revision stage of the UI prompt workflow: after a dashboard direction is approved, specify the change and what must stay, review the proposed edit, then continue with an editable design. This is the initial use case for a broader standalone professional editor. Unlike a generation-first brief, the initial evaluation checks both the requested delta and the properties you asked to keep."
      ],
      [
        "A practical side-by-side test",
        "Use a multi-screen fixture with shared navigation. Ask to revise one chart color, inspect the protected layers on each screen, and record the handoff format and corrections. Do not assume that either tool always regenerates or always preserves every object."
      ],
      ["A reproducible editing benchmark", "Start with two dashboard frames sharing a navigation component. Request a chart fill change on the first frame only. Record changed and unchanged layer properties, component bindings, token references, undo behavior, native reopen behavior and time spent correcting the output. No head-to-head results have been published here."],
      ["Developer handoff and Figma interoperability", "Check whether the output retains editable text, layout constraints, reusable components and design tokens. Verify the actual export and import workflow in the destination tool. Dizzy’s optional editable Figma interchange remains unqualified."],
      ["Availability and pricing", "Evaluate usability and flow, not just visually polished screens. Google has described Stitch as experimental; check current access limits and terms rather than assuming permanent free pricing. Dizzy has a free waitlist; editor pricing and availability are not announced."]
    ],
    "links": [
      "/features/voice-ui-editing",
      "/features/design-system-memory",
      "/features/diff-review",
      "/blog/ai-ui-design-tools-comparison",
      "/use-cases/product-teams"
    ],
    "comparison": {
      "name": "Google Stitch",
      "source": "https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/",
      "rows": [
        [
          "Primary workflow",
          "AI design canvas for exploration, refinement, prototyping and handoff",
          "Targeted dashboard revisions in a standalone editor (planned)"
        ],
        [
          "Natural language",
          "Text and voice; images and code as design context",
          "Voice and text (planned)"
        ],
        [
          "Review",
          "Evaluate actual output against your brief",
          "Explicit proposal comparison (planned)"
        ],
        [
          "Design system",
          "Design-system tooling including DESIGN.md; verify retention in your fixture",
          "Protected layout and token context (goal)"
        ],
        ["Existing design edits", "Test the same approved design fixture", "Bounded changes to selected layers"],
        ["Multi-screen consistency", "Measure shared navigation and component changes", "Explicit scope and protected context"],
        ["Developer handoff", "Documented Figma, HTML/CSS, MCP, AI Studio and Antigravity paths; verify current availability", "Editable design output; interoperability pending"],
        ["Availability", "See official Stitch access terms", "Free early-access waitlist"]
      ]
    }
  },
  {
    "section": "compare",
    "slug": "v0-for-designers",
    "title": "v0 alternative for design before coding",
    "seo": "v0 Alternative for Designers | Dizzy",
    "description": "Compare v0’s app-building workflow with Dizzy’s planned editable design canvas for product designers who want to refine UI before code handoff.",
    "sections": [
      [
        "When v0 is the right tool",
        "Vercel’s v0 supports prompt-based development of live prototypes, code changes and deployed applications. Choose it when working web code and behavior are part of the deliverable."
      ],
      [
        "When design should stay a design",
        "An approved editable mockup can be the correct artifact when the team is discussing the layout before development. Dizzy is developing an editor centered on precise design changes, not production app generation."
      ],
      [
        "Review different handoff requirements",
        "For v0, run and review the generated code, responsiveness and accessibility. For an editable UI tool, inspect text, constraints, reusable components and the export format. Dizzy’s optional Figma interchange is not yet independently qualified."
      ]
    ],
    "links": [
      "/blog/choose-ai-ui-design-editor",
      "/features/diff-review",
      "/use-cases/solo-founders"
    ],
    "comparison": {
      "name": "v0",
      "source": "https://v0.app/docs",
      "rows": [
        [
          "Primary output",
          "Working UI and app code",
          "Editable design document (goal)"
        ],
        [
          "Input",
          "Natural-language prompts",
          "Voice and text (planned)"
        ],
        [
          "Review",
          "Inspect app/code changes and pull requests",
          "Native design proposal comparison (planned)"
        ],
        [
          "Handoff",
          "Code and deployable projects",
          "Optional editable interchange (unverified)"
        ]
      ]
    }
  },
  {
    "section": "use-cases",
    "slug": "product-teams",
    "title": "AI UI revisions for product teams",
    "seo": "AI UI Revisions for Product Teams | Dizzy",
    "description": "A workflow for turning sprint feedback into targeted UI edits that designers and product managers can review before accepting.",
    "sections": [
      [
        "Translate feedback into a change request",
        "Write the screen, requested revision and acceptance boundaries. “Move Billing to Settings; keep approved typography, action buttons and the sidebar.”"
      ],
      [
        "Separate the changed artifact from the decision",
        "Use a proposed edit for discussion, not as a final product decision. Designers need to inspect affected component relationships and product managers need to confirm that the flow still meets the requirement."
      ],
      [
        "Hand off only the approved delta",
        "Summarize the changed object and behavior, verify unaffected screens, and pass the approved design to implementation. Dizzy aims to support this workflow; team collaboration is not a qualified release feature."
      ]
    ],
    "links": [
      "/features/diff-review",
      "/blog/rapid-ui-iteration-product-teams",
      "/use-cases/design-systems"
    ]
  },
  {
    "section": "use-cases",
    "slug": "solo-founders",
    "title": "Rapid UI design for solo founders",
    "seo": "AI UI Design for Solo Founders | Dizzy",
    "description": "Plan a SaaS dashboard, app screen or pitch-ready mockup, then refine the existing design through specific and reviewable changes.",
    "sections": [
      [
        "Get the product flow right first",
        "Outline the user’s main action and sketch a low-fidelity wireframe. Avoid polishing screens before you know which task the MVP must solve."
      ],
      [
        "Revise one approved part at a time",
        "Once the dashboard direction is chosen, ask for the specific change: a shorter heading, different chart color or updated CTA. Keep the data, navigation and spacing unchanged unless they are part of the brief."
      ],
      [
        "Know when to move to an app builder",
        "A pitch-ready mockup is not working software. Once you need authentication, real data or deployment, choose a suitable implementation workflow and test it. Dizzy is being developed for the editable design stage."
      ]
    ],
    "links": [
      "/blog/choose-ai-ui-design-editor",
      "/compare/v0-for-designers",
      "/features/voice-ui-editing"
    ]
  },
  {
    "section": "use-cases",
    "slug": "design-systems",
    "title": "AI UI editing for design systems teams",
    "seo": "AI Editing for Design Systems | Dizzy",
    "description": "Evaluate token-aware UI editing, instance consistency and protected layout with a design system test fixture.",
    "sections": [
      [
        "Start with two screens and a shared component",
        "Create a button with two variants, a token-bound fill and a typography style. Use its instances in separate frames. This makes unwanted cross-screen changes measurable."
      ],
      [
        "Request a local change and a global change separately",
        "Change the label on one instance first. Then, if desired, update a shared token. Evaluate each against its own scope so unauthorized propagation does not look like a successful edit."
      ],
      [
        "Check editable structure before handoff",
        "Inspect bindings, constraints, instances and overrides in the accepted native document. Reopen any interchange output and inspect it again. Dizzy’s design system preservation and export remain development goals."
      ]
    ],
    "links": [
      "/features/design-system-memory",
      "/docs/project-context-memory",
      "/blog/design-system-aware-ai-ui-editing"
    ]
  },
  {
    "section": "docs",
    "slug": "ast-ui-diffing",
    "title": "AST-style UI operations and semantic diffing",
    "seo": "Semantic UI Diffing Architecture | Dizzy",
    "description": "Engineering notes for evaluating structured UI edits, protected object identity, render comparison and transactional acceptance in Dizzy.",
    "sections": [
      [
        "A typed operation rather than a screenshot replacement",
        "A candidate edit can be modeled against a native document tree with a target object and expected revision. The design should resolve input into an explicit property operation, for example changing a selected chart fill."
      ],
      [
        "Validate the candidate against the approved base",
        "Check the revision, target identity, permitted fields, and protected object relationships. A renderer-level pixel comparison adds evidence, but cannot alone establish preservation of native component identities and token bindings."
      ],
      [
        "Acceptance, rejection and recovery",
        "Bind acceptance to the candidate that was reviewed. Keep the base immutable on rejection, guard stale proposals, and test a serialize-reopen round trip. Native object identity remains an open qualification risk in Dizzy’s development."
      ]
    ],
    "links": [
      "/features/diff-review",
      "/blog/semantic-ui-diff-review",
      "/architecture"
    ]
  },
  {
    "section": "docs",
    "slug": "project-context-memory",
    "title": "Project context and protected design memory",
    "seo": "Project Context Memory Architecture | Dizzy",
    "description": "Engineering design goals for context-aware AI edits, revision-scoped protection boundaries, and component or token references.",
    "sections": [
      [
        "Project context must be revision-scoped",
        "The intended context is derived from the current native document and explicit constraints, not solely from chat history. If the design revision changes, refresh the context and reject stale edit proposals."
      ],
      [
        "Separate references from preferences",
        "Native component and variable references identify document relationships. Brand preferences express desired behavior. They should not silently grant an AI operation permission to mutate unrelated objects."
      ],
      [
        "Qualify context handling over time",
        "Test multiple accepted and rejected edits, undo/redo, and native save/reopen. Check that protections still hold after session recovery. Project memory and reliable identity are research and qualification goals, not a verified production service."
      ]
    ],
    "links": [
      "/features/design-system-memory",
      "/use-cases/design-systems",
      "/blog/semantic-ui-diff-review"
    ]
  }
];
export const hubGroups = {
  features: 'Dizzy features and planned workflows',
  compare: 'Compare AI UI design workflows',
  'use-cases': 'Dizzy use cases',
  docs: 'Engineering deep dives',
} as const;
export const hubPath = (page: HubPage) => '/' + page.section + '/' + page.slug;
export const hubPagesFor = (section: HubSection) => dizzyHub.filter(page => page.section === section);
export const hubPageFor = (section: HubSection, slug: string) => dizzyHub.find(page => page.section === section && page.slug === slug);
