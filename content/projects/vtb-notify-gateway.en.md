---
title:
  en: VietinBank DMZ Notify Gateway
  vi: Gateway DMZ nhận callback VietinBank
date: 2026-06-28
tags: [security, gateway, dotnet]
---

## The problem

VietinBank pushes payment notifications over the public internet, but the core banking portal must stay LAN-only. Something has to sit in the DMZ — and anything in the DMZ should be assumed compromisable.

## The design

A thin relay service on the internet-facing edge: TLS termination, rate limiting, and an SQLite `transId` dedupe inbox. Everything it forwards travels to the core over a custom **mutually-authenticated HMAC-SHA256 protocol**:

- request signature over `keyId.timestamp.nonce.body`, response over `keyId.timestamp.body`
- key-ID rotation dictionary with an `ActiveKeyId`, so keys rotate with zero downtime
- timestamp-tolerance replay guard and `CryptographicOperations.FixedTimeEquals` for constant-time comparison
- the backend binds the internal endpoint to a LAN-only port, firewall-scoped to the gateway's IP

## The security remediation

Originally the gateway also held the bank's RSA key material — two copies of a partner private key means double the exposure surface. I authored and executed a consolidation design: the backend became the **only** holder of bank crypto material, and the gateway became a zero-secret transparent proxy. The migration ran in phases with **double-verification** (both sides verify during transition) so no callback could be missed, and the design doc records six locked decisions with rationale — including implementing response-signature verification the bank's spec makes optional.

## Idempotency in three layers

Duplicate notifications are handled at the edge (SQLite dedupe inbox), at storage (unique natural key `BankRef = VTB-<transId>`), and in the domain (`MarkPaid` is a no-op when already terminal). One fragile check is a bug waiting to happen; three layers is a design.
