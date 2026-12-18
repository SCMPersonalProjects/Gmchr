# gmchr.com

Static website for GMC HR by Click2HR: HR for companies setting up in Gelephu Mindfulness City, Bhutan.

- `index.html` - homepage
- `about.html` - Danielle's full story
- `assets/` - photos

## Deploy
Pushing to `main` deploys automatically: a GitHub Action joins the tailnet (`tag:ci`) and calls the Coolify deploy webhook. Hosted on the Hostinger VPS via Coolify, behind Cloudflare (proxied DNS).

Secrets (repo > Settings > Secrets > Actions): `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET`, `COOLIFY_TOKEN`, `COOLIFY_WEBHOOK`.
