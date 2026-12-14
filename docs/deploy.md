# Publishing your site (free)

The site is **static**: `npm run build` produces plain files in `dist/`. Cloudflare serves those files
from its global network, free. You get an address like `https://my-wd27-site.<account>.workers.dev`.

## Before the first deploy

1. In `wrangler.jsonc`, change `"name"` to your project's name (lowercase, dashes, no spaces).
2. In `astro.config.mjs`, set `site` to your future address (you can fix it after the first deploy).
3. Make sure `npm run build` passes locally, then commit and push.

## Option A: automatic deploys from GitHub (recommended)

Set it up once; after that, every `git push` publishes.

1. Log in to the Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository**.
2. Connect your GitHub account and pick your repository.
3. Settings:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. Click **Deploy**. The first build takes a minute or two. The dashboard shows the live address.

From now on: push → Cloudflare builds → the site updates. If something fails, the build log in the
dashboard shows the same error `npm run build` would show on your computer.

Cloudflare's dashboard changes from time to time; if the buttons look different, look for
"connect a Git repository" under Workers & Pages.

## Option B: deploy from your computer

```bash
npx wrangler login   # once: opens the browser to log in to Cloudflare
npm run deploy       # builds and uploads
```

Good for a quick test. For the real project use option A, so the published site always matches what's on GitHub.

## A custom domain (optional, about $10–15 a year)

1. Buy a domain. Cloudflare Registrar sells at cost, or use any registrar.
2. Dashboard → your Worker → **Settings** → **Domains & Routes** → **Add** → **Custom domain**.
3. If the domain is registered elsewhere, add it to Cloudflare first and change its nameservers to the
   ones Cloudflare gives you. That's the DNS step; it can take a few hours.
4. Update `site` in `astro.config.mjs` to the new address.

## Other free hosts

The same `dist/` folder works on **Netlify**, **Vercel** or **GitHub Pages**, with the same build command
(`npm run build`) and output folder (`dist`). Only `wrangler.jsonc` is Cloudflare-specific.
