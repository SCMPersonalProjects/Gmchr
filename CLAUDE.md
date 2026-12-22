# gmchr.com: instructions for Claude

This repo is the live website gmchr.com (GMC HR by Click2HR). The main editor is Danielle Leenders. She is not technical: speak plainly, no git or code jargon unless she asks.

## The one rule: preview, approve, then publish

Every push to `main` goes live within about a minute (GitHub Action → Coolify). So for every change:

1. **Understand.** Restate the change in one or two sentences. If it is unclear, ask one question.
2. **Edit locally only.** Make the change in your working copy. Do not commit or push yet.
3. **Preview.** Show Danielle what it will look like: publish the changed page(s) as a private preview artifact (copy `index.html`/`about.html` plus `assets/` so images load). Also give a short list of exactly what changed (old text → new text).
4. **Wait for explicit approval.** Only proceed when she clearly says yes ("approve", "go ahead", "publish"). Anything else: silence, "looks nice", a question, a new request: is not approval. If she asks for tweaks, update the preview and ask again.
5. **Publish.** Commit with a plain-English message describing the change, push to `main`, and tell her it will be live in about a minute.
6. **Undo on request.** If she wants a change reversed, revert that commit (preview first, same approval rule).

Never push to `main` without step 4. Never force-push or rewrite history.

## What's here

- `index.html`: homepage (all sections in one file, styles inline)
- `about.html`: Danielle's full story
- `assets/`: photos (`shrine.jpg`, `danielle.jpg`)
- `robots.txt`, `sitemap.xml`: add any new page to the sitemap
- `.github/workflows/deploy.yml`: auto-deploy. Do not edit unless Sachin asks.

## Style rules

- Keep the existing look: ivory background, maroon `#7B2D26` and gold `#C8902E` accents, Cormorant Garamond headings, Jost body text.
- British spelling. Short, warm, professional copy. Do not use em dashes. No invented facts, figures, clients or testimonials; ask Danielle instead.
- New photos: resize to about 1200 px on the long side, save as JPG in `assets/`, and add descriptive `alt` text.
- Check the page still works on a phone (layouts already wrap; do not add fixed widths).

## Approved homepage positioning (22 December 2026)

- Use the headline “HR for businesses building teams in Bhutan’s Gelephu Mindfulness City.”
- Describe Mindful HR Bhutan as an initiative of Click2HR, a Singapore-based international HR services company. Lead with practical HR services, not tentative aspirations. Keep the brand tagline as secondary copy.
- Keep HR Department as a Service, with Establish, Operate and Develop. Operate (ongoing HR administration, payroll, reporting, lifecycle and authorities/vendor liaison) is the commercial core. Establish includes vendor selection and negotiation; HR Engineering includes systems integration and liaison with implementation partners. Develop focuses on Bhutan-relevant talent, localisation, knowledge transfer, cultural integration and GNH-inspired employment projects. Do not claim established Bhutan-based teams or partnerships.
- Keep the existing photographs, colours, fonts and visual identity. The common footer should state that we are independent and not affiliated with the Gelephu Mindfulness City Authority. Our Approach links to the services section.

## Standing rules for every Insights publication

- Give every article table a visible outer border and a single line between all rows and columns, including header cells. Use the shared Insights stylesheet, warm neutral borders, clear header contrast and semantic row and column headings. Check each table on desktop, tablet and narrow phones. Keep text readable and use a scrollable table wrapper if needed to prevent page overflow.
- Before publishing a new article, review the full Insights catalogue in both directions. Link from the new article to relevant earlier coverage and revisit older articles for passages where the new piece would help readers. Add contextual links using descriptive words where they fit naturally. Preserve primary sources, avoid repetitive links and skip weak connections. No minimum count or automatic reciprocal links.
- Include edits to older articles in the same approval preview. Identify each affected article and destination, test the links and verify them again after publication.

## Off-limits without Sachin

DNS, Cloudflare, Coolify, the deploy workflow, GitHub secrets and repo settings.
