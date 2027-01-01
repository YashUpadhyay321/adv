# Piyush Lakhera — Advocate Website

Personal professional website of **Mr. Piyush Lakhera**, Advocate & Legal Consultant (Bar Council of Delhi). It is built with HTML, CSS and vanilla JavaScript: no framework, no build step, no backend. It deploys as-is to Netlify or GitHub Pages.

> **Status:** The advocate's name, contact details, office and chamber addresses, qualifications, enrolment and six practice areas are filled in.
> Still to confirm: the year for each qualification and milestone, enrolment number, expected response time, the diploma's awarding institution, and the dates on the Privacy Policy and Disclaimer (both still marked as drafts).
> A Bar Council of India disclaimer ("I Agree") is shown whenever the site is opened and on every page reload; switch it in `js/config.js` → `features.barCouncilDisclaimer`.
> The four articles under Insights are sample content and must be replaced or approved before launch.

---

## 1. Run locally

Any static file server works. From this folder:

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000

# or Node
npx serve .
```

Opening `index.html` directly by double-clicking also works for most pages. A local server is recommended because the 404 page uses root-relative paths and form submission needs HTTP.

> **After editing any file in `css/`, run `node tools/build-css.mjs`.** The pages load the joined, minified `site.min.css` and `mobile.min.css`.

## 2. Project structure

```
index.html              Home
about.html              About
practice-areas.html     Practice areas (rendered from data)
insights.html           Article listing with category filters
contact.html            Contact details, enquiry form, map (hidden until set)
privacy-policy.html     DRAFT policy (noindex until approved)
disclaimer.html         DRAFT disclaimer (noindex until approved)
404.html                Not-found page (Netlify serves it automatically)
articles/               One HTML file per article + article-template.html

css/variables.css       Design tokens: colours, type scale, spacing, motion
css/global.css          Reset, base typography, layout primitives, utilities
css/components.css      Reusable components (nav, buttons, forms, timeline …)
css/style.css           Page compositions
css/responsive.css      Breakpoints: 1280 · 1100 · 1024 · 768 · 560 · 400

js/config.js            ★ Central configuration — name, contact, form, switches
js/data/practice-areas.js  ★ Practice areas
js/data/profile.js      ★ Timeline, education, enrolment, memberships, matters
js/data/articles.js     ★ Article metadata (listing, featured, related)
js/main.js              Config binding, renderers, sticky index
js/articles.js          Insights listing, filters, article meta, related
js/navigation.js        Sticky header, accessible mobile menu
js/contact.js           Form validation and submission
js/animations.js        GSAP + ScrollTrigger (progressive enhancement)

partials/               Source of the shared head/header/footer/form/scripts
tools/sync-partials.mjs Optional helper that copies partials into every page
assets/images/          Optimised WebP photography (replaceable)
sitemap.xml, robots.txt, netlify.toml, favicon.svg
```

★ = the files you edit to personalise the site.

## 3. Personalising the site

### 3.1 Identity and contact details: `js/config.js`

Set the advocate's name, initials, designation, location, statement, email, phone, address, hours and social links. These values are injected into the header, footer, hero, contact page and mobile menu automatically.

The HTML also contains the fallback text `Advocate Name`, so the site still reads correctly for search engines and with JavaScript disabled. After setting the name in `config.js`, do a project-wide **find and replace** of `Advocate Name` (and the initials `AN` in `favicon.svg`) so page titles and metadata match.

Anything still in `[square brackets]` is a placeholder. Placeholders are highlighted on the page, and small dashed "Placeholder" tags mark sections awaiting content. When everything is verified, set:

```js
features: { showPlaceholderNotes: false }
```

### 3.2 Practice areas: `js/data/practice-areas.js`

Each entry has `slug`, `title`, `short`, `overview`, `issues[]`, `advisory`, `image` and `placeholder`. Add, remove or reorder entries. The homepage list, Practice Areas page, sticky index, footer links and the enquiry form's "Area of legal concern" select all update automatically.

Link straight to an area with `practice-areas.html#<slug>`. Pre-select it in the form with `contact.html?area=<slug>#enquiry`.

### 3.3 Professional profile: `js/data/profile.js`

This file holds the timeline, education, enrolment details, quick facts, at-a-glance figures, memberships, publications and selected matters. An empty array hides its section automatically.

**Selected matters:** the samples describe no real matters. Never publish client names, case numbers or confidential detail. To remove the section everywhere:

```js
features: { showSelectedMatters: false }
```

### 3.4 Biography text

The About page prose and the homepage introduction are plain HTML in `about.html` and `index.html`. Replace the bracketed paragraphs.

### 3.5 Images

All images live in `assets/images/` as WebP. To replace one, keep the same file name, or update the `src`/`srcset` references.

| Image | Used for | Recommended size |
|---|---|---|
| `portrait-1100.webp` + `portrait-640.webp` | Hero and About portrait | 4:5, 1100×1375 and 640×800 |
| `*-1600.webp` + `*-800.webp` | Editorial and article images | 1600 px and 800 px wide |
| `og-image.jpg` | Social sharing preview | 1200×630 |

The current portrait is a placeholder stock photograph with the face out of frame. Replace it with a professional photograph of the advocate. Convert images with any tool (for example [squoosh.app](https://squoosh.app)) to WebP at quality 75–80.

## 4. Adding an article

1. Copy `articles/article-template.html` to `articles/<your-slug>.html`.
2. In the new file, set `<body data-article="<your-slug>">` and update `<title>`, the meta description, canonical and `og:` tags. Remove the `noindex` robots tag.
3. Write the article inside the `[data-article-body]` element using `<p>`, `<h2>`, `<ul>` and `<blockquote>`. The reading time is calculated automatically.
4. Add a matching entry to `js/data/articles.js`:

   ```js
   {
     slug: "your-slug",
     title: "Article title",
     category: "Civil Law",
     date: "2026-11-15",          // null shows "Unpublished draft"
     summary: "One or two sentences.",
     image: "assets/images/your-image-1600.webp",
     thumb: "assets/images/your-image-800.webp",
     featured: false,
     sample: false,
   }
   ```

5. Add the URL to `sitemap.xml`.

The four included articles are **sample content**. They contain general, non-jurisdiction-specific guidance that demonstrates the layout. Replace them or have them approved before publishing.

## 5. Connecting the enquiry form

The form validates input and has spam protection (a honeypot field plus a minimum time-on-page check). By default `form.provider` is `"none"`. Nothing is sent, and visitors are told plainly that the form is not yet connected. **The site never shows a success message unless a provider confirms delivery.**

### Option A: Netlify Forms (recommended on Netlify)

1. Deploy to Netlify. The form already has `data-netlify="true"` and a honeypot, so Netlify detects it at deploy time.
2. In `js/config.js` set `form: { provider: "netlify" }` and redeploy.
3. In Netlify, go to **Forms → consultation**, then set up email notifications. Optionally enable reCAPTCHA or Akismet filtering.

### Option B: FormSubmit (works on any host)

1. Set `form: { provider: "formsubmit", formsubmitEmail: "you@domain.com" }`.
2. Submit the form once. FormSubmit emails a confirmation link. Click it.
3. FormSubmit then provides a random alias string. Use it in place of the email address so the address is not exposed in your JavaScript.

### Spam guidance

Keep the honeypot (`company` field) and the minimum fill time. For higher volumes, enable the provider's CAPTCHA option. Never ask visitors to send confidential documents through the form; the notice beside the form says so.

## 6. Map (contact page)

The map stays hidden until you add an embed URL. In Google Maps, choose **Share → Embed a map**, copy only the `src="…"` value, and paste it into `contact.mapEmbedUrl` in `config.js`.

## 7. SEO checklist

- Replace `https://www.example.com` in every page's canonical and `og:` tags, `sitemap.xml` and `robots.txt`. A find and replace across the project is easiest.
- Each page already has a unique `<title>` and meta description. Review them once the name is set.
- Structured data (schema.org `Person`) is **off** by default. Enable `seo.structuredData.enabled` only after the name, contact and jurisdiction are verified. It never outputs ratings, reviews or credentials.
- The Privacy Policy and Disclaimer are `noindex` while they are drafts. Once they are approved, remove the robots meta tag and add both pages to the sitemap.

## 8. Deploying to Netlify

**Drag and drop (fastest):** sign in at [app.netlify.com](https://app.netlify.com), open **Add new site → Deploy manually**, and drop the whole `lawyer-portfolio` folder.

**From Git (recommended for ongoing edits):** push this folder to a GitHub repository, then choose **Add new site → Import from Git**. Leave the build command empty and set the publish directory to `.`. `netlify.toml` already configures this, along with security headers and caching.

Afterwards, add your custom domain under **Domain management**. HTTPS is provisioned automatically.

### GitHub Pages

Push to a repository and enable **Settings → Pages** from the main branch root. Netlify Forms will not work there, so use the FormSubmit provider. If the site is served from a sub-path (for example `user.github.io/repo/`), edit `404.html` so its links are relative or include the sub-path.

## 9. Editing the shared header and footer

The header, footer, `<head>` assets, script tags and enquiry form are written directly into every page so the site works without JavaScript. To change them in one place, edit the files in `partials/` and run:

```bash
node tools/sync-partials.mjs
```

This replaces the content between `<!-- partial:name -->` markers in every page. It is an optional development helper. Without it, edit each page's markup directly.

## 10. Design system notes

- **Colours** come from `css/variables.css`. Champagne `#B69A70` and grey `#77766F` are below WCAG AA contrast for small text on ivory. Small text therefore uses the deeper tones `--c-champagne-deep` (#7A6242) and `--c-text-muted` (#5C5B55), and the original values are kept for decoration.
- **Type:** Libre Baskerville for headings, Source Sans 3 for text, with fluid `clamp()` sizes.
- **Large screens:** every size is in `rem`, and from about 1560 px wide (where the content band reaches its full width) the root font size grows with the viewport (`css/variables.css`). The band therefore fills every wider screen, and a 4K TV or a zoomed-out window shows the same proportions as a desktop. Phone and tablet breakpoints are unchanged.
- **Motion:** GSAP 3 and ScrollTrigger load from jsDelivr. Scroll reveals only slide content a few pixels into place and never hide it, so the page reads fully in screenshots and previews. Only the hero entrance starts hidden, and it is shown immediately if GSAP fails to load, JavaScript is disabled or the visitor prefers reduced motion. Lenis smooth scrolling was deliberately left out in favour of native scrolling, for accessibility and performance.
- **Icons:** Lucide icon geometry, inlined as SVG (no icon library download).

## 11. Pre-launch checklist

- [ ] Name, designation, contact details and location set in `config.js`; `Advocate Name` replaced project-wide
- [ ] Portrait and any images replaced with licensed or owned photographs
- [ ] Practice areas confirmed (`placeholder: false`)
- [ ] Biography, education, enrolment, timeline and memberships verified
- [ ] Selected matters either replaced with permitted entries or disabled
- [ ] Sample articles replaced or approved; publication dates set
- [ ] Privacy Policy and Disclaimer reviewed for the jurisdiction and approved; `noindex` removed
- [ ] Website content reviewed against the applicable bar or professional conduct rules on advertising
- [ ] Form provider configured and a test enquiry received
- [ ] `example.com` replaced with the live domain
- [ ] `showPlaceholderNotes: false`

## 12. Credits and licences

- Photography: [Unsplash](https://unsplash.com) (Unsplash License: free to use, attribution appreciated). These are placeholders to be replaced.
- [GSAP](https://gsap.com) (free under the GreenSock standard licence, including ScrollTrigger)
- [Lucide](https://lucide.dev) icon geometry (ISC licence)
- Fonts: Libre Baskerville and Source Sans 3, self-hosted in `assets/fonts` (SIL Open Font License)
