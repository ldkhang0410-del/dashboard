---
title:
  en: Clean Architecture That Earns Its Keep
  vi: Clean Architecture xứng đáng với chi phí của nó
date: 2026-05-15
tags: [architecture, dotnet, cqrs]
---

Clean Architecture gets sold as a diagram. What it actually buys you — when enforced — is the ability to put your most dangerous logic where nothing can touch it.

## The layering, concretely

Four projects with dependencies pointing strictly inward:

| Layer | Contains | Depends on |
|---|---|---|
| Domain | entities, enums, state machines | nothing |
| Application | ~100 CQRS handlers, 50+ interfaces, validation, **pure protocol logic** | Domain |
| Infrastructure | EF Core, banking clients, crypto, jobs, locks | Application |
| API | controllers (dispatch only), middleware pipeline | everything |

Two decisions matter more than the diagram:

**The domain is rich, not anemic.** The `Payment` entity is a 10-state machine with private setters and static factories. Illegal transitions are unrepresentable; idempotent transitions are the entity's own guarantee. Handlers orchestrate — they never mutate state directly.

**Protocol logic is pure and lives in Application.** The bank settlement-file parser — the code most likely to be wrong in expensive ways — does zero I/O. It takes strings, returns typed results, and is tested against fixtures including the bank's own reference samples. Infrastructure feeds it files; the parser never knows.

## Where the layers pay rent

- The cross-language crypto parity test (C# vs the bank's Python sample) exists *because* signing logic is a pure module with no HTTP client tangled in.
- Hot-swappable bank certificates work because verification depends on an interface whose implementation reloads from live settings.
- 437 backend tests run fast because the heavy lifting is testable without a database.

## Where I deviate deliberately

No repository-per-entity ceremony, no MediatR behaviors beyond validation, in-memory caches behind interfaces with a written "swap for Redis when multi-instance" note. Matching infrastructure to the actual deployment (single instance, IIS) instead of to fashion is also an architectural decision — arguably the most important one.
