---
title: "Horizon and Balanced Ranking for AI News Digests"
shortTitle: "Horizon"
image: "/projects/5-horizon/architecture.png"
description: "When one story dominates the news, a digest can get repetitive. I designed a ranking method that balances relevance with topic coverage."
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

## Selecting stories before enrichment

I contributed an asynchronous Python workflow that gathers articles from multiple sources, removes duplicates, scores their importance with a language model, and delivers summaries by webhook.

I designed Balanced Digest to select articles using relevance scores, per-category quotas, and a limit on the total number of stories. Only selected articles move on to enrichment and summarization.

## The trade-off

A quota creates space for other subjects, but it can also exclude a highly relevant article. I’d evaluate the policy by comparing topic coverage, the number of articles processed downstream, and the stories readers would have preferred under a score-only ranking.
