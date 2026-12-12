---
title: "Voice to Figma: I Asked for a Shorter Headline, Not a New Screen"
date: "2026-12-13"
tags: ["Figma","Dizzy","AI Design","Voice to Figma"]
excerpt: "A practical voice-to-Figma brief for editing an existing screen: name the target, say what should change, and check what stayed put."
---

“Can we make that headline shorter?”

That takes about two seconds to say on a call. It can take a surprising amount of typing to get the same idea across to an AI tool. And if the tool comes back with a new font and a rearranged layout, I'm now reviewing choices nobody made.

That's the problem I'm building Dizzy around. I want to talk through a small change and keep working in the original Figma file. Dizzy is still in development; the dashboard below is a worked example, not a live product result.

## Start with a frame you actually want to keep

Take a dashboard whose heading reads “Here’s what’s happening across your workspace.” The team likes the type, the grid, and the cards underneath. The copy is the issue. A useful outcome might be “Workspace overview,” in the same text layer, with the same style.

I’d say it like this:

> “On the dashboard header, shorten the headline to ‘Workspace overview.’ Keep the type style and the space above the cards. Let me review it first.”

There's a target, a change, and two things to leave alone. That last part matters even if I could do the actual edit faster by hand. I'm trying to find out whether a tool can carry the decisions from a review into the file, without asking me to supervise unrelated changes.

## Three things I would check in Figma

1. **Open the original layer.** Can I still edit the text there? A new screenshot or a duplicated frame can look right and still leave the original work untouched.
2. **Toggle between the two states.** For this fixture, the copy can change; the shared type style and the card positions shouldn't. The test doesn't pass just because the new headline looks nice.
3. **Try the narrow frame.** An edit that works at desktop width can wrap on mobile. If the new line pushes other content around, I want to see that before I accept the edit.

That third one is where “keep the layout” becomes less obvious. Figma can move things when text wraps even if a tool never touched the spacing settings. If the new wording won’t fit, I’d rather see a warning or a shorter suggestion than have it silently shrink the type.

## When voice isn't the answer

If I'm at my desk, looking directly at a text layer and already know the exact replacement, I can just type it. Voice is more interesting when the decision was already made out loud or when I have a few linked constraints I'd rather say together. In either case, the next person should still find a normal, editable design file.

And voice alone isn't the claim. [Figma Make documents prompt dictation and copying a preview as design layers](https://help.figma.com/hc/en-us/articles/31304485164695-Create-a-Figma-Make-file). The narrower question for Dizzy is whether a spoken revision can land where it belongs in the design you already maintain. I covered the different handoffs in [my comparison of Figma Make, Stitch and v0](/blog/posts/dizzy-figma-make-stitch-v0).

If a recent review ended with “just change one thing,” try writing the request as one sentence plus one thing that must not change. That’s the kind of real brief I want to test with people on the [free Dizzy waitlist](https://dizzy.rounakneema.in/#waitlist).
