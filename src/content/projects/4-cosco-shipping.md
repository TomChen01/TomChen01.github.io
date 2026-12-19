---
title: "Hangmaobao with COSCO SHIPPING Technology"
shortTitle: "Hangmaobao"
order: 2
status: "Industry collaboration"
image: "/projects/4-cosco-shipping/architecture.png"
description: "I led a project with COSCO SHIPPING Technology that lets analysts ask about shipping in plain language and trace each answer back to its source."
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

## Making a shipping query auditable

An analyst comparing freight rates needs to know which time period, source, and metric produced each number. I led development of Hangmaobao with COSCO SHIPPING Technology to bring vessel movements, ports, freight rates, and arrivals into a shared interface.

## How the trial handles a question

A language model can normalize the wording of a question. A local parser then builds a query plan from a list of permitted operations. The system validates that plan before a shared data provider runs it. Analysts can review the metric definition, time range, and source. The language model supplies neither SQL nor the reported figures.

The internal trial uses local business data and can connect to PostgreSQL. Analysts can move between dashboards, route comparisons, competitor analysis, anomaly review, and news.

## Following an answer back to the data

Suppose an analyst asks which ports had the longest waits last week. The ranking is only a starting point. Selecting a port reveals its daily values and sample counts for that same week. An analyst can check whether one unusual day drove the result, inspect the data cutoff, and export the rows to CSV.

I also designed the query flow to handle missing evidence. If a question asks for a future arrival count without a supported forecast source, the interface explains which inputs are missing and leaves the number blank.

## My engineering work

I used FastAPI and PostgreSQL to integrate the data sources. In earlier prototypes I built LangGraph workflows that called tools for conversational queries, sentiment analysis, and anomaly alerts. The current trial uses the local parser described above.

## Next phase with SQLBot

The plan is to adapt [DataEase SQLBot](https://github.com/dataease/SQLBot), an open-source text-to-SQL project, to shipping terminology and integrate it with the platform. The trial has yet to establish the impact on day-to-day business decisions.
