---
title: "Hangmaobao: Shipping Analytics with COSCO SHIPPING Technology"
shortTitle: "Hangmaobao · COSCO SHIPPING Technology"
description: "I led development of a shipping analytics platform where analysts can ask questions about vessel movements, port arrivals and freight rates."
tags: ["FastAPI", "PostgreSQL", "LangGraph", "NL2SQL", "Maritime Data"]
date: "Jul 2026 – Sep 2026"
publishDate: 2026-07-01
---

<figure>
  <a href="/projects/4-cosco-shipping/architecture.png" target="_blank" rel="noopener noreferrer" aria-label="Open architecture diagram at full size">
    <img src="/projects/4-cosco-shipping/architecture.avif" sizes="(min-width: 944px) 896px, calc(100vw - 48px)" srcset="/optimized/4-cosco-shipping-architecture-480.avif 480w, /optimized/4-cosco-shipping-architecture-896.avif 896w, /projects/4-cosco-shipping/architecture.avif 1774w" alt="Current controlled queries and parallel analysis modules, with the planned SQLBot-based next phase shown separately." width="1774" height="887" loading="eager" decoding="async" />
  </a>
  <figcaption>Current controlled queries and parallel analysis modules, with the planned SQLBot-based next phase shown separately. <a href="/projects/4-cosco-shipping/architecture.png" target="_blank" rel="noopener noreferrer">View full size</a>.</figcaption>
</figure>


## The problem
Commodity and shipping analysis draws on information spread across vessel movements, ports, freight rates, and arrivals. Analysts need a way to connect these sources and ask domain-specific questions without manually assembling every query.

## My contribution
I led development of the Hangmaobao commodity-trading intelligence platform, using FastAPI and PostgreSQL to integrate the core data sources. I built LangGraph workflows that connect data-query and analysis tools through function calling, supporting conversational analytics, sentiment analysis, and anomaly alerts.

## Current implementation
The internal trial runs on local business data. It can also connect to PostgreSQL. The interface brings together a dashboard, route-chain views, competitor comparisons, anomaly review, natural-language queries, and news analysis.

## Controlled natural-language queries
In the current query workflow, an optional language model normalizes the user’s wording. A local rule parser then constructs and validates an allowlisted query plan, and a shared data provider executes the query. The model does not generate SQL or metric values in this implementation.

This separates language interpretation from controlled data access and makes the metric definition, time range, and source available for review.

## Next phase: SQLBot-based analytics
The planned next phase will build on [DataEase SQLBot](https://github.com/dataease/SQLBot), an open-source LLM- and RAG-based Text-to-SQL system, as the foundation for shipping-domain conversational analytics.

The current trial still uses the rule parser. Adapting SQLBot to shipping terminology and integrating it with the platform are the next steps.

## Status and scope
The current trial uses local data. LangGraph and NL2SQL were part of earlier prototypes. The trial has yet to establish how the platform affects day-to-day business decisions.
