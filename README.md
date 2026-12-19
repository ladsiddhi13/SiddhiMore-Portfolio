# Siddhi More: portfolio (Index and About pages)

Plain HTML, CSS and JavaScript. No build step, no dependencies. Not deployed anywhere yet.

## Preview on your computer
The site uses root paths (`/work/`, `/assets/...`), so run a small local server instead of
double-clicking `index.html`:

    cd siddhi-portfolio
    python3 -m http.server 8000      # Windows: py -m http.server 8000

Open http://localhost:8000

## Files
    index.html            Homepage (hero, skills, about, experience, footer text)
    about/index.html      About page (all text is in this file)
    work/index.html       Placeholder page for the planned Work route
    assets/js/content.js  Portrait and project content: edit this first
    assets/js/main.js     Components and interactions (shared by every page)
    assets/js/about.js    About page scroll animations
    assets/css/styles.css Dark and light theme colours are variables at the top
    assets/images/        Put your images here
    assets/fonts/         DM Sans, with its licence

## Add your images
1. Export as WebP (or JPG). Projects 1600 x 1200 px, portrait 1200 x 1500 px, ideally under 300 KB each.
2. Copy them to `assets/images/`.
3. In `assets/js/content.js`, set the path, e.g. `image: "/assets/images/altimacrm.webp"`, and write `alt`.
4. For the sketch-to-photo reveal, set both `portrait.photo` and `portrait.sketch` (same size and crop).

5. For a video, add `video: "/assets/images/name.mp4"` and keep `image` as its poster. Remove the audio and keep it small.

Only add screens you are allowed to show publicly.

## Deploy (choose one)
**Netlify (simplest):** sign in at netlify.com, open "Add new site" then "Deploy manually",
and drag in the `siddhi-portfolio` folder.

**Vercel:** push the folder to a GitHub repository, import it in Vercel, choose the framework
preset "Other", leave the build command empty, and deploy.

**GitHub Pages:** use a repository named `<username>.github.io` so the site sits at the root.
A project repository (`/repo-name/`) would break the root paths.

Menu labels at each host can change; follow their current guide if they differ.

After deploying, check `/`, `/work/`, `/about/`, the email link, LinkedIn and Behance.
Once you have a domain, add a canonical URL and an `og:image` to `index.html`.
