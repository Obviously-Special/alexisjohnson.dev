# alexisjohnson.dev

The source for [alexisjohnson.dev](https://alexisjohnson.dev): Alexis Johnson's website and blog.

## Writing a post

There are three ways to publish a post. Each one puts a Markdown file in `src/content/posts/`, and Cloudflare rebuilds the site about a minute later.

### On the website

1. Go to [alexisjohnson.dev/admin](https://alexisjohnson.dev/admin/).
2. Choose **Sign In Using Access Token**. The first time, you need a token: [create a fine-grained personal access token on GitHub](https://github.com/settings/personal-access-tokens/new) that can only access the `alexisjohnson.dev` repository, with **Contents** set to **Read and write**. Paste it in. The editor keeps it in that browser only.
3. Open **Posts**, choose **New Post**, write, and save. Saving commits the post to `main`, which publishes it. Tick **Draft** to save a post without publishing it.

Images you add are stored in `public/images/posts/`.

### On GitHub

Open `src/content/posts/` in the repository and choose **Add file**. Name the file `YYYY-MM-DD-short-title.md` and start it like this:

```markdown
---
title: My post title
description: One or two sentences for the home page and the RSS feed.
date: 2026-12-07
tags:
  - games
---

The post, in Markdown.
```

The part after the date becomes the address: `2026-12-07-short-title.md` is published at `/writing/short-title/`.

### Ask Claude

Send the text and any images, and ask for the post to be published.

## Pages

`/about`, `/now`, `/changelog` and `/colophon` are Markdown files in `src/content/pages/`. Add a file there, such as `uses.md`, and it appears at `/uses/` with a link in the footer. The `order` field sets its place in the footer.

## Running it on your computer

You need Node 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321, with drafts shown
npm run preview  # builds the site and serves it the way Cloudflare does
```

## How it deploys

Every push to `main` makes Cloudflare run `npx wrangler deploy`. That runs the build command in `wrangler.jsonc` and uploads the `dist` folder. `.node-version` sets the Node version Cloudflare builds with.

## Details

- Pixel art in a post stays crisp when the image's file name contains `pixel`.
- The pixel font used for the name, the years and the 404 page is in `src/lib/pixelfont.ts`.
- Code blocks are coloured by `src/lib/code-themes.mjs`. Every colour passes WCAG AA contrast.
- The editor at `/admin` is [Sveltia CMS](https://github.com/sveltia/sveltia-cms), pinned to one version with an integrity hash in `public/admin/index.html`.
- Dependencies are pinned to exact versions, all published at least two weeks before they were added.
