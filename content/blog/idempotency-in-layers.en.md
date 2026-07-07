---
title:
  en: Idempotency in Layers
  vi: Idempotency theo từng lớp
date: 2026-06-20
tags: [reliability, payments, patterns]
---

Banks retry. Networks duplicate. Pollers overlap with webhooks. If your payment system treats "the same transaction arrived twice" as an edge case, it will corrupt money state — the only question is when.

The fix that actually holds up in production is not one idempotency check. It is **the same guarantee implemented at three independent layers**, so any single failure leaves two more standing.

## Layer 1 — the edge

The DMZ gateway keeps an SQLite inbox keyed by the bank's `transId`. A duplicate callback is answered from the inbox and never re-forwarded. This is cheap, and it absorbs the bank's own retry storms before they touch the core.

## Layer 2 — storage

Every ingested transaction upserts by a **natural key** (`BankRef = VTB-<transId>`, enforced unique in the database). The webhook path and the statement-polling path go through one shared mapper, so both channels produce byte-identical rows — a retry or a channel overlap collides on the key instead of inserting twice.

## Layer 3 — the domain

The `Payment` state machine makes terminal transitions no-ops: calling `MarkPaid` on an already-paid payment does nothing, deliberately, with a comment in the code explaining that this is what makes notify retries safe. The guarantee lives in the type, not in the caller's discipline.

## Why three layers, not one

Each layer has a failure mode: the edge inbox can be bypassed by an operator replay, the unique index doesn't protect in-memory state transitions, the domain no-op doesn't stop duplicate side effects earlier in the pipeline. Individually each is a partial defense; stacked, the failure modes don't overlap.

The general rule I take everywhere: **idempotency is a property of the whole path, so it must be enforced at every trust boundary on that path.** One check is an implementation detail. Three layers is a design.
