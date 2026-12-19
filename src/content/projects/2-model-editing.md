---
title: "Polysemanticity in LLM Editing with FiNE and ROME"
shortTitle: "Polysemanticity in LLM Editing"
category: "Research"
image: "/projects/2-model-editing/architecture.png"
description: "Can you change one fact without breaking another? I tested neuron-level FiNE edits and layer-level ROME edits in Pythia-6.9B."
tags: ["PyTorch", "Model Editing", "Causal Tracing", "Transformers"]
date: "Nov 2025 – Dec 2025"
publishDate: 2025-12-10
---

<figure>
  <a href="/projects/2-model-editing/architecture.png" target="_blank" rel="noopener noreferrer" aria-label="Open architecture diagram at full size">
    <img src="/projects/2-model-editing/architecture.avif" sizes="(min-width: 944px) 896px, calc(100vw - 48px)" srcset="/optimized/2-model-editing-architecture-480.avif 480w, /optimized/2-model-editing-architecture-896.avif 896w, /projects/2-model-editing/architecture.avif 1752w" alt="Conceptual experimental design comparing neuron-level and layer-level editing. This illustration is not a reconstruction of the original code." width="1752" height="897" loading="eager" decoding="async" />
  </a>
  <figcaption>Conceptual experimental design comparing neuron-level and layer-level editing. This illustration is not a reconstruction of the original code. <a href="/projects/2-model-editing/architecture.png" target="_blank" rel="noopener noreferrer">View full size</a>.</figcaption>
</figure>

## What else changes when a model learns a new fact?

A neuron can participate in more than one concept. If an edit changes a neuron that several facts depend on, a model may learn the intended update and also lose an answer it previously got right.

## Tracing shared representations

I designed and built an experimental framework around Pythia-6.9B. I used causal tracing to locate neurons involved in factual predictions, then looked for overlaps between concepts using collision analysis. These overlaps gave me a way to study which unrelated answers might be vulnerable to an edit.

## Checking the side effects

I compared FiNE, which edits individual neurons, with ROME, which edits a layer. For each approach, I checked whether the target answer changed as intended and whether answers to unrelated questions stayed intact. The comparison is specific to this model and the edits tested.
