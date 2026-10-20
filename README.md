# New Nest — Studio Website

Static site for **New Nest**, independent game studio. Plain HTML/CSS/JS — no build
step, no dependencies, no backend. Deploys anywhere that serves static files.

## Structure

```
website/
├── index.html        # single-page site (hero, games, studio, contact, footer)
├── css/style.css     # design system + all styles
├── js/main.js        # menu, scrollspy, reveal animations, easter egg
├── assets/           # real art from Endless Shuffle Defense + studio logo
├── fonts/            # self-hosted woff2 (VT323, Archivo, Bricolage Grotesque — OFL)
└── robots.txt
```

The pixel font (VT323) is the same one used in the game's UI. Screenshots are
optimized WebP crops of real App Store captures.

## Run locally

```bash
cd website
python -m http.server 8317
# → http://127.0.0.1:8317
```

Any static server works (`npx serve`, `php -S`, nginx, etc.).

## ⚠️ Before publishing — required configuration

All placeholders are intentional and clearly labeled; nothing fake ships.

| What | Where | Action |
|------|-------|--------|
| Contact email | `index.html` — `.contact-mail` | ✅ Real: `newnestgaming@gmail.com` |
| ESD store links | `index.html` — `.store-btns` | ✅ Live: Google Play + App Store badges |
| Social links | footer `.footer-nav` | No links exist yet — add `<a>` items only with real account URLs. |
| Open Graph / canonical / sitemap | done | ✅ Pointed at `https://newnestgaming.github.io/` |

## Deploy — GitHub Pages (newnestgaming.github.io)

The site is published from the repo `newnestgaming/newnestgaming.github.io`
(user/org Pages — `index.html` must sit at the repo **root**).

> **Important — don't lose `support.html`.** The store listings point at
> `https://newnestgaming.github.io/support.html`. The new branded `support.html`
> in this folder replaces the old one — make sure it goes up with the deploy or
> the store support URL will 404.

**Replace the old site via git:**

```bash
git clone https://github.com/newnestgaming/newnestgaming.github.io.git
cd newnestgaming.github.io
# delete everything in this folder EXCEPT the hidden .git directory
# then copy the CONTENTS of E:\Unity Projects\ESD\website\ into it
git add -A
git commit -m "Replace site: New Nest studio website"
git push
```

Or via the web UI: open the repo → **Add file → Upload files** → drag the
contents of `website/` in → Commit. Delete any leftover old files — anything
still in the repo stays publicly served.

User/org Pages deploys automatically on push — site is live in ~1 minute.
Verify under repo **Settings → Pages**.

## Notes

## Notes

- Plastic SCM: `website/` is not in `ignore.conf` — it will be tracked on check-in.
  Add `website` to `ignore.conf` if you'd rather keep it out of the game repo.
- Verified: Lighthouse 100 / 100 / 100, no console errors, no horizontal overflow
  at 390px / 820px / 1512px, `prefers-reduced-motion` respected.
