---
title: "Horizon: Personalized AI News Radar"
shortTitle: "Horizon"
description: "I designed a ranking strategy that uses topic quotas alongside model scores to keep a single subject from dominating a news digest."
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


## The problem
A personalized news digest needs to balance relevance with coverage. Selecting only the highest-scoring stories can allow one topic to dominate, while processing every candidate adds unnecessary downstream work.

## My contribution
I contributed an asynchronous Python workflow connecting multi-source ingestion, deduplication, LLM importance scoring, summarization, and webhook delivery. I also designed the Balanced Digest selection strategy.

## Balanced Digest
The strategy combines model scores with category quotas and a total digest-size limit. Scores guide relevance, while the quotas control the mix of topics so that a single category does not crowd out the rest.

Selection happens before content enrichment, limiting the set of articles passed to later processing stages. This makes the processing order part of the design, alongside the ranking policy.

## Outcome and scope
Two questions remain for evaluation. How much processing does early selection save, and how often do topic quotas displace stories a reader would have preferred?
