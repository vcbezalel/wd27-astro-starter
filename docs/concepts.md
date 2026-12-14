# Concepts

The ideas behind this project, in roughly the order you'll meet them. For each one, try to answer
the check question without the agent. If you can't, ask it: *"Explain <concept> using my project as the example."*

## 1. HTML and CSS: structure and appearance

HTML says **what** things are (a heading, a list, a figure with a caption). CSS says **how they look**.
Semantic HTML matters for screen readers, search engines and for your future self.

- Files: any `.astro` file, `src/styles/`
- Check: why is the chapter list an `<ol>` and not a stack of `<div>`s?

## 2. Design tokens

Named values (`--color-accent`, `--step-2`, `--space-m`) defined once and used everywhere: the
code version of your Figma variables. Change a token and the whole site follows.
Primitives say what a value *is*; semantic tokens say what it's *for*.

- Files: `src/styles/tokens.css`
- Check: to make the site dark, which lines would you change?

## 3. Logical properties and direction

`margin-inline-start` means "margin at the side where reading starts": right in Hebrew, left in
English. Writing CSS this way makes one stylesheet work for both directions. `<bdi>` isolates
numbers and Latin text inside Hebrew so they aren't scrambled.

- Files: `src/styles/global.css`, `src/site.config.ts`
- Check: what happens to the header if you switch `dir` to `'ltr'`?

## 4. Responsive design

One layout that adapts to any screen: fluid sizes (`clamp()`), flexible grids
(`auto-fill`, `minmax()`), and media queries where the layout really changes.

- Files: `tokens.css` (fluid type), `ChapterLayout.astro` (`.grid`)
- Check: how many columns does the object grid have at 400px? At 1200px? Why?

## 5. Components and props

A component is a reusable piece of UI. Props are its inputs. `ObjectCard` receives one object and
displays it; the chapter template uses it for each object.

- Files: `src/components/`
- Check: where would you change the card's design so it updates on every page?

## 6. Layouts and templates

A template is the design of a *kind* of page; the content fills it. Three chapters, one
`ChapterLayout`. This is how a site with 200 pages has only 5 designs.

- Files: `src/layouts/`
- Check: what's the difference between `BaseLayout` and `ChapterLayout`?

## 7. Content as data: collections and schemas

Content lives in files (Markdown with frontmatter), separate from design. A **schema** describes the
fields every entry must have. Astro checks it when you build, so a missing image fails loudly instead of quietly.
**References** link entries together (a chapter lists its objects).

- Files: `src/content.config.ts`, `src/content/`
- Check: add a field `location` to objects. What do you need to change, and where?

## 8. Routing

The file structure in `src/pages/` *is* the URL structure. `[id].astro` is a **dynamic route**:
one file that creates a page for every entry.

- Files: `src/pages/`
- Check: what URL does `src/content/objects/map.md` get, and which file decides that?

## 9. Build time vs. browser time

The code at the top of an `.astro` file (between `---`) runs **once, on your computer, at build
time**. A `<script>` runs **in each visitor's browser**. The built site is plain files, which is why it's fast,
safe and free to host.

- Files: `ChapterLayout.astro` (both kinds), `dist/` after `npm run build`
- Check: open `dist/chapters/01-opening/index.html`. Where did the frontmatter code go?

## 10. Images and performance

`<Image>` and `<Picture>` resize, compress and convert your images at build time, and the browser picks the right size.
A 5MB photo from the museum becomes a few small files.

- Files: `ObjectCard.astro`, `ChapterLayout.astro`
- Check: run `npm run build` and look at the image sizes it reports. What happened?

## 11. Version control (Git and GitHub)

Git records snapshots (**commits**) of your project, so you can go back, compare and work safely.
GitHub keeps a copy online, and it's what Cloudflare and the CMS connect to.

- Check: what's the difference between `commit` and `push`?

## 12. Deployment, domains and DNS

Deploying copies the built files to a server that's always on. **Continuous deployment** means it
happens automatically on every push. A **domain** is a human name; **DNS** is the phone book that
points it to the server.

- Files: `wrangler.jsonc`, `docs/deploy.md`
- Check: you pushed a change, but the live site didn't update. Where do you look?

## 13. CMS as an editing layer

A Git-based CMS is a friendly form on top of the same files: no database, no new server. Every save
is a commit, which triggers a deploy.

- Files: `.pages.yml`, `docs/cms.md`
- Check: someone edits a text in the CMS. What happens next, step by step, until it's live?
