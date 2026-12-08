# Claude Mini — Website

Static website for **Claude Mini v1.0.0** — a lightweight, floating, always-on-top window for the real Claude website (claude.ai/new) on Windows 10/11. No API, no separate login.

Live site: `https://debbrotokumark.github.io/Claude-Mini/`

## Files

| File | What it is |
|---|---|
| `index.html` | Home page — hero, features, how it works, screenshots, shortcuts, free pricing, FAQ, download, contact |
| `docs.html` | Full documentation — install, shortcuts, settings, compact mode, tray, security & privacy, troubleshooting, build from source, FAQ |
| `assets/lang.js` | Bilingual EN / বাংলা language switcher |
| `assets/icon.png` | Claude Mini logo (512×512) |
| `assets/screenshot-desktop.png` | Floating compact window on a Windows 11 desktop |
| `assets/screenshot-expanded.png` | Expanded window — real claude.ai/new view |
| `assets/screenshot-settings.png` | Settings window |
| `robots.txt` | Search engine crawl rules + sitemap location |
| `sitemap.xml` | XML sitemap for Google / Bing indexing |
| `site.webmanifest` | Web app manifest and icon metadata |
| `.nojekyll` | Tells GitHub Pages to serve files as-is (no Jekyll processing) |

No JavaScript or CSS is loaded from outside the site except Google Fonts (Plus Jakarta Sans + Inter + Hind Siliguri). There is no backend, no tracking, no form that sends data anywhere.

## Updating the SEO site URL

Canonical links, Open Graph image URLs, JSON-LD, `robots.txt`, and `sitemap.xml` are configured for `https://debbrotokumark.github.io/Claude-Mini/`. If the GitHub Pages URL ever changes, search-and-replace `https://debbrotokumark.github.io/Claude-Mini` across `index.html`, `docs.html`, `robots.txt`, and `sitemap.xml`.

## Deploy free on GitHub Pages

1. Create a new repository on GitHub, e.g. `claude-mini-website` (public).
2. Upload **all files in this folder** to the repository — keep the folder structure (`assets/` must stay a subfolder). Easiest: unzip `claude-mini-website.zip` and drag the contents into the GitHub web upload, or:
   ```bash
   git init
   git add .
   git commit -m "Claude Mini website"
   git branch -M main
   git remote add origin https://github.com/<username>/claude-mini-website.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. Wait 1–2 minutes. Your site will be live at:
   `https://<username>.github.io/claude-mini-website/`
   (replace `<username>` and the repo name with yours).

## Updating the download link

Every Download button points to one Google Drive folder:

```
https://drive.google.com/drive/folders/1uAfL9MfZquc8XaQe8KqxWneo4FxhfcLq?usp=sharing
```

To change it, search-and-replace that exact URL in `index.html` and `docs.html` (it appears in the navbar, hero, pricing card, download section, footer, and docs sidebar/sections). Do not change the `claude.ai/new` link — that is the product's home page, not a download.

## Updating the screenshots / version

- Replace the files in `assets/` with new screenshots using the **same filenames** — no HTML change needed.
- Bump the version in the navbar badge, hero badges, pricing card and footers in both HTML files (currently `v1.0.0`).

## Contact

Developer: **Debbroto Kumar Karmokar**
- Email: info.debkk@gmail.com
- Phone / WhatsApp: +880 1745-532992

## Disclaimer

Claude is a product of Anthropic. Claude Mini is an independent window wrapper and is not affiliated with or endorsed by Anthropic. Claude Mini itself is MIT licensed.
