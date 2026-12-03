---
title: "Ranno: Conversational Running Route Planner"
description: "Built a San Francisco running planner that combines a tool-using AI agent with a shared local routing engine, verifies route constraints, explains measured trade-offs, and supports GPX export and foreground route following."
tags: ["AI Agents", "Graph Routing", "OpenStreetMap", "JavaScript"]
date: "Oct 2025 – Nov 2026"
publishDate: 2025-10-15
---

<figure>
  <a href="/projects/1-ranno-ai/architecture.png" target="_blank" rel="noopener noreferrer" aria-label="Open architecture diagram at full size">
    <img src="/projects/1-ranno-ai/architecture.png" sizes="(min-width: 1080px) 1008px, 95vw" srcset="/optimized/projects-1-ranno-ai-architecture-480.webp 480w, /optimized/projects-1-ranno-ai-architecture-768.webp 768w, /optimized/projects-1-ranno-ai-architecture-1024.webp 1024w, /optimized/projects-1-ranno-ai-architecture-1752.webp 1752w" alt="Conversational and guided planning share a local route engine for constraint checks, preference ranking, measured explanations, and route following." width="1752" height="897" loading="eager" decoding="async" />
  </a>
  <figcaption>Conversational and guided planning share a local route engine for constraint checks, preference ranking, measured explanations, and route following. <a href="/projects/1-ranno-ai/architecture.png" target="_blank" rel="noopener noreferrer">View full size</a>.</figcaption>
</figure>

## From a request to a runnable route
“Give me a 30-minute loop, avoid stairs, and include some waterfront if there is time” combines a time budget, a route shape, a hard restriction, and an optional preference. Ranno turns these requirements into a measured route on a local snapshot of San Francisco’s pedestrian network.

The current pilot supports English and Chinese, conversational revisions, and a guided planner that works without an API key. Both interfaces use the same local routing engine.

<figure>
  <a href="/projects/1-ranno-ai/home.png" aria-label="View the Ranno home screen at full size">
    <img src="/projects/1-ranno-ai/home.png" sizes="(min-width: 1080px) 1008px, 95vw" srcset="/optimized/projects-1-ranno-ai-home-480.webp 480w, /optimized/projects-1-ranno-ai-home-768.webp 768w, /optimized/projects-1-ranno-ai-home-1024.webp 1024w, /optimized/projects-1-ranno-ai-home-1320.webp 1320w" alt="The Ranno running agent with a waterfront loop request in the prompt box beside the San Francisco map." width="1320" height="960" loading="lazy" />
  </a>
  <figcaption>A runner asks for a 30-minute waterfront loop from the Ferry Building in the conversational planner. Map data © OpenStreetMap contributors.</figcaption>
</figure>

## An agent grounded in local tools
The conversational planner supports OpenAI, DeepSeek, and OpenRouter. It can search the local place index, inspect measurements from the previous route, or trial a candidate route before returning a structured request. Each turn allows up to four tool steps; a straightforward request can go directly to final planning.

The model interprets the request, while the local router checks the final plan. Tool observations return compact measurements rather than route geometry or device coordinates. The guided form provides the same planning controls without a model call.

## Route search, constraints, and trade-offs
The engine searches pedestrian edges for loops, out-and-backs, and point-to-point routes. It checks endpoints, distance limits, mapped stairs, repeated edges, and requested shoreline coverage before ranking candidates. Time budgets become distance limits using the supplied pace, or an explicitly stated default pace.

Ordinary distance targets use a tolerance of the smaller of 5% and 1 km; explicit upper limits use unrounded distance. Shoreline preferences distinguish optional waterfront, mostly coastal routes, and routes whose every edge qualifies as coastal. If requirements conflict, the planner can present up to three verified alternatives and show which requirements would change. The runner must accept an alternative before it replaces the route.

Among eligible candidates, ranking considers route shape and retracing, nearby drinking water and restrooms, and requested terrain, paving, or signal preferences. Municipal lamp records and historical robbery and assault reports also contribute contextual evidence during routing. Unlike the archived demo, these factors are not limited to a summary computed after a Google Directions request.

## Explain the route and take it outside
The results view connects the map to measured distance, estimated moving time, shoreline coverage, repeated distance, facility offsets, and terrain estimates. It also identifies a longest steady stretch using mapped grade and interruption criteria, with unknown coverage handled explicitly.

Runners can save places, reopen their last route, export or share a GPX track, and use foreground location tracking. Following keeps the planned track fixed; low-accuracy and off-route fixes do not advance progress, and ambiguous rejoining points require a leg selection.

## Engineering focus
The implementation separates language interpretation, structured requests, graph search, and route presentation. Browser-side final planning and server-side agent trials reuse the same planner and alternatives logic, so the agent’s tools are grounded in the route engine used by the interface.

The original October 2025 prototype used Chrome Prompt API, Gemini Nano, and Google Maps. It is retained in the repository’s legacy directory; the current pilot uses the local pedestrian graph and provider-backed agent described here.

## Pilot scope
The project uses bundled map and contextual-data snapshots. Facility access, live closures, actual lighting, and individual safety are not verified. Historical incident proximity and mapped lamp coverage are contextual signals, not a prediction of a runner’s risk. Terrain-derived grades and pace-based durations remain estimates.
