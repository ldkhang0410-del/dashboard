---
title:
  en: Local Code-Knowledge MCP Server
  vi: MCP Server tri thức mã nguồn local
date: 2026-07-02
tags: [ai, mcp, rag]
---

## The problem

AI coding agents guess code locations. On a 7-service banking monorepo, guessing wastes context and produces wrong citations — and sending proprietary banking code to a cloud retrieval service is a non-starter.

## The design

A small Python MCP server (~1.1k LOC across 13 files) that indexes the entire repository into two local stores:

- **SQLite** — a symbols table, an FTS5 full-text index, and a call graph (1,866 symbols, 3,261 edges from a Java parser)
- **Chroma** — vector embeddings computed locally via Ollama (`nomic-embed-text`)

Five MCP tools serve retrieval: `search_code`, `trace_flow`, `get_symbol`, `index_status`, `update_knowledge`. Search is **hybrid**: FTS5 bm25 ∪ vector top-k ∪ one hop of call-graph edges, deduplicated — keyword + semantic + structural is the recipe that works. Every hit carries `path:line` and an absolute path, so the consuming agent never guesses locations; the operating rule is written into the docs: *the client LLM explains, it must not guess code locations*.

## Local-first as a feature

Embeddings and reasoning run on the workstation; no repository context leaves the box in normal operation. For banking code this is not a preference — it is the requirement that makes the tool usable at all. A side benefit: retrieval-quality evals can run continuously on the real proprietary codebase without any data-handling review.

## Incremental by content hash

The indexer walks the tree, hashes file contents, and re-embeds only what changed — the daily scheduled re-index of ~700 files is cheap. The read path is strictly read-only: no shell, no git, no file writes; the blast radius on the codebase is zero by construction.

## What I'd fix next

A self-audit of the system found the honest gaps: `.env` files were being indexed (a local plaintext credential store — exclusion + purge specified), the HTTP endpoint lacks auth, and silent FTS-only degradation when Ollama is down. Finding and documenting your own defects is a feature, not an embarrassment.
