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

Kimia and Science open their original dashboards by default; a version switch above the dashboard also opens the shared workspace. Their Latihan tambahan sections provide true/false, written answers, chapter tips and FAQ from chapter material.

The shared workspaces for Sejarah, Bahasa Melayu, Physics, Maths, Add Maths, Pendidikan Islam and Sains Komputer use their approved individual designs and animated subject scenes. Subject hero animations play automatically and respect the device reduced-motion setting. Kimia and Science retain their original dashboard designs.

The homepage and README link to the `study-clubs/` subject chooser, which opens the seven original downloaded Study Club video hubs (Sains Komputer, Fizik, Kimia, Matematik Tambahan, Bahasa Melayu, Sains and Matematik). Their notes and practice are self-contained; video links open YouTube and optional external resources may open other sites. Progress is stored in the browser.

## Homepage gallery

The root homepage opens in **Galeri subjek**, a curved 3D hall with framed illustrations for all nine subjects. Use the same artwork in each subject’s frame and opening scene so the student can recognize it in both places.

- In **Galeri**, the camera moves automatically through a colourful illustrated hall, with animated stick-figure visitors looking at exhibits. The pause control stops or resumes it, and reduced-motion preferences stop automatic movement. The student can also drag, scroll, or use the arrows to move between subjects. Select a frame once to approach it and again to enter. **Buka subjek** opens the selected subject directly.
- With keyboard focus in the gallery, the left and right arrow keys change the subject, Enter opens it, and Escape returns from a close-up.
- **Senarai** provides direct links to the same nine workspaces. Kimia, Sejarah, Science, Maths, Add Maths, Physics, Sains Komputer, and Pendidikan Islam appear as illustrated books. Bahasa Melayu is also available as an illustrated book.
- Honor the device’s reduced-motion setting by moving directly to the selected view. When WebGL is unavailable, show a flat subject poster with working previous, next, and open controls.

Use Archivo Black for prominent headings, Oswald for lesson prose and questions, and Edu VIC WA NT Hand for brief accent text. Use a system font fallback for scripts Oswald does not support. Use clear, properly weighted type for chapter labels, section labels, and controls. The subject rail uses distinct subject symbols and vivid colours.

## Learning features to retain or build

- Every subject workspace follows the same layout: chapter selector on the left (horizontal on small screens), chapter heading, then a compact study navigator. Ringkasan, Nota, Kad imbas, Kuiz, Buku teks and Latihan tambahan are directly available. Latihan tambahan groups Betul atau salah, Isi tempat kosong, Petua and Soalan lazim together. The summary includes available study tips and shortcuts to flashcards, quizzes and the textbook. Study options wrap onto additional rows on narrower screens so all remain visible. Below the textbook, an independent study panel lets the student use summaries, notes, flashcards and quizzes while the textbook remains open. Changing the panel must preserve the current textbook page and zoom.
- All nine subjects have a workspace. Clearly show unavailable chapters and resources instead of inventing content. Original Kimia, Science, and Sejarah dashboards remain accessible through each workspace.
- Kimia, Sejarah, Science, Bahasa Melayu, Physics, Maths, Add Maths and Sains Komputer have at least 15 quiz questions and flashcards per chapter; the original Kimia and Science dashboards also provide the expanded material. Pendidikan Islam lesson 1 has 15, but lessons 2 to 25 need further expansion toward the 15-item minimum and 50-item goal. Some flashcards and fill-in exercises reuse quiz questions. All subjects expand Betul atau salah from each existing multiple-choice option and add the existing multiple-choice questions to Isi tempat kosong. Soalan lazim also includes existing flashcards and quiz answers. These activities reuse chapter multiple-choice questions; they do not replace independently authored question banks. Typed answers require close wording and provide a model answer for comparison.
- Keep the subject's own visual language, subject-appropriate imagery, colors and motion while preserving the learning controls' location and purpose.
- Start each subject with an automatically animated illustrated scene that respects reduced-motion preferences, followed by chapter navigation. Keep **Pilih bab** within reach for students who want to go straight to the lesson.
- Give chapter and tool buttons a visible current state and keyboard focus outline. Keep focus on the chosen chapter after the lesson updates. Mark the selected quiz answer alongside written feedback.
- Chapter/topic navigation that stays easy to reach.
- Textbook reading with page selection and page-turn motion where page images are available; avoid exposing a browser PDF outline as the reading interface.
- Flashcards and quizzes with clear feedback.
- Readable contrast, responsive layouts, and controls large enough to use comfortably.
- Smooth transitions with reduced-motion support.
- Subject-specific visual identities. Kimia should keep its chemistry-inspired character rather than copying the Sejarah or Science dashboard styling.
- Keep question content in the dashboard itself when it is available and appropriate to reproduce; a list of external links is not a substitute for questions.

## Maths materials

The [Maths workspace](index.html#Maths) has ten Form 4 chapters. Each chapter includes a summary, worked examples, flashcards, practice with feedback, a tip and a FAQ. The Nota and Kuiz tabs also open the supplied chapter notes and topical exercise sheets.

Under **Buku teks**, the student can choose either textbook language, the answer key or any of the 58 supplied resources. Both textbook editions open at the selected chapter. Page numbers in the reader count from the start of each file. The web copies, resource catalogue and chapter data live in `dashboard/maths/`. Keep the source documents in `Maths/`.

## Physics materials

The [Physics workspace](index.html#Physics) follows the six chapters in the supplied BM Form 4 textbook. It includes chapter summaries, notes, flashcards, quizzes, tips and an in-dashboard reader. The reader starts at the selected chapter and offers all 298 PDF pages as optimized images. The source PDF stays in the local `Physics/` folder. The resource catalogue contains supplementary links.

## Sains Komputer materials

The [Sains Komputer workspace](index.html#Sains%20Komputer) follows the three chapters in the supplied BM Form 4 textbook. Each chapter has a summary, notes, flashcards, interactive questions, tips and a textbook reader that starts at the selected chapter. The reader contains all 355 physical PDF pages as optimized page images. The source PDF and curated resource files stay in `Sains Komputer/`. The supplemental catalogue is available under Nota.

## Add Maths materials

The [Add Maths workspace](index.html#Add%20Maths) follows the ten chapters in the supplied BM Form 4 textbook. It includes chapter notes, worked examples, flashcards, quizzes, tips and a textbook reader. The reader starts at the selected chapter and contains all 320 physical PDF pages as optimized images. The source PDF and resource catalogue stay in `Add Maths/`. The supplemental catalogue appears under Nota.

## Pendidikan Islam materials

The [Pendidikan Islam workspace](index.html#Pendidikan%20Islam) follows 25 lessons in six fields from the supplied BM/Jawi Form 4 textbook. The lesson pages are the primary source. Short Malay study prompts, flashcards and checks help students navigate and recall the content. The reader offers all 224 physical PDF pages, opening at each lesson. The original PDF and supplemental catalogue stay in `Pendidikan Islam/`. The supplemental resources are available under Nota.

## Bahasa Melayu materials

The Bahasa Melayu workspace contains five study areas adapted from the local resource guide, with notes, flashcards and practice. KOMSAS includes study materials for Kedah?s Form 4 novel, Jendela Menghadap Jalan; it does not include the full novel. The complete guide and its source links are accessible from Nota. The book reader shows an empty state until a textbook is supplied.

## Textbook zoom

Textbook readers offer Satu halaman, Skrol and Fokus baca. Scrolling updates the saved reading position, and focus mode hides the companion study panel; preferences are saved per subject. Textbook readers remember the last chapter and page for each subject in local browser storage and reopen that reader on return. Maths also remembers the selected resource. Progress is device- and browser-specific; Bahasa Melayu has no textbook reader yet.

Textbook pages provide zoom in, zoom out, click-to-enlarge and reset controls. A right-click on the page zooms out. The magnified page scrolls within its reader, and the zoom level is retained when turning pages. Mouse users can drag the page to pan in either direction.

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
│   ├── maths/       # Chapter activities, resource catalogue and reader pages
│   ├── physics/     # Physics lessons and textbook pages
│   ├── sains-komputer/ # Sains Komputer lessons and textbook pages
│   ├── add-maths/    # Add Maths lessons and textbook pages
│   ├── pendidikan-islam/ # Pendidikan Islam lessons and textbook pages
│   ├── shared/
│   └── archive/     # Preserved legacy copies
├── Kimia/           # Local textbook and study materials
├── Science/         # Local textbook and study materials
├── Sejarah/         # Local textbook and study materials
├── Maths/           # Local source documents
└── [five remaining subject folders]
```

## Working notes

- Keep this guide and the [HTML blueprint](dashboard-blueprint.html) in sync when the homepage navigation or shared study controls change.
- The current hub is a lightweight static HTML/CSS/JavaScript site so it can be opened locally and hosted on GitHub Pages without a build step.
- Existing subject dashboards are preserved as modules and opened from the hub. The new visual system belongs to the hub; each module can keep a distinct subject style.
- Do not publish or push changes until the user asks for that specific release.
- When new textbook files arrive, place them in the matching subject folder and update that subject's reader path as needed.

## Installed design skills for future work

The gallery redesign used **Genjutsu Design Pack** for the subject artwork direction, **MotionSites Web Builder** for the gallery interaction, and **Apple-style Design** for button states and motion. Their installed skill entries are `genjutsu:cast`, `motionsites-web-builder`, and `apple-design`.

Other installed design skills include `frontend-design`, `impeccable`, `modern-web-guidance`, `ui-ux-pro-max`, and `gsap-core`.

Sejarah textbook page images are rendered from the supplied PDF at approximately 1083 x 1440 pixels for readable zoom. Keep printed page numbers aligned with the source PDF.

The homepage shell and gallery controls use neutral charcoal, grey and white, keeping subject icons and gallery artwork colourful.
Kimia textbook images use the physical PDF page number equal to the printed page plus 9.
