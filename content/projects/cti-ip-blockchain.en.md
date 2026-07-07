---
title:
  en: CTI — Blockchain IP Notarization
  vi: CTI — Công chứng sở hữu trí tuệ trên blockchain
date: 2026-01-15
tags: [go, blockchain, kafka]
---

## The problem

Users submit intellectual-property assets (works, trademarks, patent-like documents). The system must verify originality via an external AI service, optionally route through admin approval, pin content to IPFS, and register or license the IP on Ethereum — without ever holding the user's private keys.

## The pipeline

An 11-state lifecycle drives everything: `submission → originality check → (auto-approve | auto-reject | admin review) → IPFS pinning → on-chain registration`. Three Kafka-driven stages run as **independently-sized worker pools, each with its own consumer group** — real load-balanced parallelism across processes, not just in-process goroutine fan-out. Offsets are committed manually only after business logic succeeds, giving at-least-once semantics.

Concurrent workers racing on the same asset would corrupt the lifecycle, so every status transition is a **compare-and-swap guarded MongoDB update**: the filter matches both the document ID and the expected old status, and a zero `MatchedCount` means someone else won — a hand-rolled optimistic-concurrency mechanism applied across six transition methods.

## Non-custodial blockchain flows

License purchase runs prepare → sign → submit: the backend builds EIP-1559 transaction payloads (gas estimation included), the user signs client-side with their own wallet, the backend submits and polls to completion. Wallet login uses go-ethereum's ECDSA public-key recovery with a timestamp-bound replay window.

## The auth layer

Nine JWT signing variants (HS/RS/ES × 256/384/512) behind a config-driven factory, with the validator type-asserting the concrete signing method before trusting the `alg` header — an explicit defense against algorithm-confusion attacks. Sessions store only the JWT ID with a MongoDB TTL index: instant revocation checks with ~70-80% less storage than full-token session stores.

## Honest footnote

The repo shipped without automated tests — the biggest gap between this work and staff-level reliability ownership, and the first thing I would fix with more time. I know exactly where the debt is, which is half the battle.
