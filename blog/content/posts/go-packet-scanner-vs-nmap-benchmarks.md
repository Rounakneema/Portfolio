---
title: "Revealr and Nmap: What I Built vs. What I’d Reach For"
date: "2026-11-30"
modifiedDate: "2026-12-17"
tags: ["Go", "Networking", "Security", "Architecture"]
excerpt: "A design comparison between my Go network inventory project and Nmap, with a clear boundary between configuration and measured performance."
---

I built [Revealr](https://revealr.rounakneema.in/) to explore a specific workflow: save an inventory snapshot of an authorized network, then review what changed from the previous one. Nmap already does a much broader job. I wanted to learn what it takes to connect discovery to that narrower inventory workflow.

| Question | Revealr | Nmap |
| :--- | :--- | :--- |
| Why pick it? | Explore a saved inventory and change-review workflow in Go. | Use a mature general-purpose network discovery tool. |
| What would I inspect? | How the project records an observation and compares it with a baseline. | The tool’s documented discovery options and output formats. |
| What is this comparison based on? | Project design and documented configuration. | Public documentation, not a head-to-head timing run. |

## What I can actually claim

The [Revealr performance page](https://revealr.rounakneema.in/benchmarks) documents configured rate targets, not measured throughput. This article previously called the comparison a benchmark and described a lock-free queue and a garbage-collection result I did not document. I’ve removed those claims. I don’t have comparable raw measurements here to say which tool is faster.

For an interview, I’d show the inventory comparison: start with a saved snapshot, compare it with a second observation, and explain why a difference is a lead to investigate rather than a finding on its own.

See [Nmap’s official documentation](https://nmap.org/book/man.html) for its supported workflows.
