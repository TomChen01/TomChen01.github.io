---
title: "Ranno: Conversational Running Route Planner"
shortTitle: "Ranno"
order: 1
status: "California pilot"
image: "/projects/1-ranno-ai/architecture.png"
description: "Ranno plans runs in English or Chinese. In 119 California test cases, it matched 100 requests directly and offered alternatives for the other 19."
tags: ["AI Agents", "Graph Routing", "OpenStreetMap", "JavaScript"]
date: "Oct 2025 – Nov 2026"
publishDate: 2025-10-15
---

<figure>
  <a href="/projects/1-ranno-ai/architecture.png" target="_blank" rel="noopener noreferrer" aria-label="Open architecture diagram at full size">
    <img src="/projects/1-ranno-ai/architecture.avif" sizes="(min-width: 944px) 896px, calc(100vw - 48px)" srcset="/optimized/1-ranno-ai-architecture-480.avif 480w, /optimized/1-ranno-ai-architecture-896.avif 896w, /projects/1-ranno-ai/architecture.avif 1752w" alt="Conversational and guided planning share a local route engine for constraint checks, preference ranking, measured explanations, and route following." width="1752" height="897" loading="eager" decoding="async" />
  </a>
  <figcaption>Conversational and guided planning share a local route engine for constraint checks, preference ranking, measured explanations, and route following. <a href="/projects/1-ranno-ai/architecture.png" target="_blank" rel="noopener noreferrer">View full size</a>.</figcaption>
</figure>

## Planning a run in plain language

“Give me a 30-minute loop, avoid stairs, and include some waterfront if there’s time.”

A route that fits the time limit but includes stairs fails this request. A route that misses the waterfront might still work. I built Ranno to distinguish requirements from preferences and check both against a detailed San Francisco street graph and a regional network covering California.

<figure id="demo">
  <a href="/projects/1-ranno-ai/home.png" aria-label="View the Ranno home screen at full size">
    <img src="/projects/1-ranno-ai/home.avif" sizes="(min-width: 944px) 896px, calc(100vw - 48px)" srcset="/optimized/1-ranno-ai-home-480.avif 480w, /optimized/1-ranno-ai-home-896.avif 896w, /projects/1-ranno-ai/home.avif 1320w" alt="The Ranno running agent with a waterfront loop request in the prompt box beside the San Francisco map." width="1320" height="960" loading="lazy" />
  </a>
  <figcaption>A runner asks for a 30-minute waterfront loop from the Ferry Building in the conversational planner. Map data © OpenStreetMap contributors.</figcaption>
</figure>

Runners can plan in English or Chinese and revise the route in conversation. A guided form offers the same controls without an API key.

## What the agent can check

The agent can look up a place, inspect the last route, or test a candidate before proposing a plan. Each turn allows up to four tool calls. The tools return measurements without sending route geometry or device coordinates back to the model.

In the San Francisco pilot, I used the same routing engine for agent trials on the server and final planning in the browser. Both paths check endpoints, distance, mapped stairs, repeated segments, and shoreline coverage. The conversational interface supports OpenAI, DeepSeek, and OpenRouter.

## Handling conflicting requests

The router searches for loops, out-and-backs, and point-to-point routes. It converts time to distance using the runner’s pace or a stated default. A distance target allows a tolerance of 5% or 1 km, whichever is smaller. A hard upper limit uses the unrounded distance.

Runners can treat waterfront access as a preference, request a mostly coastal run, or require every segment to qualify. If the constraints conflict, Ranno can offer up to three checked alternatives and show what each would change. The runner chooses whether to accept one.

## From map to run

I ranked eligible routes by shape, retracing, nearby water and restrooms, and preferences for terrain, paving, and traffic signals. The results show estimated moving time, repeated distance, shoreline coverage, and the longest stretch suitable for steady running based on available grade and interruption data.

Runners can save places, reopen the last route, export a GPX track, or follow it with the app open. The track stays fixed. Off-route or low-accuracy locations do not advance progress. When a runner rejoins a loop at an ambiguous point, the app asks which leg they are on.

## What the route checks found

I tested two different questions. Did the route satisfy the request? And did its reported length match the distance calculated independently from the returned coordinates?

| Fixed test cases | San Francisco | Regional California |
| --- | ---: | ---: |
| Requests | 90 | 29 |
| Direct matches | 76 | 24 |
| Requests with alternatives | 14 | 5 |
| Returned tracks | 94 | 31 |
| Largest distance discrepancy | 4.55 m | 11.77 m |

One Ocean Beach request required the entire run to stay on the waterfront. Ranno offered a 4.791 km waterfront route starting 619 m from the requested entrance. It showed that walk separately so the runner could decide whether to move the start.

These checks measure agreement with the returned track geometry. They cannot tell me how closely a GPS watch will follow the same path on a real run.

## Pilot limits

The original October 2025 prototype used the Chrome Prompt API, Gemini Nano, and Google Maps. The architecture diagram shows the San Francisco pilot. The California version also uses a statewide road and terrain database. Lamp records and historical incident reports inform ranking, but they cannot establish current lighting or personal safety. Live closures and facility access remain unverified, and grade and duration are estimates.
