# Editing posts in Decap CMS

The editor is at **https://dotwisee.arkionlabs.in/admin**. It reads and writes the same files as everything else:
`content/posts/<slug>.md`, in the format of [POSTING.md](POSTING.md).

- **Publish** commits the post straight to `main`. Vercel rebuilds and the post is live in about a minute,
  on the homepage, on `/posts`, on its topic pages, in the sitemap and in the RSS feed.
- There is no review queue. To keep a post hidden, switch on **Draft** before publishing (or give it a future date).
- The body opens in **Markdown** mode so pasted text is saved exactly. Switch to **Rich Text** for buttons and the
  **+ → Chart** block. (If a chart typed in Rich Text mode gets escaped, the site repairs it and `npm run check`
  warns about it.)
- Images uploaded in the editor go to `public/images/posts/`.

## One-time setup (about 5 minutes)

1. **Create a GitHub OAuth App**: GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
   - Application name: `Dotwisee CMS`
   - Homepage URL: `https://dotwisee.arkionlabs.in`
   - Authorization callback URL: `https://dotwisee.arkionlabs.in/api/callback`
   - Click **Register**, then **Generate a new client secret**.
2. **Add two environment variables in Vercel** (Project → Settings → Environment Variables, Production):
   - `GITHUB_OAUTH_CLIENT_ID` = the app's Client ID
   - `GITHUB_OAUTH_CLIENT_SECRET` = the secret from step 1
3. **Redeploy** (Deployments → ⋯ → Redeploy), open `/admin`, and click **Login with GitHub**.

Only GitHub accounts with write access to `AnimeshJha97/dotwisee` can publish; GitHub enforces that.

If the site address changes, update `base_url` and `site_url` in `public/admin/config.yml` and the callback URL
in the OAuth App.

## Editing on your own computer (no GitHub sign-in)

```bash
npm run dev            # terminal 1
npx decap-server       # terminal 2
```

Open http://localhost:3000/admin. Changes are written to your local files; commit them yourself.

## How a post becomes a Google result

| Field in the editor | Where it shows |
| --- | --- |
| Title | Page headline, browser tab and Google title (`<title>Title \| Dotwisee</title>`), share cards |
| Summary | Line under the headline, homepage card, Google description, share cards |
| Publish date / Updated on | Date on the page, `datePublished`/`dateModified` for Google, sitemap `lastmod` |
| Tags | Topic label and topic pages, keywords |
| Sources | Source list on the page and `isBasedOn` in the article markup |
| Preview image | Share image (otherwise one is drawn from the title and chart) |

Each build regenerates `/sitemap.xml` and `/feed.xml`, so search engines find new posts on their next crawl.
Keep titles around 50–65 characters and summaries around 120–160; `npm run check` warns when they are off.
