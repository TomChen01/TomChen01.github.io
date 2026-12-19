---
title: "CardioFormer: Clinical Imputation and Troponin Trends"
shortTitle: "CardioFormer"
category: "Research"
order: 1
status: "Model evaluation"
image: "/projects/8-cardioformer/architecture.png"
description: "I fine-tuned two MedBERT models. One reconstructs eight clinical fields. The other predicts whether troponin will rise or fall across five time windows."
tags: ["Medical AI", "EHR", "Model Adaptation", "Evaluation"]
date: "Apr 2026 – Present"
publishDate: 2026-04-01
---

<figure>
  <a href="/projects/8-cardioformer/architecture.png" target="_blank" rel="noopener noreferrer" aria-label="Open architecture diagram at full size">
    <img src="/projects/8-cardioformer/architecture.avif" sizes="(min-width: 944px) 896px, calc(100vw - 48px)" srcset="/optimized/8-cardioformer-architecture-480.avif 480w, /optimized/8-cardioformer-architecture-896.avif 896w, /projects/8-cardioformer/architecture.avif 1754w" alt="Two independent MedBERT adaptations: eight clinical-field reconstruction tasks and five troponin direction outputs." width="1754" height="897" loading="eager" decoding="async" />
  </a>
  <figcaption>Two independent MedBERT adaptations: eight clinical-field reconstruction tasks and five troponin direction outputs. <a href="/projects/8-cardioformer/architecture.png" target="_blank" rel="noopener noreferrer">View full size</a>.</figcaption>
</figure>

## Two models from one checkpoint

How much of a patient’s history can a model recover from the rest of an encounter? How does the time until the next blood test affect a prediction about troponin levels? I built separate models for these questions so that a mistake in field reconstruction cannot feed into the troponin prediction.

Both branches start from the same pretrained MedBERT checkpoint. I mapped the inputs to 192 dimensions using linear projections and learned field or position embeddings. A classification token summarizes each sequence. I fine-tuned the last encoder layer and the new input and output modules independently for each branch.

## Reconstructing eight clinical fields

One task predicts the four possible Killip classes. The other seven predict a history of hypertension, type 2 diabetes, hyperlipidemia, atrial fibrillation, cancer, cerebrovascular disease, or prior myocardial infarction. A shared head produces 18 logits, with a separate cross-entropy loss for each task.

I evaluated reconstruction by hiding one known field at a time. For a medical history field, I masked both the value and the indicator that the value was available. Naturally missing fields have no known answer, so they do not count toward accuracy. This is a retrospective task using information available after examination, including HbA1c, which I retained after paired development experiments.

## Predicting the next troponin trend

The second model uses up to 16 recent observations from the same encounter. Each input records the transformed ratio of troponin to its reference limit, the elapsed time since the previous reading, and whether the position contains a valid observation.

The model estimates the probability of an increase for five intervals between tests (0–6, 6–12, 12–24, 24–48, and over 48 hours). For example, a repeat test after nine hours contributes to the loss for the 6–12 hour interval alone. The analysis requires a repeat measurement and excludes ties.

## What changed when I balanced the tasks?

I ran the original and balanced samplers from the same starting weights with the same training budget. For each of two random seeds, I measured average precision (AP) across the seven history fields and macro F1 for Killip classification on the development set.

| Development metric | Original | Balanced |
| --- | ---: | ---: |
| Mean AP, seed 42 | 0.3387 | 0.3474 |
| Mean AP, seed 43 | 0.3531 | 0.3573 |
| Killip macro F1, seed 42 | 0.3601 | 0.2917 |
| Killip macro F1, seed 43 | 0.3152 | 0.2804 |

The small gain in mean AP came with a drop in Killip macro F1 in both runs. For seed 43, the paired 95% confidence interval for the AP difference included zero. I kept the original sampler for the eight-field model.

## How much history does the second model need?

For troponin prediction, I compared the last 16 readings with the full history available at prediction time. I also tested adding age and restarting the sequence after a gap. None produced a consistent overall gain, so I kept the shorter input.

I calibrated each time window on a separate group of patients. These are development findings. The independent test set remains held out, and the models have yet to undergo clinical validation.
