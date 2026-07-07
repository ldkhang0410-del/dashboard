---
title:
  en: The One-Second Bug in JWT Revocation
  vi: Lỗi một giây trong thu hồi JWT
date: 2026-05-28
tags: [security, auth, dotnet]
---

Short-lived JWTs still need a kill switch: logout, ban, password change must invalidate tokens that are cryptographically valid for another fourteen minutes. The standard answer is a denylist — but the interesting bug lives in a single comparison operator.

## The mechanism

Instead of storing revoked tokens, store a **revocation cutoff per user**: when a user logs out, record `userId → now`. On every request, compare the token's `iat` (issued-at) against the cutoff. Issued before the cutoff → rejected. No token storage, O(1) check, and one entry revokes *every* token issued before that moment across all devices.

## The boundary bug

JWT `iat` has **second** precision. Revocation timestamps have **millisecond** precision. Now consider this sequence inside one wall-clock second:

1. `12:00:00.200` — user logs out → cutoff = `12:00:00`（truncated to seconds for comparison)
2. `12:00:00.700` — same user logs back in → new token with `iat = 12:00:00`

With `iat <= cutoff` the brand-new legitimate token is rejected — the user just logged in and is instantly logged out again. Confusing, unreproducible in tests that don't straddle a second boundary, and guaranteed to happen in production eventually.

The fix is one character: reject only when `iat < cutoff`, accepting tokens issued in the *same second* as the revocation. The trade-off is explicit: a token issued in the same second as a logout survives — an attacker window of under one second, versus a recurring lockout bug for legitimate users. That trade is worth taking, and worth **writing down next to the operator** so nobody "hardens" it back.

## The general lesson

Whenever two timestamps with different precisions meet at a comparison, there is a boundary case, and it will find you. Name the precision of every timestamp in the comparison, then decide which side of the boundary each precision-loss case should fall on — deliberately, in a comment.
