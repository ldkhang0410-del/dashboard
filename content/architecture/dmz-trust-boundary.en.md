---
title:
  en: Designing the DMZ Trust Boundary
  vi: Thiết kế ranh giới tin cậy DMZ
date: 2026-06-28
tags: [security, architecture, banking]
---

When a bank must call you over the public internet and your core must stay LAN-only, the architecture question is not "how do I receive the callback" — it is **"what do I still trust after the edge box is compromised?"**

## The topology

```
Bank (internet) ─▶ :443  DMZ gateway   (TLS, rate limit, SQLite dedupe inbox)
                     │  HMAC relay protocol
                     ▼
                :5001  core API        (LAN-only binding, firewall: gateway IP only)
```

The gateway is deliberately boring: it terminates TLS, deduplicates by the bank's transaction ID, and relays. The interesting design is in what it does **not** have.

## Decision: the gateway holds zero secrets

The first version kept the bank's RSA private key on both boxes — the gateway signed some responses locally. That is two places a partner key can leak from, and the DMZ one is the more exposed. The remediation design had one goal sentence: *the backend is the only holder of bank cryptographic material; the gateway becomes a thin transparent proxy.*

Migration constraint: **zero missed callbacks**. So the rollout ran phases with double-verification — during transition both sides verified, and only after evidence batches confirmed parity did the gateway's crypto get removed. Reversible at every phase.

## Decision: authenticate the hop, both ways

The gateway-to-core hop uses a custom HMAC-SHA256 protocol: `keyId.timestamp.nonce.body` on requests, `keyId.timestamp.body` on responses, a key-rotation dictionary with an active-key pointer, timestamp-tolerance replay rejection, and constant-time comparison. The core's internal endpoint binds LAN-only on a dedicated port, firewalled to the gateway's IP — network layer and protocol layer each enforce the boundary independently.

## Decision: verify what the spec lets you skip

The bank's spec makes response-signature verification optional. We implemented it anyway; an integrity check you skip is an integrity hole you chose. The design doc records this as one of six locked decisions with rationale — so the next engineer inherits the *why*, not just the code.
