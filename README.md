# xtareq.github.io

Personal portfolio of **Md Tareq Hossain**, a full stack software engineer. Live at **https://xtareq.github.io**.

A static site served by GitHub Pages: plain HTML and CSS, with a little vanilla JavaScript, no build step and no dependencies.

## Structure

| Path                    | What it is                                                                    |
| ----------------------- | ----------------------------------------------------------------------------- |
| `index.html`            | The home page: hero, about, experience, products, case studies, writing, skills, contact. Its CSS and JS are inline. |
| `case-studies/*.html`   | One page per client case study                                                |
| `assets/case-study.css` | Shared styles for the case study pages (same design tokens as `index.html`)   |
| `assets/tareq.jpg`      | Portrait used in the hero and in link previews                                |
| `assets/Md-Tareq-Hossain-CV.pdf` | The downloadable CV (generated, see below)                           |
| `cv/cv.html`            | Source of the CV PDF                                                          |

### Case studies

| Page                              | Project                                  |
| --------------------------------- | ---------------------------------------- |
| `case-studies/pms.html`           | Promoter Management System               |
| `case-studies/laundry.html`       | Hotel Laundry Platform                   |
| `case-studies/acrs.html`          | ACRS Complaint Despatch                  |
| `case-studies/plano.html`         | Plano — Merchandising & Planogram        |
| `case-studies/bin.html`           | Bin Inspection Platform                  |
| `case-studies/safety.html`        | Safety Awareness App                     |
| `case-studies/healthcare.html`    | Healthcare & Insurance Analytics         |

The pages link to each other in that order through the "Next" link at the bottom of each one.

## Run locally

Open `index.html` in a browser, or serve the folder so links behave exactly as they do on GitHub Pages:

```sh
npx serve .
# or
python -m http.server 8000
```

## Adding a case study

1. Copy an existing page in `case-studies/` and rename it.
2. Update the `<title>`, the description and `og:*` meta tags, and the `canonical` URL.
3. Fill in the sections: the problem, the solution (`.flow` steps), key engineering decisions (`.decision` cards), outcomes and lessons.
4. Add a card for it in the `#case-studies` section of `index.html`.
5. Update the "Next" links in the page before it and in the new page so the chain stays unbroken.

Keep client details general: no client names you're not allowed to share, internal system names, hostnames or unpublished figures.

## Updating the CV

The CV is written in `cv/cv.html` (text only, no images, A4 print styles) and printed to PDF with headless Edge. After editing it, regenerate the PDF from the repo root:

```sh
"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu   --no-pdf-header-footer --virtual-time-budget=8000   --print-to-pdf="$(pwd -W)/assets/Md-Tareq-Hossain-CV.pdf"   "file:///$(pwd -W)/cv/cv.html"
```

Chrome works the same way. Check that it's still 2 pages, then commit both files. The site's "Download CV" links point to the PDF.

## Deploy

Push to `main`. GitHub Pages publishes the site automatically, usually within a minute or two.
