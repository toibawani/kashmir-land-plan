# Host Move Comparison: GitHub Pages vs Cloudflare Pages/Netlify

## Summary

This app is a static/offline-first PWA for J&K farmers. No backend, no login, no tracking. The content is land-plan forms, visit cards, and exported plans stored locally in the browser.

## GitHub Pages

### Current hosting

- The app is already deployed to GitHub Pages at `https://toibawani.github.io/kashmir-land-plan/`.
- Served from the `main` branch via GitHub Actions or manual push.
- No custom domain configured (uses the default `toibawani.github.io/kashmir-land-plan/` URL).

### _headers requirements

GitHub Pages serves static assets. To add caching headers, create a `/public/_headers` file:

```
/*:
  Cache-Control: public, max-age=31536000, immutable
*/
```

Or more selectively for JS/CSS/HTML.

### Preview URLs

- PR previews are not natively supported on GitHub Pages.
- The only URL is the production site from `main`.

### Printed-URL risk

- The printed URL is the GitHub Pages URL: `https://toibawani.github.io/kashmir-land-plan/`.
- Service worker caching (CACHE_VERSION mlmp-v45) means the app works offline after the first load.
- If the GitHub repo changes, the service worker must be updated (new CACHE_VERSION triggers update).

### Cost

- Free for public repos. No extra cost.

### Limitations

- No PR preview URLs.
- No easy way to serve a "staging" environment without a separate branch.
- No built-in CDN beyond GitHub's infrastructure.

## Cloudflare Pages

### Hosting

- Deploy from a Git repo to a Cloudflare Pages site.
- Each commit creates a preview URL (e.g., `https://kashmir-land-plan-xyz.xyz/`).
- Production URL is the main domain.

### _headers requirements

Create `/public/_headers` in the build output:

```
/*:
  Cache-Control: public, max-age=31536000, immutable
*/
```

Cloudflare automatically adds HTTP/2 and TLS.

### Preview URLs

- Every commit to a branch creates an automatic preview URL.
- Preview URLs are shared via the Cloudflare dashboard.
- Preview environments are isolated per branch.

### Printed-URL risk

- Printed URL can be the preview URL or the production URL.
- Service worker caches are per-deployment; a new deploy updates CACHE_VERSION and forces refresh.
- Cloudflare's CDN ensures fast global delivery.

### Cost

- Free tier available. Paid plans for higher traffic or custom domains.
- Cloudflare's edge network provides built-in DDoS protection and WAF.

### Advantages over GitHub Pages

- Preview URLs per branch.
- Built-in CDN with global edge network.
- Better support for service worker updates via asset hashing.
- WAF and security headers easy to configure.

## Netlify

### Hosting

- Deploy from a Git repo to Netlify.
- Similar to Cloudflare Pages: preview URLs per commit, production URL.

### _headers requirements

Create `/public/_headers`:

```
/*:
  Cache-Control: public, max-age=31536000, immutable
*/
```

### Preview URLs

- Branch deploys create preview URLs (e.g., `https://kashmir-land-plan--username.netlify.app`).
- Preview URLs are displayed in the Netlify dashboard.

### Printed-URL risk

- Similar to Cloudflare: printed URL can be preview or production.
- Service worker update on new deploy.

### Cost

- Free tier with 100 GB/month bandwidth.
- Additional features (form handling, identity) require paid plans.

## Comparison Summary

| Feature | GitHub Pages | Cloudflare Pages | Netlify |
|---------|-----------|-----------------|---------|
| Preview URLs | No | Yes | Yes |
| Custom domains | Yes | Yes | Yes |
| _headers control | Full | Full | Full |
| CDN/global edge | Limited | Yes (Cloudflare) | Yes |
| Service worker updates | Via CACHE_VERSION | Easy (asset hash) | Easy (asset hash) |
| Cost (free tier) | Free | Free | Free (100 GB/mo) |
| Service worker "kill switch" | Manual cache clear | Easy (new deploy) | Easy (new deploy) |

## Recommendation

**Don't move anything.** The app is already deployed and working on GitHub Pages at `https://toibawani.github.io/kashmir-land-plan/`.

Reasons to stay:

1. **No budget for change** - JS at 138.1 of 138.7 KB; every byte counts.
2. **No backend needed** - Static hosting is sufficient; no DB/R2/auth hosting required.
3. **Live URL works** - `https://toibawani.github.io/kashmir-land-plan/` serves current content with no console errors.
4. **Service worker already handles offline** - CACHE_VERSION bump strategy works.
5. **Part B audit says "Later"** for any hosting migration - no concrete trigger.

If a move is ever needed:

1. Cloudflare Pages gives the best developer experience (preview URLs, global CDN).
2. Netlify is a close second with good free tier.
3. GitHub Pages stay as-is if the team is already workflow-integrated with GitHub.

## Action items (deferred)

- No action needed. Keep current GitHub Pages deployment.
- If a host move is decided, create a new repo on the target platform, update the CI/CD, and migrate the domain.