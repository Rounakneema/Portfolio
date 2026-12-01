---
title: "AST Code Indexing vs Naive RAG for AI Coding Agents"
date: "2026-11-28"
tags: ["AI", "AST", "Architecture", "DevTools"]
excerpt: "Why fixed-size token chunking fails on multi-file repositories, and how deterministic AST dependency graphs cut LLM context noise and latency."
---

Most AI code assistants start with naive Retrieval-Augmented Generation (RAG): split source files into fixed 500-token chunks, embed them into a vector database, and retrieve the top-k cosine matches at query time. That approach works for prose documentation, but it breaks down quickly on production codebases.

When building [DevContext](https://devcontext.rounakneema.in/), we replaced fixed-window text chunking with deterministic **Abstract Syntax Tree (AST) parsing** and a symbol dependency graph. Here is why naive chunking fails on code and how AST-based indexing fixes it.

## Why Fixed-Size Chunking Breaks on Code

Code is not linear prose. A single function call in `handler.ts` depends on type definitions in `types.ts`, middleware in `auth.ts`, and database schemas in `schema.sql`. Fixed-size chunking introduces three failure modes:

1. **Broken syntax boundaries:** A 500-token window slices functions, classes, and SQL queries in half, stripping function signatures from their bodies.
2. **Missing call-graph context:** Vector similarity matches variable names or comments, not actual import/export edges or call sites.
3. **Token budget waste:** Retrieving 10 overlapping text chunks floods the LLM context window with irrelevant boilerplate while missing the one interface definition the model actually needs.

## AST Indexing vs Naive Vector RAG

| Dimension | Naive Text Chunking (RAG) | Deterministic AST Graph Indexing |
| :--- | :--- | :--- |
| **Chunk Boundary** | Arbitrary token count (e.g. 500 tokens) | Semantic AST nodes (functions, classes, types) |
| **Cross-File Resolution** | Weak (keyword/embedding similarity) | Exact import/export and symbol reference edges |
| **Refactoring Accuracy** | Misses callers in distant modules | Traverses 1-hop and 2-hop callers deterministically |
| **Context Noise** | High (partial blocks and duplicate overlaps) | Low (only complete, referenced symbols) |
| **Re-indexing Cost** | Re-embeds entire modified files | Incremental AST diffing per changed file |

## How Deterministic AST Context Works

Instead of guessing relevance solely from embeddings, an AST-first pipeline parses each file with Tree-sitter (or language-native compilers) to extract structured symbol nodes and directed edges:

```typescript
interface SymbolNode {
  id: string;          // e.g. "src/auth/verify.ts#verifyJwt"
  kind: "function" | "class" | "interface" | "type";
  signature: string;
  body: string;
  imports: string[];   // Resolved module paths
  calls: string[];     // Outgoing symbol references
}
```

When a developer or coding agent asks to modify `verifyJwt`, the retriever does not rely on fuzzy text matching alone:

1. **Locate the target symbol node** directly in the AST index.
2. **Walk incoming and outgoing edges** (1 to 2 hops) to pull exact type definitions and direct callers.
3. **Pack complete AST boundaries** into the prompt budget, ranked by graph distance rather than arbitrary chunk overlap.

## When to Combine AST Graphs with Embeddings

AST indexing does not eliminate vector search completely; it changes its role. Use **AST graphs for structural navigation** (finding definitions, callers, and type contracts) and **semantic embeddings for intent discovery** (mapping a natural-language bug report like "fix checkout timeout" to candidate entry-point symbols).

Once those entry points are identified, deterministic graph traversal assembles the exact minimal context the model needs to edit safely.

You can explore the full indexing pipeline and graph tradeoffs in the [DevContext Architecture](https://devcontext.rounakneema.in/devcontext/architecture) documentation.
