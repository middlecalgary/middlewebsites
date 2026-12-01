# Middle Websites

Marketing site for [middlewebsites.com](https://middlewebsites.com): web design for small businesses in Calgary, AB.

**Stack:** [Astro](https://astro.build) (static) · [Pages CMS](https://pagescms.org) for editing · [Cloudflare Pages](https://pages.cloudflare.com) for hosting · GitHub for source.

```
Edit in Pages CMS ──commit──▶ GitHub ──auto build──▶ Cloudflare Pages ──▶ middlewebsites.com
```

## Pages

| URL | What it is |
| --- | --- |
| `/` | Hero, short version of each service, 3-step strip, featured project (appears once you have one), quote band |
| `/services/` | The three services in full, with "How it works" at the bottom |
| `/pricing/` | Setup and monthly prices, what's included, FAQ |
| `/about/` | You, Calgary, and how you work with clients |
| `/portfolio/` | Websites you've built (friendly empty state if there are none) |
| `/contact/` | Quote form (business type, current website, what they need), email fallback, service area |
| `/thank-you/` | Shown after the form is sent. Not indexed, not in the sitemap. |

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs ./dist
```

## Where things live

All of this is editable in Pages CMS, so day-to-day changes don't need code.

| What | File(s) |
| --- | --- |
| Business name, email, form service, analytics, quote band | `src/content/site.json` |
| Text on each page | `src/content/pages/*.json` (home, services, pricing, portfolio, contact, thank-you) and `src/content/about.md` |
| Services (short + full text, checklist) | `src/content/services/*.md` |
| "How it works" steps | `src/content/steps/*.md` |
| Pricing cards | `src/content/plans/*.md` |
| Pricing FAQ | `src/content/faq/*.md` |
| Portfolio | `src/content/portfolio/*.md` (screenshots go in `public/images/portfolio/`) |
| Logos & images | `public/images/` |
| Colours, fonts, layout | `src/styles/global.css` (colours are variables at the top) |
| Pages CMS editor setup | `.pages.yml` |

### Adding a portfolio item
In Pages CMS → *Portfolio* → New. Add the site's name, a screenshot (about 1200 x 750), a short summary and the site's address. Tick **Show on the home page** to feature it on the home page (the first two are used). Tick **Hidden** to keep it off the live site until it's ready.

## Deploy (one-time setup)

1. **GitHub**: create a repo (e.g. `middlewebsites`) and push this project to it.
2. **Cloudflare Pages**: Workers & Pages → Create → Pages → Connect to Git → pick the repo.
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22`
3. **Domain**: in the Pages project, Custom domains → add `middlewebsites.com` (and `www`). If the domain's DNS is on Cloudflare this is automatic; otherwise move its nameservers to Cloudflare.
4. **Pages CMS**: sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub, install its GitHub app on the repo, and open the project. It reads `.pages.yml` automatically.
5. **Quote form**: create a free form at [formspree.io](https://formspree.io), then paste its URL into *Site settings → Quote form service URL* in Pages CMS. Until you do, the form opens the visitor's email app pre-filled instead (and won't reach the thank-you page).

## Tracking quote requests

Every successful form submission sends the visitor to `/thank-you/`, so the number of visits to that page is your number of quote requests.

1. In Cloudflare: Web Analytics → add the site → copy the token → paste it into *Site settings → Cloudflare Web Analytics token*.
2. Watch visits to `/thank-you/`. The same page can trigger a conversion in Google Analytics or Google Ads if you use them later.

Every save in Pages CMS commits to GitHub; Cloudflare rebuilds and the live site updates in about a minute.
