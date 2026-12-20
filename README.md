# Swarnyx Technologies — Corporate Website

React 18 · Vite 5 · Tailwind CSS 3 · React Router 6 · Lucide icons

## Run it

```bash
npm install
npm run dev        # local development at http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

`npm run build:preview` makes a self-contained copy in `dist-preview/` with relative paths and hash URLs (`/#/about`). Use it only for hosts that cannot do SPA rewrites.

## Deploying

`npm run build` creates **one real HTML file per page** in `dist/`:

```
dist/index.html            → /
dist/about/index.html      → /about
dist/services/index.html   → /services
dist/industries/index.html → /industries
dist/why-choose-us/...     → /why-choose-us
dist/careers/index.html    → /careers
dist/contact/index.html    → /contact
dist/faq/index.html        → /faq
dist/404.html              → any wrong link
```

Every page opens directly from its own link and shows its content even before JavaScript loads, which is also what Google reads. Upload the contents of `dist/` to any web host (Netlify, Vercel, Hostinger, cPanel, GoDaddy); no special server rules are needed. On Netlify, `public/_redirects` sends wrong links to the 404 page.

## Share a preview link with GitHub Pages (free)

The project includes a ready workflow (`.github/workflows/deploy.yml`) that publishes the site every time you push to GitHub.

1. On github.com, create a new **public** repository, e.g. `swarnyx-website`.
2. Upload this whole project folder to it (drag and drop on the repository page, or use Git). Do **not** upload `node_modules` or `dist`.
3. In the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Open the **Actions** tab: the "Deploy website to GitHub Pages" run takes about 2 minutes.
5. Your link is `https://<your-username>.github.io/swarnyx-website/` (also shown under Settings → Pages).

Every later change you push is published automatically. The workflow builds the site for the `/<repository-name>/` sub-folder by itself. If you later attach your own domain (e.g. swarnyx.com) to GitHub Pages, change `VITE_BASE` in the workflow to `/`.

## What to configure before going live

Everything company-specific lives in **`src/config/site.js`**. Page titles and Google descriptions live in **`src/config/seo.js`**. Details left empty are simply hidden on the site; nothing is made up.

| Item | Where | Status |
|---|---|---|
| Business phone (display + click-to-call) | `contact.phone`, `contact.phoneDial` | Hidden until added |
| WhatsApp number | `contact.whatsapp` | Button hidden until added |
| Office address, PIN | `contact.address` | City only (New Delhi, India) |
| Google Map on Contact page | `contact.mapQuery`, or `contact.mapEmbedUrl` | Done (head office address) |
| Business hours | `contact.hours` | Hidden until added |
| Contact form backend | `forms.contactEndpoint` | Done (FormSubmit → contactus@swarnyx.com); activate once, see below |
| Careers form backend (with file upload) | `forms.careersEndpoint` | Done (resume arrives as attachment) |
| Company video | `video.src` | Add when ready |
| Website domain (SEO canonical) | `domain` | Add when ready |
| Social links | `social` | Optional — icons only appear when set |
| Verified key figures strip | `facts` | Optional — off by default |
| Official logo | `public/brand/` | Done: header, footer, favicon, video and About page use it |

### Forms

Both forms send submissions to **contactus@swarnyx.com** through FormSubmit (formsubmit.co): free, no account needed.

- **Contact form** → email with name, company, phone, service and message. Hit "Reply" to answer the visitor directly.
- **Careers form** → email with the candidate details and the **resume attached** (PDF/Word, up to 5 MB).

**One-time activation:** once the site is live, submit the contact form yourself once. FormSubmit then emails an **"Activate Form"** link to contactus@swarnyx.com. Click it, and every submission after that is delivered. Until then, visitors see an error message with an option to email you directly.

A hidden spam trap (`_honey`) filters basic bots. To switch to another service (Formspree, Web3Forms, your own API or the Swarnyx HRMS), change `forms.contactEndpoint` / `forms.careersEndpoint` in `src/config/site.js`.

### Company video

- **Your own MP4:** put it at `public/video/company-intro.mp4`, then set `video: { type: 'file', src: '/video/company-intro.mp4', poster: '/images/video-cover.jpg' }`
- **YouTube:** set `video: { type: 'youtube', src: 'YOUR_VIDEO_ID' }`

### Images

All photographs are managed in **`src/config/images.js`**. They currently use free-licence Unsplash photos. Your own photos of Swarnyx teams on site will build far more trust. Put them in `public/images/` (JPG/WebP, ~1600px wide, under 300 KB) and change the paths. If an image fails to load, a navy panel with its caption appears instead of a broken image.

### Services and industries

Edit text in **`src/data/content.js`**. Set `enabled: false` on any service or industry you don't offer. Navigation, footer, homepage and forms update automatically. **Facility & Operational Support** is switched off by default because it is not confirmed as an offering. Set it to `true` if you provide it.

## Logo files

`public/brand/` holds the logo in web-ready sizes:
- `swarnyx-mark.webp`: the "S" mark used in the header and footer
- `swarnyx-logo-full.webp` / `.png`: the full logo, HD, transparent background
- `favicon.png`, `apple-touch-icon.png`: browser tab and phone home-screen icons

If you get the original logo file from your designer, export it at the same names and sizes and replace these files.

## Structure

```
src/
  config/   site.js (company details, forms, video), images.js
  data/     content.js (services, industries, FAQs, values, roles)
  components/  Header, Footer, Layout, forms, VideoShowcase, Accordion, ui
  pages/    Home, About, Services, Industries, WhyChooseUs, Careers, Contact, FAQ, NotFound
  lib/      useSeo (titles + meta per page), submitForm (posting + validation)
```

## Own domain (www.swarnyx.com)

`public/CNAME` holds `www.swarnyx.com`. While that file exists the site builds for the
domain root, so the old `github.io/swarnyx-website/` address stops working.
GitHub → Settings → Pages → Custom domain: `www.swarnyx.com`, then tick **Enforce HTTPS**.
GoDaddy DNS: four A records for `@` (185.199.108.153, 185.199.109.153, 185.199.110.153,
185.199.111.153) and a CNAME `www` → `<account-name>.github.io` (the GitHub account or organization that owns the repo). Leave MX/TXT (email) records alone.
