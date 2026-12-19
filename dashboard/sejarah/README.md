# Form 4 Sejarah Dashboard

A self-contained study site for the KSSM Sejarah Tingkatan 4 syllabus. Everything needed to study is included in this folder: plain HTML, CSS, JavaScript, notes, key terms, multiple-choice questions and structured-question model answers. There is no build step, sign-in or external service.

## Pages

- `index.html` — overview and chapter progress
- `chapters.html` — chapter checklist and search
- `resources.html` — chapter notes, key terms, quizzes and written practice
- `planner.html` — personal study task list

Chapter progress and planner tasks are stored in the visitor's browser using local storage. They do not sync between devices.

## Study content

The notes and questions were written for this site from the KSSM chapter topics. They do not reproduce textbook pages, third-party quiz banks or exam papers. Use the textbook alongside the site for the full lesson.

- 10 chapters
- 44 topic sections
- 60 key terms
- 80 multiple-choice questions with explanations
- 20 structured questions with model answers

## Use locally

Open `index.html` in a browser. No server is required. If a browser restricts local JavaScript, serve the folder with a simple static server instead.

## Publish with GitHub Pages

**Live site:** https://afiffahim-coding.github.io/FORM-4-DASHBOARD/

The repository root contains an animated hero landing page because all dashboard pages live in the `Sejarah website` folder.

1. Commit and push this folder to the repository's `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the published address shown by GitHub. It redirects to the `Sejarah website/` folder.

## Copyright

`../../Sejarah/Buku-Teks-Sejarah-Form-4.pdf` is kept in the Sejarah subject folder and excluded by the root `.gitignore`. The textbook is not published with this site.
