---
title: "Horizon and Balanced Ranking for AI News Digests"
shortTitle: "Horizon"
order: 3
status: "Merged · PR #95"
image: "/projects/5-horizon/architecture.png"
description: "I added topic quotas to Horizon’s news ranking pipeline so readers can control which subjects make it into their daily digest."
tags: ["Python", "Async Workflows", "LLM", "Webhooks"]
date: "Jun 2026"
repoUrl: "https://github.com/Thysrael/Horizon"
publishDate: 2026-06-01
---

<figure>
  <a href="/projects/5-horizon/architecture.png" target="_blank" rel="noopener noreferrer" aria-label="Open architecture diagram at full size">
    <img src="/projects/5-horizon/architecture.avif" sizes="(min-width: 944px) 896px, calc(100vw - 48px)" srcset="/optimized/5-horizon-architecture-480.avif 480w, /optimized/5-horizon-architecture-896.avif 896w, /projects/5-horizon/architecture.avif 2172w" alt="News ingestion, deduplication, editorial selection, enrichment, and delivery." width="2172" height="724" loading="eager" decoding="async" />
  </a>
  <figcaption>News ingestion, deduplication, editorial selection, enrichment, and delivery. <a href="/projects/5-horizon/architecture.png" target="_blank" rel="noopener noreferrer">View full size</a>.</figcaption>
</figure>

## When relevance scores favor one story

Several reports on a major event can all score highly, even after duplicate articles are removed. If the digest simply takes the highest scores, a reader may see very little about their other interests.

## Where the filter runs

I added Balanced Digest in [Horizon PR #95](https://github.com/Thysrael/Horizon/pull/95), merged on June 9, 2026. Horizon first scores the articles. My filter walks the qualifying articles in score order, enforces limits across related categories, and stops when the digest is full. Only the selected stories go on to enrichment and summarization.

## A four-story example

Imagine the five highest scores belong to three AI stories, a markets report, and a science article, in that order. With four slots, ranking by score alone drops the science article. Capping AI at two keeps the first two AI stories and makes room for both other subjects.

That trade-off is deliberate. A reader following one breaking story might prefer the third AI report. Leaving the new options unset preserves the original selection behavior.

## What shipped

The same filter runs in the main and MCP pipelines. I added support for combining categories under one quota, a default limit for uncategorized sources, and warnings for duplicate assignments. I also added unit tests and a pipeline test to check that filtering runs before enrichment.
