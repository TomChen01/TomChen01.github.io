---
title: "SkinGPT-X: Medical LLM Evaluation and Memory"
shortTitle: "SkinGPT-X"
description: "I built an evaluation framework for medical language models and helped design a memory system that lets agents revisit past cases."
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

## Research problem
Medical language models can struggle with complex and low-confidence cases. Understanding those failures is important when designing mechanisms that help a model revisit its initial diagnosis.

## My contribution
I was responsible for the evaluation framework, comparing models including Qwen3, MedGemma, and HuLuMed. Through error analysis of complex and low-confidence cases, I identified a tendency to favor common diseases, which informed the exploration of memory-based support.

I also contributed substantially to the design and implementation of the self-evolving memory mechanism, including historical-case retrieval and iterative updates to diagnostic guidance.

## How the approach works
The memory mechanism brings prior case experience into diagnostic review. It works alongside the system’s retrieval of medical knowledge, combining case-based experience with supporting knowledge rather than treating them as interchangeable sources.

Memory knowledge can be updated without retraining the model parameters.

## Evaluating the memory mechanism
The paper evaluates the memory mechanism through comparisons with a memory-free baseline, diagnostic-guideline evolution, and physician review. The figure below reports results from the collaborative research project.

<figure>
  <a href="/projects/skingpt-x/fig5.png" target="_blank" rel="noopener noreferrer" aria-label="Open Figure 5 at full size">
    <img src="/projects/skingpt-x/fig5.avif" sizes="(min-width: 944px) 896px, calc(100vw - 48px)" srcset="/optimized/skingpt-x-fig5-480.avif 480w, /optimized/skingpt-x-fig5-896.avif 896w, /projects/skingpt-x/fig5.avif 1810w" alt="Memory ablation on Fitzpatrick-17k and DermNet498, diagnostic-guideline evolution timeline, and physician evaluation." width="1810" height="1708" loading="lazy" decoding="async" />
  </a>
  <figcaption>Memory ablation, guideline evolution, and physician evaluation. Source: <a href="https://arxiv.org/html/2603.26122v1" target="_blank" rel="noopener noreferrer">SkinGPT-X, Fig. 5</a> · <a href="/projects/skingpt-x/fig5.png" target="_blank" rel="noopener noreferrer">View full size</a>.</figcaption>
</figure>

## Research scope
The figures show results from the full team. My contributions focused on model evaluation, failure analysis, and the design and implementation of the memory system. Whether memory helps specifically on complex cases remains an open question.
