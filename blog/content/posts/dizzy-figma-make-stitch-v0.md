---
title: "Dizzy vs. Figma Make, Google Stitch, and v0: What should a UI prompt leave behind?"
date: "2026-12-12"
tags: ["Figma", "AI", "Design Tools", "Dizzy"]
excerpt: "Four different workflows for the same dashboard edit. What moves, what stays untouched, and what can your team edit afterward?"
---

“Move Billing into Settings. Keep the buttons. Don’t touch the sidebar.”

There’s one requested change and two boundaries. If Billing moves but an existing button loses its component link, or the sidebar shifts, the result isn’t right, even if the screenshot looks convincing. I’d compare what each workflow leaves untouched as well as what it produces: an editable Figma file, a prototype you can click through, or code you can review and ship.

*Disclosure: I’m building Dizzy. This piece compares the documented workflows of Figma Make, Google Stitch, and v0 with the workflow I want to test in Dizzy. It’s not a hands-on benchmark. Dizzy is pre-launch.*

- **Figma Make:** For a working prototype. If the handoff is a Figma Design file, check how the copied layers fit the existing file.
- **Google Stitch:** For exploring and revising directions on a design canvas. Check whether the chosen direction preserves the structure you need.
- **v0:** For a working web app and its code. Test the flow and review what changed.
- **Dizzy (pre-launch):** For testing spoken revisions on existing dashboards. The test is whether the result stays editable and the parts you asked to keep stay intact.

## Figma Make: when I need to see how something behaves

Does someone find Billing inside Settings, open an invoice, and get back to their workspace without getting lost? A static screen won’t answer all of that. [Figma Make](https://help.figma.com/hc/en-us/articles/31304412302231-Explore-Figma-Make) turns prompts into functional prototypes and apps. Its [file guide](https://help.figma.com/hc/en-us/articles/31304485164695-Create-a-Figma-Make-file) also documents dictating a prompt and copying a preview as design layers. Voice and editable output aren't new on their own. What matters for this task is how the copied layers fit into the file your team already maintains.

## Google Stitch: when I’m still deciding what to design

[Google Stitch](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-updates/) supports text and voice input and can work from existing design context. If the team isn’t sure Billing belongs in Settings at all, I’d use a design canvas to put several directions side by side and compare how quickly users can find it. That’s a different job from the one in the opening brief, where the decision is made and the rest of the screen should stay put.

## v0: when the next handoff is code

If the designer and engineer have agreed on the change, [v0](https://vercel.com/academy/vercel-foundations/v0-way) is the comparison I’d reach for to work on a web app in code. You can check the navigation in a running interface and review the changes in context. That’s useful when the deliverable is a functioning app. It’s a different starting point if the next person on the team needs a design file with editable elements.

## The narrower job I want to test with Dizzy

I want to start with small changes on existing SaaS dashboards. I’d make a sample Figma file with a sidebar, a shared button component, and a Settings screen. Each tool would get the same brief and equivalent starting assets where its workflow allows. The requested change and the constraints would be scored separately:

1. Did Billing move to the requested place?
2. Did the sidebar remain unchanged?
3. Does the button still reference the existing component where the output format supports that?
4. How many corrections and manual edits were needed before handoff?

Then I’d try a second sentence: “Now add a badge to it.” If the target is unclear, asking before making another edit is a pass. Silently changing the wrong layer is a fail. This is a test plan, not a report of how any tool performed. I’d publish the starting assets, outputs, and workflow limitations before drawing conclusions.

My takeaway: pick the workflow for the artifact you need, then inspect both the changes and the parts you asked it to leave alone. A prototype can pass a navigation test without preserving a Figma component. A native edit should pass a different test: anyone opening the file can still work with the layers, buttons, and sidebar you meant to keep.

If you design dashboards in Figma, what change did you have to explain twice? A made-up example is fine; say what should change and what must stay put. No client file needed.

The [Dizzy early-access waitlist](https://dizzy.rounakneema.in/#waitlist) is free and open to everyone.
