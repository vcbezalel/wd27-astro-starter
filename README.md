# WD27 Astro starter

Starter project for websites in the WD27 web design & development course (Bezalel, Visual Communication).

You'll build your site **locally first** with a coding agent (Claude Code or similar), from your Figma
design and example content, then publish it for free. Later you can add a CMS so the content can be edited in a browser.

- **Astro**: builds the site into plain HTML/CSS files
- **Plain CSS** with design tokens matching your Figma variables
- **Content collections**: your texts and images as files, separate from the design
- **GitHub**: version control and backup
- **Cloudflare**: free hosting and a public address
- **Pages CMS** (later): a browser-based editor for the same content files

The site is set up in **Hebrew, right-to-left**. For English, change `lang` and `dir` in `src/site.config.ts`.

---

## 1. One-time setup on your computer

Install:

1. **Node.js** 22.23 or newer: https://nodejs.org (the LTS version). Check with `node -v` in the Terminal.
2. **Git**: on a Mac, run `git --version` in the Terminal and follow the prompt to install it.
3. **VS Code**: https://code.visualstudio.com. When you open the project it suggests the Astro extension; install it.
4. **Claude Code**: https://claude.com/claude-code (or another coding agent).
5. A **GitHub** account (https://github.com) and a **Cloudflare** account (https://dash.cloudflare.com/sign-up). Both are free.

## 2. Start your project

On GitHub, click **Use this template → Create a new repository** and give it your project's name. Then in the Terminal:

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
npm run dev
```

Open http://localhost:4321. You should see the example site. Leave `npm run dev` running: every
time you save a file, the browser updates.

> Keep the project somewhere **outside** iCloud Drive or Dropbox (for example `~/Sites/`). Syncing
> `node_modules/` (thousands of small files) slows everything down and can corrupt it.

## 3. Work with the agent

Open the project folder in your terminal and start Claude Code (`claude`). It reads `CLAUDE.md`
automatically: the house rules for how to build and explain things.

**Connect Figma** (once): the project includes the Figma MCP server in `.mcp.json`. Claude Code asks
you to approve it the first time, then to log in to Figma (`/mcp` shows its status).

Prompts to start with:

1. *"Explain the structure of this project to me, folder by folder."*
2. *"Here's my Figma design: <link>. Read the variables and update tokens.css. Show me the mapping."*
3. *"List the page templates and components you see in the design, and which content each one shows."*
4. *"Let's build the chapter template from this frame: <link to frame>."*
5. *"Replace the example content with my content from <file/folder>."*

Slash commands included in this project:

- `/explain`: explains the last change you made together, for learning
- `/figma-tokens <figma link>`: syncs `tokens.css` with the Figma variables
- `/new-template <name>`: adds a new kind of content: collection, layout and route

**Commit often.** After each step that works: `git add -A && git commit -m "Describe the change"`, then
`git push`. (Or ask the agent to do it and explain.)

## 4. Publish

See **[docs/deploy.md](docs/deploy.md)**. In short: connect your GitHub repo to Cloudflare once,
and every `git push` publishes the site to `https://<name>.<account>.workers.dev`.

## 5. Add a CMS (when you're ready)

See **[docs/cms.md](docs/cms.md)**.

---

## Project map

```
src/
  site.config.ts        site title, description, language, direction
  content.config.ts     content schemas: what fields each kind of content has
  content/
    chapters/           one Markdown file per chapter
    objects/            one Markdown file per exhibition object
  assets/media/         images used by the content (optimized automatically)
  styles/
    tokens.css          design tokens: colors, type, spacing (mirror of Figma variables)
    reset.css           removes browser default styles
    global.css          site-wide typography and helpers
  layouts/              page templates
  components/           reusable pieces
  pages/                every file is a URL; [id].astro makes one page per content entry
public/                 files served as-is: favicon, fonts
docs/                   course notes
CLAUDE.md               instructions for the coding agent
```

## Commands

| Command           | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Local dev server at http://localhost:4321              |
| `npm run build`   | Check for errors and build the site into `dist/`       |
| `npm run preview` | Preview the built site locally                         |
| `npm run deploy`  | Build and publish to Cloudflare from your computer     |

## What you'll learn along the way

See **[docs/concepts.md](docs/concepts.md)**: the concepts behind each step, in the order you'll meet them.
