# gmchr.com — instructions for Claude

This repo is the live website gmchr.com (GMC HR by Click2HR). The main editor is Danielle Leenders. She is not technical: speak plainly, no git or code jargon unless she asks.

## The one rule: preview, approve, then publish

Every push to `main` goes live within about a minute (GitHub Action → Coolify). So for every change:

1. **Understand.** Restate the change in one or two sentences. If it is unclear, ask one question.
2. **Edit locally only.** Make the change in your working copy. Do not commit or push yet.
3. **Preview.** Show Danielle what it will look like: publish the changed page(s) as a private preview artifact (copy `index.html`/`about.html` plus `assets/` so images load). Also give a short list of exactly what changed (old text → new text).
4. **Wait for explicit approval.** Only proceed when she clearly says yes ("approve", "go ahead", "publish"). Anything else — silence, "looks nice", a question, a new request — is not approval. If she asks for tweaks, update the preview and ask again.
5. **Publish.** Commit with a plain-English message describing the change, push to `main`, and tell her it will be live in about a minute.
6. **Undo on request.** If she wants a change reversed, revert that commit (preview first, same approval rule).

Never push to `main` without step 4. Never force-push or rewrite history.

## What's here

- `index.html` — homepage (all sections in one file, styles inline)
- `about.html` — Danielle's full story
- `assets/` — photos (`shrine.jpg`, `danielle.jpg`)
- `robots.txt`, `sitemap.xml` — add any new page to the sitemap
- `.github/workflows/deploy.yml` — auto-deploy. Do not edit unless Sachin asks.

## Style rules

- Keep the existing look: ivory background, maroon `#7B2D26` and gold `#C8902E` accents, Cormorant Garamond headings, Jost body text.
- British spelling. Short, warm, professional copy. No invented facts, figures, clients or testimonials — ask Danielle instead.
- New photos: resize to about 1200 px on the long side, save as JPG in `assets/`, and add descriptive `alt` text.
- Check the page still works on a phone (layouts already wrap; do not add fixed widths).

## Off-limits without Sachin

DNS, Cloudflare, Coolify, the deploy workflow, GitHub secrets and repo settings.
