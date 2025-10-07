
# Affiliate Showcase MVP (Starter Kit)

Includes:
- `public_showcase.html` → public page (skeletons, grid 4:5, empty state). Fetches `/public/:ref` or `/public/:ref/l/:slug` (demo fallback included).
- `dashboard_mock.html` → affiliate dashboard mock (create showcases, copy links).
- `shortener_server.js` → Node/Express shortener (HMAC clickId, aff propagation).

## Quick start (shortener)
```bash
npm init -y && npm i express cookie-parser
node shortener_server.js
# open http://localhost:3001/john/top → redirects to modelfeed.com with aff/click
```

## Colors / Look & Feel
Edit `theme.css` to match FANS.LA branding (uses `--accent: #E20074` by default).

## Next steps
- Replace demo JSON with your real `/public/:ref` API.
- Wire dashboard to back-end (create/edit showcases, add models, reorder).
- Deploy shortener under `sc.fans.la` (Cloudflare/Node).
