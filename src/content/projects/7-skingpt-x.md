---
title: "SkinGPT-X: Medical LLM Evaluation and Memory"
shortTitle: "SkinGPT-X"
category: "Research"
image: "/projects/skingpt-x/fig1.png"
description: "I evaluated medical LLMs on difficult dermatology cases and helped build a memory system that draws on past cases to refine diagnostic guidance."
tags: ["Medical AI", "LLM Evaluation", "Memory", "RAG"]
date: "Dec 2025 – Apr 2026"
publishDate: 2025-12-01
---

<figure>
  <a href="/projects/skingpt-x/fig1.png" target="_blank" rel="noopener noreferrer" aria-label="Open Figure 1 at full size">
    <img src="/projects/skingpt-x/fig1.avif" sizes="(min-width: 944px) 896px, calc(100vw - 48px)" srcset="/optimized/skingpt-x-fig1-480.avif 480w, /optimized/skingpt-x-fig1-896.avif 896w, /projects/skingpt-x/fig1.avif 1144w" alt="SkinGPT-X architecture: visual findings, diagnostic hypotheses, medical knowledge and historical cases feed case review; confirmed cases support memory evolution." width="1144" height="1600" loading="eager" decoding="async" />
  </a>
  <figcaption>System overview and self-evolving diagnostic memory. Source: <a href="https://arxiv.org/html/2603.26122v1" target="_blank" rel="noopener noreferrer">SkinGPT-X, Fig. 1</a> · <a href="/projects/skingpt-x/fig1.png" target="_blank" rel="noopener noreferrer">View full size</a>.</figcaption>
</figure>

## When common diagnoses dominate

I built an evaluation framework to compare Qwen3, MedGemma, HuLuMed, and other medical language models. Looking closely at difficult cases and low-confidence predictions, I found that the models tended to favor common diseases. Could reviewing a similar case help an agent reconsider its first diagnosis?

## Learning from reviewed cases

I helped design and implement the agent’s self-evolving memory. During review, the agent can retrieve previously confirmed cases alongside medical reference material. The two sources serve different purposes. References supply general medical knowledge, while past cases show how similar findings were interpreted.

As more cases are reviewed, the system can update its diagnostic guidance without retraining the underlying model.

## How the team evaluated memory

The team compared performance with and without memory on Fitzpatrick-17k and DermNet498. The figure also shows how the guidance evolved and how physicians assessed the results.

<figure>
  <a href="/projects/skingpt-x/fig5.png" target="_blank" rel="noopener noreferrer" aria-label="Open Figure 5 at full size">
    <img src="/projects/skingpt-x/fig5.avif" sizes="(min-width: 944px) 896px, calc(100vw - 48px)" srcset="/optimized/skingpt-x-fig5-480.avif 480w, /optimized/skingpt-x-fig5-896.avif 896w, /projects/skingpt-x/fig5.avif 1810w" alt="Memory ablation on Fitzpatrick-17k and DermNet498, diagnostic-guideline evolution timeline, and physician evaluation." width="1810" height="1708" loading="lazy" decoding="async" />
  </a>
  <figcaption>Memory ablation, guideline evolution, and physician evaluation. Source: <a href="https://arxiv.org/html/2603.26122v1" target="_blank" rel="noopener noreferrer">SkinGPT-X, Fig. 5</a> · <a href="/projects/skingpt-x/fig5.png" target="_blank" rel="noopener noreferrer">View full size</a>.</figcaption>
</figure>

The figures report the team’s results. My work focused on model evaluation, failure analysis, and the memory mechanism. The specific benefit for complex cases remains an open question.
