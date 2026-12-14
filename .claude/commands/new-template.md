---
description: Add a new kind of content (collection + layout + route)
argument-hint: <name, e.g. "people" or "events"> [figma frame link]
---

Add a new kind of content to the site: $ARGUMENTS

Before writing code, ask the student (briefly) what fields this content has and how it relates to
existing content (e.g. a chapter can reference people). Then, step by step, explaining each step:

1. Add a collection with a schema in `src/content.config.ts`.
2. Create `src/content/<name>/` with two or three example entries (real content if the student has it).
3. Create a layout in `src/layouts/` (from the Figma frame if one was given) using tokens and logical properties.
4. Create the route `src/pages/<name>/[id].astro`, plus an index page only if the design calls for one.
5. Add the matching collection to `.pages.yml` so the CMS stays in sync.
6. Run `npm run build` and show the student the new URLs.
