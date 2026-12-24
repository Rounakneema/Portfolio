---
title: "Dizzy vs. Figma Make, Google Stitch, and v0: From AI design to editable output"
date: "2026-12-12"
tags: ["Figma", "AI", "Design Tools", "Dizzy"]
excerpt: "Compare AI design workflows from initial UI creation to editable refinement, prototyping and code handoff."
---

“Move billing into Settings. Keep our current buttons. Don’t touch the sidebar.”

That’s a small request when you’re sitting next to the designer. Give it to an AI tool and the result can look right at a glance while quietly replacing a shared component or rearranging a screen you never asked it to touch. The better question: What do you need to hand off next? An editable design, a prototype someone can click through, or code someone can ship?

*Disclosure: I’m building Dizzy. This piece compares the documented workflows of Figma Make, Google Stitch, and v0 with the workflow I want to test in Dizzy. It’s not a hands-on benchmark. Dizzy is pre-launch.*

- **Figma Make:** For a working prototype. If the handoff is a Figma Design file, check how the copied layers fit the existing file.
- **Google Stitch:** For exploring and refining designs, connected prototypes, design-system context and handoff. Check whether the chosen direction preserves the structure you need.
- **v0:** For a working web app and its code. Test the flow and review what changed.
- **Dizzy (pre-launch):** Dizzy is being built as an all-in-one AI design workspace for UI/UX, graphics, presentations and brand assets. Start with a brief or an existing canvas, generate editable design elements, refine individual objects with voice, text or direct edits, review changes and prepare the final design for delivery. Element-level generation and precision editing are the central product goals; the editor is pre-launch.

## Figma Make: when I need to see how something behaves

Does someone find Billing inside Settings, open an invoice, and get back to their workspace without getting lost? A static screen won’t answer all of that. [Figma Make](https://help.figma.com/hc/en-us/articles/31304412302231-Explore-Figma-Make) turns prompts into functional prototypes and apps. Its [file guide](https://help.figma.com/hc/en-us/articles/31304485164695-Create-a-Figma-Make-file) also documents dictating a prompt and copying a preview as design layers. Voice and editable output aren't new on their own. What matters for this task is how the copied layers fit into the file your team already maintains.

## Google Stitch: when I’m still deciding what to design

[Google Stitch](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-updates/) supports text and speech, images and existing code or design context. Google’s [March announcement](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/) describes connected screens, DESIGN.md and MCP integration; its [original launch](https://blog.google/innovation-and-ai/products/io-2025-tools-to-try-globally/) documented Figma and HTML/CSS exports. Assess actual user journeys, editable structure and current access terms rather than visual polish alone. If the team isn’t sure Billing belongs in Settings at all, I’d use a design canvas to put several directions side by side and compare how quickly users can find it. That’s a different job from the one in the opening brief, where the decision is made and the rest of the screen should stay put.

## v0: when the next handoff is code

If the designer and engineer have agreed on the change, [v0](https://vercel.com/academy/vercel-foundations/v0-way) is the comparison I’d reach for to work on a web app in code. You can check the navigation in a running interface and review the changes in context. That’s useful when the deliverable is a functioning app. It’s a different starting point if the next person on the team needs a design file with editable elements.

## One test of a much broader design vision

Dizzy’s vision is an all-in-one AI designer, spanning UI/UX, posters, presentations and brand assets. A dashboard revision is one useful controlled experiment, not the product boundary. For the first test, I’d build a sample Figma file with a sidebar, a shared button component, and a Settings screen. Each tool would get the same brief and the same starting assets where its workflow allows. The requested change and the constraints would be scored separately:

1. Did Billing move to the requested place?
2. Did the sidebar remain unchanged?
3. Does the button still reference the existing component where the output format supports that?
4. How many corrections and manual edits were needed before handoff?

I’d publish the input, the outputs, and any differences in how the tools accepted them. I wouldn’t score a code-first tool poorly for delivering code; I’d note that it answers a different question. And I wouldn’t claim any time savings until I’d watched people use the workflow on real revisions.

Whether you design interfaces, posters, slides or branding, which individual change are you tired of explaining? Tell me the request and what needed to stay put. A made-up example is fine; no client file needed.

The [Dizzy early-access waitlist](https://dizzy.rounakneema.in/#waitlist) is free and open to everyone.
