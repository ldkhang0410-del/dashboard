---
title:
  en: Porsche Bank Payment Platform
  vi: Nền tảng thanh toán Porsche Bank
date: 2026-07-01
tags: [banking, payments, dotnet]
---

## The problem

Porsche Vietnam dealer operations needed one portal for collecting payments through three very different channels — QR bank transfer (SePay), hosted card checkout (Vietcombank/NganLuong), and virtual-account bill collection (VietinBank) — plus the finance workflows to review, match, and audit every đồng that arrives.

## Architecture

An ASP.NET Core (.NET 10) Clean Architecture monolith with a React 18/TypeScript SPA, deployed on Windows Server/IIS. A separate DMZ relay service receives VietinBank callbacks over a custom mutually-authenticated HMAC protocol, so the internet-facing edge holds **zero bank secrets**.

The backend is CQRS via MediatR (~100 vertical-slice handlers), with a rich domain model at the center: the `Payment` entity is a 10-state machine with private setters and guarded, **idempotent** transitions — a bank retrying a webhook is a no-op by construction, not by an if-statement someone remembered to write.

## The reconciliation engine

Bank transactions arrive twice (webhook + statement polling) and messy (free-text transfer notes). The matcher scores candidates with weighted signals — reference marker, exact segment, exact amount, time window, fuzzy amount — and encodes finance-team risk policy directly:

- amount-only matches are **never** auto-mapped; they surface for human review
- debit rows are structurally excluded — a reversal can never match as income
- expired payments get a late-matched lane instead of silent data loss

## What made it hard

Vietnamese bank specifications are ambiguous, sometimes self-contradictory. The settlement-file checksum rule contradicted itself between spec sections; I resolved it with a config toggle defaulting to the more specific column and flagged it for bank UAT confirmation. Signature compatibility with VietinBank is asserted **byte-identical to the bank's reference Python sample** in automated tests.

## Numbers

~15.5k LOC backend source, 437 backend tests, 108 frontend tests, ~20 Playwright E2E suites, 39 EF Core migrations, 3 banking integrations, 6+ background jobs, 24-chapter bilingual handbook.
