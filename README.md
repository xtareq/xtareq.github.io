# xtareq.github.io

Personal portfolio of **Md Tareq Hossain**, a full stack software engineer. Live at **https://xtareq.github.io**.

Built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions. The output is static HTML with a little vanilla JavaScript, self-hosted fonts and CSS inlined into each page, so there are no render-blocking requests. It supports light and dark themes: it follows the visitor's OS setting until they pick one with the toggle in the nav.

## Run locally

Needs Node 22.23 or later.

```sh
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # builds the site into dist/
npm run preview   # serves dist/ exactly as GitHub Pages will
npm run check     # type-checks the project
```

## Structure

| Path                              | What it is                                                                  |
| --------------------------------- | --------------------------------------------------------------------------- |
| `src/data/site.ts`                | **Home page content**: hero, metrics, about, experience, projects, writing, skills, education, contact |
| `src/content/case-studies/*.mdx`  | **One file per case study**: frontmatter for the header and home-page card, MDX for the body |
| `src/content/blog/*.md(x)`        | **Blog posts**, including entries that link to posts on other sites. `_template.mdx` is a starting point |
| `src/pages/index.astro`           | Home page markup                                                            |
| `src/pages/case-studies/[slug].astro` | Case study page template                                                |
| `src/pages/blog/`                 | Blog index (`/blog`) and post template (`/blog/<name>.html`)                 |
| `src/pages/rss.xml.ts`            | RSS feed at `/rss.xml`                                                      |
| `src/pages/og/` + `src/lib/og.ts` | Link-preview images (1200×630 PNG) generated for every page at build time   |
| `src/components/`                 | Nav, hero, footer, theme toggle, JSON-LD and the case study MDX components |
| `src/lib/schema.ts`               | Structured data for search engines (Person, Article, BlogPosting)           |
| `src/assets/tareq.jpg`            | Portrait source: built into responsive AVIF/WebP for the hero               |
| `src/pages/404.astro`             | "Page not found" page (GitHub Pages serves `404.html` for missing URLs)     |
| `src/layouts/Base.astro`          | Shared `<head>` (SEO, Open Graph, fonts, theme script) and footer           |
| `src/styles/`                     | `global.css` (design tokens for both themes), `home.css`, `article.css` (case studies and posts), `case-study.css`, `blog.css` |
| `public/assets/`                  | Portrait (kept for old links) and the downloadable CV PDF, served as-is     |
| `public/favicon.svg`, `robots.txt` | Favicon and crawler rules; `apple-touch-icon.png` is generated            |
| `public/cv/cv.html`               | Source of the CV PDF                                                        |

URLs are the same as before the move to Astro (`/case-studies/pms.html` and so on), because `astro.config.mjs` sets `build.format: 'file'`. A sitemap is generated at `/sitemap-index.xml`.

## Editing the home page

Change `src/data/site.ts`. Strings commented as HTML can contain inline tags such as `<a>` and `<strong>`.

## Adding a case study

1. Copy a file in `src/content/case-studies/` and rename it. The file name becomes the URL: `foo.mdx` → `/case-studies/foo.html`.
2. Fill in the frontmatter. `order` sets its position in the home-page grid and in the "Next" chain. `card` is what the home-page card shows. Set `draft: true` to hide it while you write.
3. Write the body. Each `##` heading starts a numbered section. Two components are available:

   ```mdx
   <Flow>
     <Step title="Job posting">What happens in this step.</Step>
   </Flow>

   <Decision title="Why we chose X">

   <span class="label">Problem</span>What was wrong.

   <span class="label">Decision</span>What we did.

   </Decision>
   ```

The home-page card and the Next links update automatically. The schema in `src/content.config.ts` rejects a build with missing fields.

Keep client details general: no client names you're not allowed to share, internal system names, hostnames or unpublished figures.

## Writing a blog post

1. Copy `src/content/blog/_template.mdx` to a new file without the leading `_`. The file name becomes the URL: `my-post.mdx` → `/blog/my-post.html`.
2. Fill in `title`, `description`, `pubDate` and `tags`, and write the post in Markdown. Code blocks are highlighted in both themes.
3. Posts with `draft: true` show while running `npm run dev` (marked DRAFT) but are left out of the build and the feed. Remove the line to publish.

To list a post published elsewhere, such as on DEV Community, add a file with only frontmatter and an `external` block (see the existing ones). It appears on `/blog`, on the home page and in the feed, and links out.

The home page's Writing section shows the three newest posts. Every post gets a link-preview image automatically.

## Changing the portrait

Replace `src/assets/tareq.jpg` (used on the page) and `public/assets/tareq.jpg` (kept so old links to it still work).

## Theming

All colours are CSS variables in `src/styles/global.css`: dark values under `:root`, light values under `:root[data-theme="light"]`. Use the variables rather than hex values in components, so both themes stay in step. Text colours are chosen to meet WCAG AA contrast (4.5:1) on every background they sit on; check new colours against that. An inline script in `Base.astro` sets `data-theme` before the page paints, so the page never flashes the wrong theme.

## Updating the CV

The CV is written in `public/cv/cv.html` (text only, no images, A4 print styles) and printed to PDF with headless Edge. After editing it, regenerate the PDF from the repo root:

```sh
"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu   --no-pdf-header-footer --virtual-time-budget=8000   --print-to-pdf="$(pwd -W)/public/assets/Md-Tareq-Hossain-CV.pdf"   "file:///$(pwd -W)/public/cv/cv.html"
```

Chrome works the same way. Check that it's still 2 pages, then commit both files. The site's "Download CV" links point to the PDF.

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages, usually within a couple of minutes.

One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
