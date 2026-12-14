# Adding a CMS

Right now you edit content by editing files in `src/content/`. A **CMS** gives a browser-based editor
to the same files: useful when someone else (a curator, a client) needs to update texts without touching code.

This project is set up for **Pages CMS** (https://pagescms.org): free, open source, nothing to install
or host. Your content stays as Markdown files in your GitHub repository; each save in the CMS is a Git
commit, and Cloudflare redeploys automatically.

## Connect it

1. Make sure your project is on GitHub and deploys automatically (see `deploy.md`).
2. Go to https://app.pagescms.org and sign in with GitHub.
3. Install the Pages CMS GitHub app when asked, and give it access to your repository only.
4. Open your repository. The editor is built from `.pages.yml` in the project root: you'll see
   **Chapters** and **Objects**, with a form field for each schema field.
5. To let someone else edit, invite them from the repository settings in Pages CMS. They don't need to
   know Git.

## Keep the two configs in sync

There are two descriptions of your content:

- `src/content.config.ts`: what Astro **requires** (the schema, checked at build time)
- `.pages.yml`: what the CMS **shows** in its forms

When you add or rename a field in one, change the other. If they disagree, the CMS can save something
the build rejects. You'll see the error in the Cloudflare build log, and the live site keeps the last
working version.

## Check after connecting

Edit one chapter in the CMS, save, and look at the commit it creates on GitHub. Check that:

- images are saved under `src/assets/media/` and referenced as `"@assets/media/…"`
- the body text is still Markdown

If either looks different, adjust `media` or the `body` field in `.pages.yml` (see the Pages CMS docs),
or ask the agent: *"Pages CMS saved this file like this: … Fix .pages.yml so it matches our schema."*

## Alternatives

- **Keystatic**: Astro-native, richer editing, runs inside your project. Its GitHub mode needs more setup.
- **Sveltia CMS / Decap CMS**: an `/admin` page inside your own site.
- API-based CMSs (Sanity, Storyblok…) store content in their own database. They're powerful but a
  bigger step. Not needed for this course.
