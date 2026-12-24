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
    "title": "Create and edit designs by voice or text",
    "seo": "Voice & Text AI Design | Dizzy",
    "description": "Explore AI design creation and precise element editing through natural language across interfaces, graphics, slides and brands.",
    "sections": [
      [
        "Start from a blank canvas or existing design",
        "Describe a complete website, poster or presentation, or select one object in existing work. A broad generation prompt and a bounded edit require different permissions."
      ],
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
    "title": "Review AI design changes before applying them",
    "seo": "AI Design Diff Review | Dizzy",
    "description": "Review proposed element, layout and style changes across editable designs before accepting them.",
    "sections": [
      [
        "Create freely, revise precisely",
        "A new composition may change many objects; a local revision should affect only the requested scope. This distinction applies to UI screens, posters, slides and brand assets."
      ],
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
    "title": "AI design with reusable brand and design context",
    "seo": "Brand & Design System-Aware AI | Dizzy",
    "description": "Explore shared typography, visual styles, components and tokens across UI, graphics, presentations and brand assets.",
    "sections": [
      [
        "One brand across many formats",
        "The intended workspace should carry the same design rules from a website to its pitch deck and launch poster, while allowing deliberate local changes."
      ],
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
    "title": "Figma Make vs Dizzy: AI design and app workflows",
    "seo": "Figma Make vs Dizzy | AI Design Workflows",
    "description": "Compare Figma Make's interactive app workflow with Dizzy's planned all-in-one editable design workspace and element-level AI.",
    "sections": [
      [
        "When Figma Make fits",
        "Figma Make supports prompt-based interactive apps and prototypes, existing design context, direct preview edits, and code review. Choose it when the next deliverable must behave like an app."
      ],
      [
        "Where Dizzy fits",
        "Dizzy plans to generate complete editable compositions from scratch, support professional canvas editing and refine individual objects by voice or text. It covers UI, graphics, presentations and branding; Figma Make's app workflow is a different deliverable, not a prerequisite."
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
          "Complete design creation and element-level editing across formats (planned)"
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
    "title": "Google Stitch vs Dizzy: AI UI design and editing",
    "seo": "Google Stitch vs Dizzy | AI UI Design Compared",
    "description": "Compare Stitch and Dizzy as AI UI design workspaces from idea to editable output, including element-level control and Dizzy’s broader design vision.",
    "sections": [
      [
        "Google Stitch: explore, create, iterate and hand off",
        "Google describes Stitch as an AI design canvas that accepts text, voice, images and code, supports connected screens and prototypes, and carries design rules through DESIGN.md. Google has documented Figma and HTML/CSS export, MCP tools, AI Studio sharing and Antigravity integration. Use it to explore ideas, refine designs and prepare the next handoff."
      ],
      [
        "Dizzy: design from scratch and refine every element",
        "Dizzy is being built as an all-in-one AI design workspace for the entire creative process, from a blank canvas and an idea to a finished design. The intended workflow combines professional manual design tools with AI that creates structured, individually editable elements and changes only the elements you ask it to change. In UI design, both tools address creation and iteration. Dizzy aims to make every applicable generated element independently editable and protect unrelated objects during scoped edits, across all four design domains. Test actual capabilities rather than assuming Stitch cannot edit individual elements."
      ],
      [
        "Compare an entire UI project",
        "Use the same brief to generate two connected screens from scratch, then request one chart fill change while keeping shared navigation. Compare design quality, editable layers, component references and handoff. No head-to-head benchmark has been published."
      ],
      [
        "A reproducible editing benchmark",
        "Start with two dashboard frames sharing a navigation component. Request a chart fill change on the first frame only. Record changed and unchanged layer properties, component bindings, token references, undo behavior, native reopen behavior and time spent correcting the output. No head-to-head results have been published here."
      ],
      [
        "Developer handoff and Figma interoperability",
        "Check whether the output retains editable text, layout constraints, reusable components and design tokens. Verify the actual export and import workflow in the destination tool. Dizzy’s optional editable Figma interchange remains unqualified."
      ],
      [
        "Availability and pricing",
        "Evaluate usability and flow, not just visually polished screens. Google has described Stitch as experimental; check current access limits and terms rather than assuming permanent free pricing. Dizzy has a free waitlist; editor pricing and availability are not announced."
      ]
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
          "All-in-one AI design canvas for creation, refinement and delivery (planned)"
        ],
        [
          "Design scope",
          "High-fidelity UI and interactive flows",
          "UI/UX, graphics, presentations and brand design (vision)"
        ],
        [
          "Element generation",
          "Evaluate generated structure and editability",
          "Structured, individually editable elements (goal)"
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
        [
          "Existing design edits",
          "Test the same approved design fixture",
          "Bounded changes to selected layers"
        ],
        [
          "Multi-screen consistency",
          "Measure shared navigation and component changes",
          "Explicit scope and protected context"
        ],
        [
          "Developer handoff",
          "Documented Figma, HTML/CSS, MCP, AI Studio and Antigravity paths; verify current availability",
          "Editable design output; interoperability pending"
        ],
        [
          "Availability",
          "See official Stitch access terms",
          "Free early-access waitlist"
        ]
      ]
    }
  },
  {
    "section": "compare",
    "slug": "v0-for-designers",
    "title": "v0 vs Dizzy: design creation and app development",
    "seo": "v0 vs Dizzy | Design and App Workflows",
    "description": "Compare v0’s application workflow with Dizzy’s planned all-in-one design canvas, from creation to editable design handoff.",
    "sections": [
      [
        "When v0 is the right tool",
        "Vercel’s v0 supports prompt-based development of live prototypes, code changes and deployed applications. Choose it when working web code and behavior are part of the deliverable."
      ],
      [
        "When the deliverable is design",
        "Dizzy aims to create and refine editable interfaces, graphics, decks and brand assets from scratch. Where code and deployed behavior are required, compare the actual implementation workflow separately."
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
    "title": "AI design from concept to handoff for product teams",
    "seo": "AI Design for Product Teams | Dizzy",
    "description": "Plan, create, refine and hand off interfaces, presentation decks and product launch assets in Dizzy’s intended workspace.",
    "sections": [
      [
        "Create the full product story",
        "An interface, launch poster and product presentation can share a brand. Dizzy aims to support creation and precise revisions within one editable workspace."
      ],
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
    "title": "All-in-one AI design for founders and creators",
    "seo": "AI Design for Founders & Creators | Dizzy",
    "description": "Explore creating product interfaces, pitch decks, posters and brand assets from one brief and refining each element.",
    "sections": [
      [
        "Build a full design package",
        "Start with a name, audience and product brief. Design a product interface, create a pitch deck and make matching launch graphics inside the intended workspace."
      ],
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
    "title": "AI design for brand and design system teams",
    "seo": "AI Design for Brand & Design Systems | Dizzy",
    "description": "Evaluate token-aware generation, component consistency, editable assets and protected changes across artboards and slides.",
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
    "title": "Structured design operations and semantic diffing",
    "seo": "Semantic Design Diffing Architecture | Dizzy",
    "description": "Engineering notes on native design trees, generation, scoped operations, identity, render comparison and transactional acceptance.",
    "sections": [
      [
        "Generate a document, not just an image",
        "The architecture aims to model text, shapes, images, groups, frames and component relationships as objects. AI generation produces a candidate document or operations; a scoped revision targets explicit properties."
      ],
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
    "title": "Project context and design memory across formats",
    "seo": "Design Context Memory Architecture | Dizzy",
    "description": "Engineering goals for project-wide assets, typography, tokens, native objects and revision-scoped protection across formats.",
    "sections": [
      [
        "Shared context, explicit scope",
        "The intended workspace associates a project with approved assets and rules across UI frames, posters and presentations. Local changes should not silently modify shared resources."
      ],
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
  },
  {
    "section": "features",
    "slug": "element-level-ai-design",
    "title": "Element-level AI generation and editing",
    "seo": "Element-Level AI Design & Editing | Dizzy",
    "description": "Dizzy’s planned core intelligence creates structured designs from prompts and lets you refine independently editable elements.",
    "sections": [
      [
        "Generate full compositions",
        "A prompt can describe a full app screen, launch poster, slide or brand layout. The intended output is a native design document with meaningful objects, rather than a single flattened composition."
      ],
      [
        "Edit the selected element",
        "Change one headline, chart color or image without silently changing the neighboring objects. Text, shapes, images and groups remain selectable where supported."
      ],
      [
        "Review and preserve",
        "Compare the proposed change against the original and inspect the exact scope. A raster image may remain a single image element; pixel-level reconstruction is not guaranteed."
      ],
      [
        "Qualification criteria",
        "Test creation, native editability, component identity, undo, reopen and export fidelity. The editor is pre-launch; these are engineering goals."
      ]
    ],
    "links": [
      "/features/diff-review",
      "/features/voice-ui-editing",
      "/docs/ast-ui-diffing"
    ]
  },
  {
    "section": "use-cases",
    "slug": "ui-ux-design",
    "title": "AI UI/UX design from idea to handoff",
    "seo": "AI UI/UX Design Workspace | Dizzy",
    "description": "Create and refine websites, apps, dashboards and prototypes with an editable canvas and element-level AI as the goal.",
    "sections": [
      [
        "Start from the product brief",
        "Describe your users, key actions and required screens. Generate or compose an initial flow, then inspect hierarchy and usability."
      ],
      [
        "Refine at component level",
        "Change a selected CTA, chart or layout while preserving component relationships and design tokens outside the request."
      ],
      [
        "Prepare for handoff",
        "Check responsive constraints, accessibility, native editability and the actual delivery format. UI creation and export are still in development."
      ]
    ],
    "links": [
      "/features/element-level-ai-design",
      "/features/design-system-memory",
      "/features/diff-review"
    ]
  },
  {
    "section": "use-cases",
    "slug": "graphic-design",
    "title": "AI poster and graphic design workspace",
    "seo": "AI Poster & Graphic Design Workspace | Dizzy",
    "description": "Explore creating posters, banners, social assets and campaign graphics from scratch, then editing their individual elements.",
    "sections": [
      [
        "Start with a visual brief",
        "Name the message, audience, tone, dimensions and brand. Generate a composition or create it by hand."
      ],
      [
        "Refine the individual elements",
        "Select the headline, background, illustration or price and revise it. A generated image may remain a single raster layer; editable text and vector objects are different."
      ],
      [
        "Finish the artwork",
        "Check margins, readability, resolution, color and export requirements. Print and graphic export support remain development goals."
      ]
    ],
    "links": [
      "/features/element-level-ai-design",
      "/features/design-system-memory",
      "/features/diff-review"
    ]
  },
  {
    "section": "use-cases",
    "slug": "presentation-design",
    "title": "AI presentation and pitch deck design",
    "seo": "AI Presentation & Slide Design | Dizzy",
    "description": "Explore creating complete decks, editable slide layouts and brand-consistent presentation visuals in the intended workspace.",
    "sections": [
      [
        "Generate the story and design",
        "Start with an outline, audience and evidence. Create a deck structure and layouts that make each claim clear."
      ],
      [
        "Edit a slide or individual element",
        "Select a chart, title, diagram or slide and revise it. Preserve approved slides, visual styles and figures unless you request changes."
      ],
      [
        "Prepare for presenting",
        "Review numerical accuracy, visual hierarchy, accessibility and export fidelity. Slide editing and PowerPoint/PDF interoperability are intended, not released guarantees."
      ]
    ],
    "links": [
      "/features/element-level-ai-design",
      "/features/design-system-memory",
      "/features/diff-review"
    ]
  },
  {
    "section": "use-cases",
    "slug": "brand-design",
    "title": "AI brand identity and visual design",
    "seo": "AI Brand Design & Visual Identity | Dizzy",
    "description": "Explore developing visual identities, palettes, typography and campaign assets using shared design context.",
    "sections": [
      [
        "Define a coherent visual language",
        "Start with an audience, positioning and existing assets. Explore visual directions and assemble typography, colors and reusable shapes."
      ],
      [
        "Reuse approved brand rules",
        "Create UI, presentation and graphic assets from shared context while distinguishing local overrides from brand-wide changes."
      ],
      [
        "Review consistency",
        "Inspect the visual result and underlying objects; verify whether token propagation and export preserve the approved rules. These are development goals."
      ]
    ],
    "links": [
      "/features/element-level-ai-design",
      "/features/design-system-memory",
      "/features/diff-review"
    ]
  },
  {
    "section": "compare",
    "slug": "figma-vs-dizzy",
    "title": "Figma vs Dizzy: professional design and AI control",
    "seo": "Figma vs Dizzy | Professional AI Design",
    "description": "Compare Figma’s professional design canvas with Dizzy’s planned all-in-one workspace for UI, graphics, presentations and brand design.",
    "sections": [
      [
        "Figma Design",
        "Figma documents vector drawing, reusable components, variables, design systems and AI-assisted canvas workflows. It is not just a UI generator."
      ],
      [
        "Dizzy’s product direction",
        "Dizzy is being built as an all-in-one AI design workspace for the entire creative process, from a blank canvas and an idea to a finished design. The intended workflow combines professional manual design tools with AI that creates structured, individually editable elements and changes only the elements you ask it to change. Figma remains an optional interchange goal, not the required workspace."
      ],
      [
        "Compare on actual work",
        "Create a poster and a multi-screen interface, then revise a single selected element and inspect editable structure, visual quality and export. No comparative benchmark has been completed."
      ]
    ],
    "links": [
      "/use-cases/graphic-design",
      "/features/element-level-ai-design",
      "/use-cases/ui-ux-design"
    ],
    "comparison": {
      "name": "Figma",
      "source": "https://www.figma.com/design/",
      "rows": [
        [
          "Workspace",
          "Professional design canvas with vector tools and components",
          "All-in-one professional design canvas (planned)"
        ],
        [
          "AI editing",
          "Documented agent and design workflows",
          "Element-level generation and scoped edits (goal)"
        ],
        [
          "Design systems",
          "Styles, variables and components",
          "Shared brand context across formats (goal)"
        ],
        [
          "Availability",
          "See official product terms",
          "Pre-launch waitlist"
        ]
      ]
    }
  },
  {
    "section": "compare",
    "slug": "canva-vs-dizzy",
    "title": "Canva vs Dizzy: graphic design and creative control",
    "seo": "Canva vs Dizzy | AI Graphic Design",
    "description": "Compare Canva’s visual creation workflow with Dizzy’s planned editable, element-level AI design workspace.",
    "sections": [
      [
        "Canva and Magic Design",
        "Canva documents prompt-based design suggestions for posters, presentations and social content that can be customized in its editor."
      ],
      [
        "Dizzy’s intended scope",
        "Dizzy aims to support entire creative workflows, including graphics and presentations alongside professional UI design, with structured generation and precise element editing."
      ],
      [
        "Evaluate a real creative task",
        "Generate a campaign poster, revise its headline alone, adapt the visual identity to a slide and inspect the exports. Do not assume Canva lacks editable elements; compare actual control and consistency."
      ]
    ],
    "links": [
      "/use-cases/graphic-design",
      "/use-cases/brand-design",
      "/features/element-level-ai-design"
    ],
    "comparison": {
      "name": "Canva",
      "source": "https://www.canva.com/magic-design/",
      "rows": [
        [
          "Generation",
          "AI-created design suggestions across formats",
          "Complete structured editable designs (goal)"
        ],
        [
          "Refinement",
          "Customize in the editor",
          "Manual and AI element-level editing (planned)"
        ],
        [
          "Scope",
          "Visual content including posters and presentations",
          "UI, graphics, presentations and brands (vision)"
        ],
        [
          "Availability",
          "See official product terms",
          "Pre-launch waitlist"
        ]
      ]
    }
  },
  {
    "section": "compare",
    "slug": "gamma-vs-dizzy",
    "title": "Gamma vs Dizzy: AI presentation design",
    "seo": "Gamma vs Dizzy | AI Presentation Design",
    "description": "Compare Gamma’s AI presentation workflow with Dizzy’s intended slide design, element control and cross-format brand context.",
    "sections": [
      [
        "Gamma’s presentation workflow",
        "Gamma documents generating a deck from a prompt or document, refining it with AI or manually, and presenting or exporting it."
      ],
      [
        "Dizzy’s intended approach",
        "Dizzy aims to generate full editable decks and target individual slide objects while supporting UI, posters and brand design in the same workspace."
      ],
      [
        "Evaluate an actual deck",
        "Create the same pitch deck, edit one headline or chart, check other slides for unintended changes, then reopen the exported file. Both editable object fidelity and presentation quality matter; no benchmark has been completed."
      ]
    ],
    "links": [
      "/use-cases/presentation-design",
      "/features/element-level-ai-design",
      "/features/diff-review"
    ],
    "comparison": {
      "name": "Gamma",
      "source": "https://gamma.app/products/presentations",
      "rows": [
        [
          "Generation",
          "AI-generated presentation from brief or documents",
          "Editable deck and slide generation (goal)"
        ],
        [
          "Editing",
          "AI and manual slide refinement",
          "Scoped AI edits to selected design elements (goal)"
        ],
        [
          "Handoff",
          "Documented presentation sharing and export",
          "Presentation and design delivery formats (unqualified)"
        ],
        [
          "Availability",
          "See official product terms",
          "Pre-launch waitlist"
        ]
      ]
    }
  }
];
export const hubGroups = {
  features: 'Dizzy features and AI design workflows',
  compare: 'Compare AI design workspaces',
  'use-cases': 'Dizzy design use cases',
  docs: 'Engineering deep dives',
} as const;
export const hubPath = (page: HubPage) => '/' + page.section + '/' + page.slug;
export const hubPagesFor = (section: HubSection) => dizzyHub.filter(page => page.section === section);
export const hubPageFor = (section: HubSection, slug: string) => dizzyHub.find(page => page.section === section && page.slug === slug);
