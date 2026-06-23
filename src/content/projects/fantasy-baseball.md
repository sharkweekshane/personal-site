---
title: 'Fantasy Baseball Analytics'
description: 'A self-updating dashboard for my ESPN fantasy baseball league — standings, category records, and season history, refreshed automatically throughout the day.'
pubDate: 'Jun 20 2026'
techStack: ['Python', 'ESPN API', 'GitHub Actions', 'Static HTML']
---

My fantasy baseball league — *The Sandlot* — is a head-to-head, most-categories format, and I wanted a single place to see how everyone was actually doing without squinting at the ESPN app. So I built one.

## What it does

- Pulls live league data from the **ESPN fantasy API** and turns it into a clean, fast **static HTML dashboard**.
- Tracks current standings, category records, and weekly category values across managers.
- Keeps **season history** so we can argue about past years with actual numbers.
- Rebuilds itself **three times a day** via a scheduled GitHub Actions workflow — no servers, no manual steps.

## How it's built

It's intentionally lightweight: plain Python (`requests` + a templating step) generates the HTML, and GitHub Actions handles the scheduled refresh and deploy. No database and no heavy framework — just a pipeline that runs, renders, and ships.

It's the kind of project that's far bigger than a 10-person league strictly requires, which is exactly why it was fun to build.
