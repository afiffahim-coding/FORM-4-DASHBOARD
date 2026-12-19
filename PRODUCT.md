# Product brief — Form 4 Learning Dashboard

## Audience

A Malaysian Form 4 student preparing for KSSM and SPM subjects, with a parent organizing the local learning materials.

## Product

A local-first, static web hub with a home view and one selectable space for each of nine Form 4 subjects. It helps the student move between chapter learning, textbook pages, flashcards, and practice questions.

## Confirmed requirements

- Main entry page and dashboard code live at the shared `Form 4 Subject` root/repository, not inside `Sejarah`.
- Subject folders are for textbooks and other study materials; dashboard source lives under the root `dashboard/` folder.
- The initial subjects are Kimia, Sejarah, Science, Bahasa Melayu, Physics, Maths, Add Maths, Pendidikan Islam, and Sains Komputer.
- Current Kimia, Science, and Sejarah dashboards should remain usable and keep their existing learning material during the reorganization.
- Textbook reading should feel like an in-dashboard page reader with page navigation; flashcards and quizzes should be available where the module has them.
- The overall site should be professional, enjoyable, readable, responsive, and smooth. Each subject can have its own visual identity.
- Textbook PDFs are local study material and should not be accidentally published in a public Git repository.

## Implementation constraint

Use static HTML, CSS, and JavaScript for the current hub. It should work from a local folder and be compatible with GitHub Pages. There is no build tool or server requirement.

## Design boundary

The requested `dashboard-blueprint.html` is a structural and visual direction document, not approval to replace every existing subject dashboard with one shared style. Preserve the distinct existing subject experiences while the hub is developed.
