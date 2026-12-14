---
title: "How I’d Build a Figma AI Editor That Changes One Layer at a Time"
date: "2026-12-13"
tags: ["Figma","Dizzy","AI Design","Plugin Engineering"]
excerpt: "A proposed architecture for targeted Figma edits: turn intent into a reviewable patch, validate the current node, and test what must not change."
---

If I ask someone to change one line of Go and they send me a patch replacing the entire file, the first thing I do is open the diff. I'd like the same habit in Figma.

The hard case isn't drawing a fresh screen. It's taking a file full of someone else's decisions and making one change without quietly discarding them. Here's how I'd approach it in Dizzy. This is a design note, not a description of a shipped integration.

## Have the model propose an edit, not write the document

For “Change the empty-state copy to ‘No invoices yet’,” I’d start with the currently selected frame and a short list of plausible text layers. If there are two empty states, ask which one. Don't infer permission to edit both because they share a name.

I'd have the model return a proposal in a small vocabulary, such as “replace text” or “set component property,” rather than a whole regenerated design tree. An example proposal:

```json
{
  "operation": "replace_text",
  "targetId": "42:17",
  "expectedText": "No invoices found",
  "nextText": "No invoices yet"
}
```

This isn't a Figma API payload. It's a proposed internal contract. It tells the person reviewing the operation what will change and gives the editor something to validate before touching the file.

## Check again after review

Between generating the proposal and clicking Apply, somebody else might edit the same layer. I’d resolve the target again, verify it still exists and has the expected value, and refuse to apply if the file moved on. Repeatedly applying the same accepted proposal should not create a second layer. For an exposed label on a component instance, I’d use an instance-property operation where appropriate instead of detaching the instance.

Text takes a little more work than the JSON suggests. [Figma's text guide](https://developers.figma.com/docs/plugins/working-with-text/) covers loading fonts and handling mixed styles. A headline containing a bold phrase isn't one uniform run of text. For a first implementation I'd support a single-style text replacement and stop on mixed formatting or a missing font, rather than silently flatten the styles.

## Test changes that aren't supposed to happen

My first fixture would have one target layer, two similarly named layers, and a shared button. Before the edit I'd capture the text, the target identity, and a few properties on the surrounding nodes. After applying I'd compare those same properties. I'd test at least these cases:

- The selected layer changes, and similarly named layers don't.
- The request is ambiguous, so nothing changes.
- The target text changes before Apply, so the old proposal is rejected.
- The new text wraps, so the review surfaces the layout impact rather than hiding it.
- The required font is unavailable, so the editor doesn't substitute a different one.

A screenshot comparison is useful for reflow. A structured diff is better at telling me whether a style binding or component relationship disappeared. I’d use both. The meaningful result isn't how many frames an AI can generate; it's how much work the designer has to redo after approving one edit.

[Figma documents a way to write to the canvas through its MCP server](https://help.figma.com/hc/en-us/articles/42495251338775-Write-to-canvas). So “AI can edit a Figma canvas” isn't the claim. The question I'd test is whether a particular workflow makes the change small, visible, and safe to reject. See also the [design-system checks I'd run](/blog/posts/ai-figma-design-system-preserve-styles-components). If you'd like to test this with a real revision, [Dizzy's early-access waitlist](https://dizzy.rounakneema.in/#waitlist) is free.
