---
title:
  en: Kafka Worker Pipelines Without Races
  vi: Pipeline worker Kafka không race condition
date: 2026-04-20
tags: [go, kafka, distributed-systems]
---

A multi-stage pipeline — originality check, IPFS pinning, on-chain registration — has three properties you must get right at once: stages scale independently, messages survive crashes, and concurrent workers never corrupt shared state. Here is the shape that worked, in Go.

## Per-stage consumer groups, not goroutine fan-out

The lazy design is one consumer group and an in-process worker pool. It works until one stage (blockchain confirmation, always) becomes the bottleneck and drags every other stage's throughput down with it.

Instead each stage gets **its own consumer group** (`groupID = base + "-" + stage`) and its own independently-sized pool. Kafka's partition rebalancing then load-balances each stage across processes separately — scaling the slow stage means turning one number up, not re-architecting.

## At-least-once means committing late

Auto-commit acknowledges messages you haven't processed yet; a crash between commit and completion silently loses work. The pipeline disables auto-commit (`CommitInterval: 0`) and commits **only after the handler returns success**. The price is possible redelivery — which is fine, because the state layer is built for it.

## Compare-and-swap state transitions

Redelivered messages and concurrent workers both attack the same invariant: a status transition must happen exactly once. Every transition is a conditional update:

```go
filter := bson.M{"ip_id": id, "status": expectedOldStatus}
res, _ := coll.UpdateOne(ctx, filter, update)
if res.MatchedCount == 0 {
    return ErrStateChanged // someone else won — drop, don't retry
}
```

The filter matches the expected *old* status; `MatchedCount == 0` means another worker already moved the document, and this worker discards its stale work. It is optimistic concurrency without a version field — valid here because each transition has exactly one legal writer stage. Knowing *why* it's safe (and where it would break under multi-writer contention) is the difference between a pattern and a cargo cult.

## Shutdown is part of the pipeline

Signal → context cancellation → worker-pool drain (`WaitGroup`) → concurrent teardown of Kafka/DB/HTTP bounded by a timeout. An in-flight message either completes and commits, or is redelivered to the next process — never half-applied.
