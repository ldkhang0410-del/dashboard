---
title:
  en: Coalescing Signals — instant jobs without duplicated logic
  vi: Gộp tín hiệu — job tức thời không nhân đôi logic
date: 2026-06-10
tags: [concurrency, dotnet, background-jobs]
---

A reconciliation job runs on a schedule. Then the product asks: "when a bank webhook arrives, can matching happen *immediately* instead of waiting for the next cycle?"

The tempting answer is to call the matching logic inline from the webhook handler. That answer is wrong twice: it duplicates the matching pipeline into a second code path, and it makes the webhook's ACK latency hostage to however long matching takes — banks time out and retry, and now you've built a retry amplifier.

## The pattern

Keep the job as the only owner of matching. Add a **signal** the webhook can fire:

```csharp
// SemaphoreSlim(initialCount: 0, maxCount: 1)
public void Kick()
{
    try { _signal.Release(); }
    catch (SemaphoreFullException) { /* a run is already queued — coalesce */ }
}
```

The job's loop waits on the semaphore *or* the schedule, whichever fires first. The `maxCount: 1` is the whole trick: a burst of fifty webhooks in two seconds releases the semaphore once — fifty signals coalesce into **at most one queued run**, because one run will observe all fifty rows anyway.

The runner reuses the same scope and the same SQL Server `sp_getapplock` distributed lock as the scheduled cycle, so a signal-triggered run can never race a scheduled run.

## Why I like this shape

- **Latency** — matching starts milliseconds after the webhook ACKs, not minutes later.
- **Single responsibility** — exactly one implementation of matching exists.
- **Burst safety** — the coalescing is structural, not a debounce timer someone tuned.
- **Crash safety** — the lock is session-scoped; a dead process releases it by disconnecting.

The `SemaphoreFullException` catch looks alarming in review until you read the comment: the exception *is* the coalescing mechanism working as designed. Document that, or the next engineer will "fix" it.
