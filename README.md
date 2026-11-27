# Prof. Mohamed Osman Ali Hegazi — academic website

Personal website of Prof. Mohamed Osman Ali Hegazi, Professor of Computer Science (Data Science),
Prince Sattam bin Abdulaziz University, Al-Kharj, Saudi Arabia.

It is a plain static site (HTML, CSS and JavaScript) with no build step, so GitHub Pages serves it as is.

## Pages

| Page | What it shows |
| --- | --- |
| `index.html` | Introduction, research themes chart, recent articles, career path, contact |
| `research.html` | Research themes, interests, profiles, funded projects, Ph.D. supervision |
| `publications.html` | Searchable, filterable list of all publications with DOI links and copyable citations |
| `teaching.html` | Current courses with lecture materials, teaching philosophy, all courses taught |
| `experience.html` | Appointments, leadership, service, awards, conferences, systems developed |

## Updating the content

Almost everything is in **`assets/js/data.js`**. Edit that file and commit; every page updates.

- **Add a publication:** copy an entry in `publications`, change the fields, and keep the newest first.
  `type` is `journal`, `conference`, `book` or `workshop`. Add a `doi` when there is one.
- **Add lecture materials:** put the files in `lectures/<course-folder>/` and list them in that course's
  `materials`, for example
  `{ label: "Lecture 1: Introduction (PDF)", url: "lectures/modeling-simulation/lecture-01.pdf" }`.
- **Redraw the research-themes chart:** change a theme's `shape` points (`[year, degree]`, degree from 0 to 1).
- **Replace the CV:** overwrite `assets/Hegazi_CV.pdf`.

## Publishing on GitHub Pages

1. Create a public repository named `<your-username>.github.io`.
2. Upload all files in this folder (including the empty `.nojekyll` file) to the repository root.
3. In the repository, open **Settings → Pages** and choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. The site appears at `https://<your-username>.github.io` within a few minutes.

To preview locally, run `python3 -m http.server` in this folder and open `http://localhost:8000`.
