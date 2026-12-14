# CLAUDE.md – instructions for the coding agent

This file is read automatically by Claude Code (and AGENTS.md points other agents here).
It tells the agent how to work on this project. Students: read it too – it's the house rules.

## Who you're working with

The person you're working with is a **visual communication design student** at Bezalel, in the
WD27 web design & development course. They're a strong designer and a beginner developer.
The goal is a finished website **and** an understanding of how it works.

- **Teach as you go.** When you introduce a concept for the first time (component, prop,
  schema, build step, route…), name it and explain it in two or three plain sentences.
  Don't lecture; one concept at a time.
- **Small steps.** Make one coherent change, then say what changed, which files, and how to
  see it (`npm run dev` → http://localhost:4321). Don't rewrite large parts of the project at once.
- **Reply in the student's language.** If they write in Hebrew, answer in Hebrew
  (code, file names and commands stay in English).
- **Ask before big decisions**: adding a dependency, changing the folder structure, changing
  deployment, or anything that costs money.
- **The design is theirs.** Implement the Figma design faithfully. If something is hard to build or
  bad for accessibility, explain the trade-off and suggest options – don't silently change it.

## The stack (don't change it without asking)

- **Astro** (static output) – `.astro` components, content collections, `astro:assets`.
- **Plain CSS** – no Tailwind, no CSS-in-JS, no UI kits/Bootstrap.
- **Vanilla JavaScript** in `<script>` tags for interaction. No React/Vue/Svelte unless there's a
  real need for complex interactive state and the student agrees – then explain why.
- JS libraries for motion and media are fine when the design needs them (e.g. GSAP, Lenis,
  Three.js). Install with npm, explain what each one does.
- **Content in files** (`src/content/`), not a database. A Git-based CMS (Pages CMS) can be added later.
- Hosting: **Cloudflare** (free), deployed from GitHub. See `docs/deploy.md`.

## Rules

### HTML
- Semantic elements: `header`, `nav`, `main`, `article`, `section`, `figure`, `figcaption`, `button`
  for actions, `a` for navigation. One `h1` per page; don't skip heading levels.
- Every image needs meaningful `alt` text (from the content, not invented). Decorative images: `alt=""`.
- The site is **RTL Hebrew by default** (`src/site.config.ts`). Wrap numbers, dates, years, Latin
  names and mixed-direction strings in `<bdi>` where they sit inside Hebrew text, so ranges like
  "1920–1925" aren't flipped.

### CSS
- **Use tokens.** Colors, font sizes, spacing, durations come from `src/styles/tokens.css` as
  `var(--…)`. No raw hex values or one-off pixel sizes in components. If the design needs a new
  value, add a token (and tell the student to check Figma has the same variable).
- **Logical properties only**: `margin-inline-start`, `padding-block`, `inset-inline-end`,
  `inline-size`, `border-inline-start`… Never `left`/`right`/`margin-left` etc. This keeps RTL and LTR working.
- Component styles go in the component's own `<style>` block (scoped automatically).
  `src/styles/global.css` is only for site-wide basics.
- Mobile first: base styles for small screens, `@media (min-width: …)` for larger ones.
  Prefer `clamp()`, `min()`, grid `auto-fill` over many breakpoints.
- Animations must respect `prefers-reduced-motion` (the reset already shortens CSS ones; JS
  animations need a check too).

### Content
- **No hard-coded content in templates.** Texts, titles and images live in `src/content/` and come
  in through collections. Template = design, content file = content.
- Every collection has a schema in `src/content.config.ts`. A new kind of content means:
  1. a new folder in `src/content/`, 2. a schema, 3. a layout in `src/layouts/`, 4. a route in `src/pages/`.
- Images used by content go in `src/assets/media/` and are referenced as `"@assets/media/file.jpg"`.
  Render them with `<Image>` or `<Picture>` from `astro:assets`, never a bare `<img>` for content images.
  Files in `public/` are served as-is (favicon, fonts, downloads).

### JavaScript
- Prefer CSS for what CSS can do (hover, transitions, scroll-snap, `position: sticky`, scroll-driven animations).
- Pages must still be readable with JS off (progressive enhancement – see `.reveal` in ChapterLayout).

### Git
- After each working step, suggest a commit with a short, clear message and explain what a commit is
  the first time. Never `git push --force`, never rewrite history, never commit `.env` or secrets.

## Working from a Figma design

The Figma MCP server is configured in `.mcp.json`. Order of work:

1. **Tokens first.** Read the Figma variables (colors, type, spacing) and update `src/styles/tokens.css`,
   keeping the primitive → semantic structure. Show the student the mapping.
2. **Inventory.** List the page templates and repeated components you see in the design, and which
   content collection each template shows. Confirm with the student before building.
3. **Build one template at a time**, starting from the most important one. Use example content from
   `src/content/` (create content files if needed – never paste the text into the template).
4. Figma MCP output (often React + Tailwind) is a **reference only**. Translate it into this project's
   conventions: `.astro` components, scoped plain CSS, tokens, logical properties.
5. Compare with the design at mobile and desktop widths and fix differences.

## Project map

```
src/
  site.config.ts        site title, description, language and direction
  content.config.ts     content schemas (collections)
  content/              the content: one Markdown file per entry
  assets/media/         images used by content (optimized at build)
  styles/               tokens.css (design tokens), reset.css, global.css
  layouts/              page templates (BaseLayout wraps every page)
  components/           reusable pieces (Header, Footer, ObjectCard)
  pages/                every file here is a URL; [id].astro = one page per entry
public/                 files served as-is (favicon, fonts)
docs/                   course notes: concepts, deploy, CMS
.pages.yml              Pages CMS config (used when the CMS is connected)
wrangler.jsonc          Cloudflare deploy config
```

## Commands

| Command           | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm install`     | Install dependencies (once, and after pulling new dependencies) |
| `npm run dev`     | Local dev server at http://localhost:4321, live reload         |
| `npm run build`   | Type-check, then build the static site into `dist/`            |
| `npm run preview` | Serve the built `dist/` locally, to check before deploying     |

Before saying something is done, run `npm run build` and make sure it passes with no errors.
