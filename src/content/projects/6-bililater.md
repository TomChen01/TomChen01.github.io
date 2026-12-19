---
title: "BiliLater, a Bilibili Watch Later Organizer"
shortTitle: "BiliLater"
order: 4
status: "Open source"
image: "/projects/6-bililater/architecture.png"
description: "My Chromium extension sorts saved Bilibili videos by topic. It checks descriptions and subtitles only when the title is ambiguous."
tags: ["JavaScript", "Chrome Manifest V3", "LLM", "Local-First"]
date: "Sep 2026"
repoUrl: "https://github.com/TomChen01/bililater"
publishDate: 2026-09-20
---

<figure>
  <a href="/projects/6-bililater/architecture.png" target="_blank" rel="noopener noreferrer" aria-label="Open architecture diagram at full size">
    <img src="/projects/6-bililater/architecture.avif" sizes="(min-width: 944px) 896px, calc(100vw - 48px)" srcset="/optimized/6-bililater-architecture-480.avif 480w, /optimized/6-bililater-architecture-896.avif 896w, /projects/6-bililater/architecture.avif 1752w" alt="Progressive title, metadata, and subtitle classification, with checkpoints and manual overrides." width="1752" height="897" loading="eager" decoding="async" />
  </a>
  <figcaption>Progressive title, metadata, and subtitle classification, with checkpoints and manual overrides. <a href="/projects/6-bililater/architecture.png" target="_blank" rel="noopener noreferrer">View full size</a>.</figcaption>
</figure>

## Sorting a long Watch Later queue

A video title often tells you enough to file it under a topic. A vague title may require the description or even the subtitles. BiliLater reserves those extra steps for videos it cannot confidently classify from the title alone.

## Classifying videos in stages

The extension finds new or changed videos and builds a catalog of candidate topics. It starts with titles, checks each response against the catalog, and uses metadata and then subtitles for the cases that remain uncertain.

I implemented the extension in JavaScript with Chrome Manifest V3 and support for seven model providers. Local checkpoints let users resume an interrupted classification run.

## How many calls does a queue need?

I tested the batching logic with [two synthetic queues](https://github.com/TomChen01/bililater/blob/main/test/benchmark.test.js). The mock classifier could resolve every title with high confidence.

| Pipeline stage | 348 videos | 500 videos |
| --- | ---: | ---: |
| Topic discovery | 4 | 5 |
| Catalog | 1 | 1 |
| Classification | 7 | 10 |
| **Total calls** | **12** | **16** |

Both runs finished without fetching metadata or subtitles. This verifies that the extension skips unnecessary lookups on clear titles. Real queues with ambiguous names can require more calls, and these tests say nothing about classification accuracy.

## Keeping the viewer in control

Viewers can explore the collection by topic, correct classifications, and review proposed cleanup actions before confirming them. Manual choices take priority over model predictions. Settings and results stay in the browser, while inference can use the selected external provider.
