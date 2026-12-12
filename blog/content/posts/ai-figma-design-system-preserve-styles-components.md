---
title: "Can AI Edit a Figma Design Without Breaking the Design System?"
date: "2026-12-13"
tags: ["Figma","Dizzy","Design Systems","AI Design"]
excerpt: "A five-minute Figma audit for AI edits: check text styles, variable bindings, shared component instances and layout, not just the screenshot."
---

The button looks exactly right. Then the design team changes the primary colour and that one button doesn't change with it.

It wasn't really using the design system. It happened to look like it was.

This is what worries me about evaluating AI edits by screenshots alone. A design file contains decisions that won't show up in a screenshot: which type style a headline uses, whether a colour comes from a variable, and whether a button is still attached to the shared component. Those details matter the next time the team updates the brand.

## A five-minute test you can run on any AI-assisted edit

Use a copy of a real frame, or make a sample if the file belongs to a client. Include a headline with a named text style, a card that uses a colour variable, and a shared button. Ask the tool to change the button label from “Continue” to “Review order.” Leave the rest out of scope.

1. **Select the button.** Check that it's still an instance of the expected component and that it kept the intended variant. If the label is exposed as a text property, check that property. A rectangle and text layer with the right colours aren't equivalent.
2. **Inspect the colour.** Make sure the fill is still bound to the intended variable rather than set to a matching hex code. If the example supports two modes, switch modes to see whether it follows both.
3. **Check the type.** Does the edited label still use the right text style? A replacement can copy the font size but lose the named style, or preserve the first words and lose an emphasized range.
4. **Resize the frame.** A longer label can affect wrapping or cause a button to grow. Decide in advance whether the button may resize. Check that the surrounding layout responds as expected.

At the end I'd record two answers: did the label change, and did all the intended relationships survive? A pass on one question doesn't cancel a failure on the other.

## What I'd give the tool as context

I’d separate a few kinds of context instead of dumping a folder of references into the prompt. The **current file** tells the tool which components, type styles and variables it can use. The **brand brief** tells it the tone of the copy and which choices are off-limits. **Inspiration** can show the direction I like, but it isn't permission to import someone else's fonts or invent a new component. If a reference conflicts with the file's rules, the tool should make that conflict visible.

Figma's [variables guide](https://developers.figma.com/docs/plugins/working-with-variables/) describes binding variables to design properties. Its [instance documentation](https://developers.figma.com/docs/plugins/api/InstanceNode/) also describes updating exposed properties without rebuilding the instance. These give me concrete things to inspect; they don't prove any AI tool preserves them in every edit.

That's the bar I'm setting for [Dizzy](https://dizzy.rounakneema.in/#waitlist), which is still in development. If a request is about the words, the team shouldn't have to reattach its button afterward. For the edit itself, see [my voice-to-Figma example](/blog/posts/dizzy-voice-to-figma-edits).
