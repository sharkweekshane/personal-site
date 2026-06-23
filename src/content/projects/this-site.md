---
title: 'This website'
description: 'A fast, static personal site built with Astro and deployed to GitHub Pages — the thing you are looking at right now.'
pubDate: 'Jun 23 2026'
techStack: ['Astro', 'TypeScript', 'CSS', 'GitHub Pages']
repoUrl: 'https://github.com/sharkweekshane/personal-site'
liveUrl: 'https://sharkweekshane.github.io/personal-site/'
---

This site is built with [Astro](https://astro.build/), which ships almost no JavaScript by default — pages are rendered to static HTML at build time, so it loads fast and stays cheap to host.

## Notes

- **Content collections** for blog posts and projects, with typed frontmatter so a typo in a date or a missing field fails the build instead of shipping broken.
- A small **design system** in CSS custom properties with a light/dark theme that respects your OS preference and remembers your choice.
- Self-hosted fonts, an RSS feed, a sitemap, and Open Graph metadata — handled at build time.
- Deployed automatically to **GitHub Pages** on every push to `main`.

The source is on [GitHub](https://github.com/sharkweekshane/personal-site) if you'd like to poke around.
