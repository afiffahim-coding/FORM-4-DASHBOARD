# Codex — Form 4 Learning Dashboard

## Project purpose

Build a friendly, polished learning hub for a Malaysian Form 4 student studying the KSSM/SPM syllabus. The root page is the entry point; each subject has its own dashboard tab. The experience should feel lively and clear without making every subject look like the same template.

## Subjects

1. Kimia
2. Sejarah
3. Science
4. Bahasa Melayu
5. Physics
6. Maths
7. Add Maths
8. Pendidikan Islam
9. Sains Komputer

## Folder rules

- Keep the main `index.html`, `Codex.md`, `PRODUCT.md`, `dashboard-blueprint.html`, and dashboard implementation in this root repository.
- Subject folders contain study materials such as textbooks and worksheets. Do not bury the main dashboard in a subject folder.
- Put subject dashboard code and its supporting web assets under `dashboard/<subject>/`.
- Keep large textbook PDFs local and out of public Git commits. The scanned page images used by the current readers remain with their dashboard modules.
- Preserve existing lesson content and learning interactions when reorganizing or redesigning a module.

## Learning features to retain or build

- Every subject workspace follows the same layout: chapter selector on the left (horizontal on small screens), chapter heading, then the same tools in order: Ringkasan, Nota, Kad imbas, Kuiz, Betul atau salah, Isi tempat kosong, Buku teks, Petua, Soalan lazim.
- All nine subjects have a workspace. Clearly show unavailable chapters and resources instead of inventing content. Original Kimia, Science, and Sejarah dashboards remain accessible through each workspace.
- Betul atau salah and Isi tempat kosong currently reuse chapter multiple-choice questions; they do not replace independently authored question banks. Typed answers require close wording and provide a model answer for comparison.
- Keep the subject's own visual language, subject-appropriate imagery, colors and motion while preserving the learning controls' location and purpose.
- Chapter/topic navigation that stays easy to reach.
- Textbook reading with page selection and page-turn motion where page images are available; avoid exposing a browser PDF outline as the reading interface.
- Flashcards and quizzes with clear feedback.
- Readable contrast, responsive layouts, and controls large enough to use comfortably.
- Smooth transitions with reduced-motion support.
- Subject-specific visual identities. Kimia should keep its chemistry-inspired character rather than copying the Sejarah or Science dashboard styling.
- Keep question content in the dashboard itself when it is available and appropriate to reproduce; a list of external links is not a substitute for questions.

## Current structure

```text
Form 4 Subject/
├── index.html
├── Codex.md
├── PRODUCT.md
├── dashboard-blueprint.html
├── dashboard/
│   ├── kimia/       # Kimia dashboard and scanned textbook pages
│   ├── science/     # Science dashboard and scanned textbook pages
│   ├── sejarah/     # Sejarah dashboard and assets
│   ├── shared/
│   └── archive/     # Preserved legacy copies
├── Kimia/           # Local textbook and study materials
├── Science/         # Local textbook and study materials
├── Sejarah/         # Local textbook and study materials
└── [six remaining subject folders]
```

## Working notes

- The current hub is a lightweight static HTML/CSS/JavaScript site so it can be opened locally and hosted on GitHub Pages without a build step.
- Existing subject dashboards are preserved as modules and opened from the hub. The new visual system belongs to the hub; each module can keep a distinct subject style.
- Do not publish or push changes until the user asks for that specific release.
- When new textbook files arrive, place them in the matching subject folder and update that subject's reader path as needed.

## Installed design skills for future work

The user asked to review and install the Codex-relevant skills from `mukhrizizraf/ai-learning-dashboard`. These were installed for future Codex turns under the user's Codex skills directory: `frontend-design`, `impeccable`, `modern-web-guidance`, `ui-ux-pro-max`, and `gsap-core`. Their instructions become available to future turns after restart/reload.
