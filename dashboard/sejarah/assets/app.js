(() => {
  const chapters = [
    { id: 1, title: 'Warisan Negara Bangsa', page: 2 },
    { id: 2, title: 'Kebangkitan Nasionalisme', page: 22 },
    { id: 3, title: 'Konflik Dunia dan Pendudukan Jepun di Negara Kita', page: 50 },
    { id: 4, title: 'Era Peralihan Kuasa British di Negara Kita', page: 92 },
    { id: 5, title: 'Persekutuan Tanah Melayu 1948', page: 124 },
    { id: 6, title: 'Ancaman Komunis dan Perisytiharan Darurat', page: 146 },
    { id: 7, title: 'Usaha ke Arah Kemerdekaan', page: 170 },
    { id: 8, title: 'Pilihan Raya', page: 196 },
    { id: 9, title: 'Perlembagaan Persekutuan Tanah Melayu 1957', page: 214 },
    { id: 10, title: 'Pemasyhuran Kemerdekaan', page: 232 }
  ];
  const progressKey = 'sejarah-f4-progress-v1';
  const tasksKey = 'sejarah-f4-tasks-v1';
  const readJSON = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const readDone = () => new Set(readJSON(progressKey, []).map(Number));
  const saveDone = done => localStorage.setItem(progressKey, JSON.stringify([...done]));
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pad = number => String(number).padStart(2, '0');
  const chapterHref = id => `resources.html#bab-${id}`;
  const renderProgress = () => {
    const done = readDone();
    document.querySelectorAll('[data-done-count]').forEach(el => el.textContent = done.size);
    document.querySelectorAll('[data-progress-fill]').forEach(el => el.style.width = `${done.size * 10}%`);
    document.querySelectorAll('.progress-track').forEach(el => el.setAttribute('aria-valuenow', done.size));
    const next = chapters.find(ch => !done.has(ch.id));
    document.querySelectorAll('[data-next-chapter]').forEach(el => el.textContent = next ? `Next up: Bab ${next.id} · ${next.title}` : 'All ten chapters are marked complete.');
    document.querySelectorAll('[data-home-chapters]').forEach(container => {
      container.innerHTML = chapters.map(ch => `<a class="chapter-tile${done.has(ch.id) ? ' is-done' : ''}" href="${chapterHref(ch.id)}"><span class="tile-number">BAB ${pad(ch.id)}</span><strong>${escapeHTML(ch.title)}</strong><small>Notes &amp; quiz · p. ${ch.page}</small><span class="tile-check" aria-hidden="true">✓</span></a>`).join('');
    });
    const list = document.querySelector('[data-chapter-list]');
    if (list) {
      list.innerHTML = chapters.map(ch => `<article class="chapter-row${done.has(ch.id) ? ' is-done' : ''}" id="bab-${ch.id}" data-chapter-row="${ch.id}" data-search="${escapeHTML((ch.title + ' bab ' + ch.id).toLowerCase())}"><span class="row-number">BAB ${pad(ch.id)}</span><a class="row-title" href="${chapterHref(ch.id)}">${escapeHTML(ch.title)}</a><span class="row-page">Textbook p. ${ch.page}</span><label class="check-label"><input type="checkbox" data-chapter-check="${ch.id}"${done.has(ch.id) ? ' checked' : ''}><span>Done</span></label></article>`).join('');
      list.querySelectorAll('[data-chapter-check]').forEach(box => box.addEventListener('change', () => {
        const current = readDone(); const id = Number(box.dataset.chapterCheck);
        box.checked ? current.add(id) : current.delete(id); saveDone(current); renderProgress();
      }));
    }
  };
  const search = document.querySelector('[data-chapter-search]');
  if (search) search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    document.querySelectorAll('[data-chapter-row]').forEach(row => row.hidden = !row.dataset.search.includes(query));
  });
  const chapterSelect = document.querySelector('[data-task-form] select[name="chapter"]');
  if (chapterSelect) chapters.forEach(ch => { const option = document.createElement('option'); option.value = ch.id; option.textContent = `Bab ${ch.id} · ${ch.title}`; chapterSelect.appendChild(option); });
  const taskForm = document.querySelector('[data-task-form]');
  const taskList = document.querySelector('[data-task-list]');
  const emptyTasks = document.querySelector('[data-empty-tasks]');
  const getTasks = () => readJSON(tasksKey, []);
  const setTasks = tasks => localStorage.setItem(tasksKey, JSON.stringify(tasks));
  const renderTasks = () => {
    if (!taskList) return;
    const tasks = getTasks();
    taskList.innerHTML = tasks.map(task => {
      const chapter = chapters.find(ch => ch.id === Number(task.chapter));
      const meta = [chapter ? `Bab ${chapter.id} · ${chapter.title}` : '', task.date ? new Date(`${task.date}T12:00:00`).toLocaleDateString(undefined, {day:'numeric', month:'short', year:'numeric'}) : ''].filter(Boolean).join(' · ');
      return `<div class="task-item${task.done ? ' is-done' : ''}"><input type="checkbox" aria-label="Mark ${escapeHTML(task.title)} complete" data-task-toggle="${escapeHTML(task.id)}"${task.done ? ' checked' : ''}><span class="task-text">${escapeHTML(task.title)}${meta ? `<small class="task-meta">${escapeHTML(meta)}</small>` : ''}</span><button class="delete-task" type="button" aria-label="Delete ${escapeHTML(task.title)}" data-task-delete="${escapeHTML(task.id)}">×</button></div>`;
    }).join('');
    if (emptyTasks) emptyTasks.hidden = tasks.length > 0;
    taskList.querySelectorAll('[data-task-toggle]').forEach(box => box.addEventListener('change', () => { const tasks = getTasks(); const item = tasks.find(t => t.id === box.dataset.taskToggle); if (item) item.done = box.checked; setTasks(tasks); renderTasks(); }));
    taskList.querySelectorAll('[data-task-delete]').forEach(button => button.addEventListener('click', () => { setTasks(getTasks().filter(t => t.id !== button.dataset.taskDelete)); renderTasks(); }));
  };
  if (taskForm) taskForm.addEventListener('submit', event => {
    event.preventDefault(); const form = new FormData(taskForm); const title = String(form.get('title') || '').trim(); if (!title) return;
    const tasks = getTasks(); tasks.unshift({id:`${Date.now()}-${Math.random().toString(16).slice(2)}`, title, chapter:String(form.get('chapter') || ''), date:String(form.get('date') || ''), done:false});
    setTasks(tasks); taskForm.reset(); renderTasks(); document.querySelector('#task-title').focus();
  });
  document.querySelector('[data-clear-completed]')?.addEventListener('click', () => { setTasks(getTasks().filter(task => !task.done)); renderTasks(); });

  const materials = window.SEJARAH_MATERIALS || {};
  const lessonNav = document.querySelector('[data-lesson-nav]');
  const lessonPanel = document.querySelector('[data-lesson-panel]');
  const availableIds = Object.keys(materials).map(Number).filter(id => Number.isFinite(id) && materials[id]).sort((a, b) => a - b);
  const quizAnswers = {};
  const quizChecked = {};
  const lessonTabs = {};
  let activeLesson = availableIds[0] || 1;

  const getLesson = id => materials[id] || materials[String(id)];
  const flashcardsFor = chapter => [
    ...chapter.terms.map(term => ({ kind: 'Istilah', front: `Apakah maksud "${term.term}"?`, back: term.meaning })),
    ...chapter.sections.map(section => ({ kind: 'Isi utama', front: `Apakah perkara utama dalam ${section.heading}?`, back: section.highlight || section.points[0] || '' }))
  ];

  const readHash = () => {
    const match = location.hash.match(/^#bab-(\d+)$/);
    const id = match ? Number(match[1]) : NaN;
    return availableIds.includes(id) ? id : availableIds[0];
  };

  const renderLessonNav = () => {
    if (!lessonNav) return;
    const done = readDone();
    lessonNav.innerHTML = `<div class="lesson-nav-heading"><span>KSSM · 10 BAB</span><strong>Pilih bab</strong></div>` + availableIds.map(id => {
      const chapter = getLesson(id);
      const isDone = done.has(id);
      const isActive = id === activeLesson;
      return `<button class="lesson-link${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}" type="button" data-lesson="${id}"${isActive ? ' aria-current="true"' : ''}><span class="lesson-number">${pad(id)}</span><span class="lesson-link-copy"><strong>${escapeHTML(chapter.title)}</strong><small>${chapter.sections.length} bahagian · ${chapter.quiz.length} soalan</small></span><span class="lesson-check" aria-hidden="true">${isDone ? '✓' : ''}</span></button>`;
    }).join('');
  };

  const quizMarkup = (chapter, id) => {
    const answers = quizAnswers[id] || {};
    const checked = Boolean(quizChecked[id]);
    const answered = Object.keys(answers).length;
    const score = chapter.quiz.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0);
    return `<div class="quiz-summary"><div><p class="eyebrow">SEMAK KEFAHAMAN</p><h3>${chapter.quiz.length} soalan objektif</h3><p>Pilih satu jawapan bagi setiap soalan. Markah dikira selepas anda menekan “Semak jawapan”.</p></div><div class="quiz-score" aria-live="polite"><strong>${checked ? score : answered}</strong><span>${checked ? ` / ${chapter.quiz.length} betul` : ` / ${chapter.quiz.length} dijawab`}</span></div></div><div class="quiz-list">${chapter.quiz.map((question, index) => {
      const selected = answers[index];
      const optionMarkup = question.options.map((option, optionIndex) => {
        const isCorrect = checked && optionIndex === question.answer;
        const isWrong = checked && selected === optionIndex && optionIndex !== question.answer;
        const isSelected = selected === optionIndex;
        return `<label class="quiz-option${isSelected ? ' is-selected' : ''}${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}"><input type="radio" name="quiz-${id}-${index}" value="${optionIndex}" data-quiz-answer="${index}"${isSelected ? ' checked' : ''}${checked ? ' disabled' : ''}><span class="quiz-letter">${String.fromCharCode(65 + optionIndex)}</span><span class="quiz-option-text">${escapeHTML(option)}</span>${isCorrect ? '<span class="quiz-mark" aria-hidden="true">✓</span>' : ''}${isWrong ? '<span class="quiz-mark is-wrong-mark" aria-hidden="true">×</span>' : ''}</label>`;
      }).join('');
      const feedback = checked ? `<div class="quiz-explanation${selected === question.answer ? ' is-right' : ''}"><strong>${selected === question.answer ? 'Betul.' : `Jawapan betul: ${String.fromCharCode(65 + question.answer)}.`}</strong> ${escapeHTML(question.explanation)}</div>` : '';
      return `<article class="quiz-card"><p class="quiz-number">Soalan ${index + 1} / ${chapter.quiz.length}</p><h4>${escapeHTML(question.q)}</h4><div class="quiz-options">${optionMarkup}</div>${feedback}</article>`;
    }).join('')}</div><div class="quiz-actions"><button class="button button-dark" type="button" data-quiz-check${answered === 0 ? ' disabled' : ''}>Semak jawapan</button><button class="button button-quiet" type="button" data-quiz-reset>Set semula</button><span class="quiz-hint">${answered === 0 ? 'Jawab sekurang-kurangnya satu soalan untuk mula.' : `${answered} daripada ${chapter.quiz.length} soalan telah dijawab.`}</span></div>`;
  };

  const notesMarkup = chapter => `<div class="note-sections">${chapter.sections.map(section => {
    const keyPoint = section.highlight || section.points[0] || '';
    const supportingPoints = section.highlight ? section.points : section.points.slice(1);
    return `<section class="note-section"><h3>${escapeHTML(section.heading)}</h3><aside class="key-point"><span>INGAT INI</span><p>${escapeHTML(keyPoint)}</p></aside>${supportingPoints.length ? `<ul>${supportingPoints.map(point => `<li>${escapeHTML(point)}</li>`).join('')}</ul>` : ''}</section>`;
  }).join('')}</div>`;

  const flashcardsMarkup = chapter => {
    const cards = flashcardsFor(chapter);
    return `<div class="view-intro"><p class="eyebrow">LATIHAN INGATAN</p><h3>${cards.length} kad imbas</h3><p>Cuba jawab dalam fikiran dahulu, kemudian buka kad untuk melihat jawapan.</p></div><div class="flashcard-grid">${cards.map((card, index) => `<details class="flashcard"><summary><span class="flashcard-kind">${escapeHTML(card.kind)} ? ${String(index + 1).padStart(2, '0')}</span><strong>${escapeHTML(card.front)}</strong><span class="flashcard-hint">Tekan untuk lihat jawapan <span aria-hidden="true">?</span></span></summary><div class="flashcard-answer"><span>JAWAPAN</span><p>${escapeHTML(card.back)}</p></div></details>`).join('')}</div>`;
  };

  const lessonPanelMarkup = (chapter, id) => {
    const done = readDone();
    const currentTab = lessonTabs[id] || 'notes';
    const tabData = [
      { key: 'notes', label: 'Nota ringkas', count: chapter.sections.length },
      { key: 'flashcards', label: 'Kad imbas', count: flashcardsFor(chapter).length },
      { key: 'quiz', label: 'Kuiz', count: chapter.quiz.length },
      { key: 'book', label: 'Buku teks', count: '' },
      { key: 'practice', label: 'Latihan tambahan', count: '' },
      { key: 'terms', label: 'Istilah', count: chapter.terms.length },
      { key: 'written', label: 'Soalan struktur', count: chapter.structured.length }
    ];
    return `<header class="lesson-header"><div class="lesson-heading"><p class="eyebrow">BAB ${pad(id)} · ${escapeHTML(chapter.theme)}</p><h2 tabindex="-1">${escapeHTML(chapter.title)}</h2><p class="lesson-synopsis">${escapeHTML(chapter.synopsis)}</p></div><div class="lesson-header-side"><span class="lesson-page">Textbook p. ${chapter.page}</span><label class="lesson-complete${done.has(id) ? ' is-done' : ''}"><input type="checkbox" data-lesson-done="${id}"${done.has(id) ? ' checked' : ''}><span>${done.has(id) ? 'Bab selesai' : 'Tandakan selesai'}</span></label></div></header><div class="lesson-tabs" role="tablist" aria-label="Study material sections">${tabData.map(tab => `<button class="lesson-tab${currentTab === tab.key ? ' is-active' : ''}" type="button" role="tab" id="tab-${id}-${tab.key}" aria-controls="panel-${id}-${tab.key}" aria-selected="${currentTab === tab.key}" tabindex="${currentTab === tab.key ? '0' : '-1'}" data-tab="${tab.key}">${tab.label}<span>${tab.count}</span></button>`).join('')}</div><div class="lesson-views">${tabData.map(tab => `<section class="lesson-view" id="panel-${id}-${tab.key}" role="tabpanel" aria-labelledby="tab-${id}-${tab.key}" data-view="${tab.key}"${currentTab === tab.key ? '' : ' hidden'}>${tab.key === 'notes' ? `<div class="lesson-focus"><strong>Fokus peperiksaan.</strong> ${escapeHTML(chapter.focus)}</div>${notesMarkup(chapter)}` : ''}${tab.key === 'book' ? `<div class="history-reader"><div class="history-controls"><button type="button" data-book-step="-1">← Sebelum</button><label>Halaman <input type="number" data-book-page min="1" max="256" value="${chapter.page}"></label><button type="button" data-book-step="1">Seterusnya →</button></div><img data-book-image src="pages/page-${String(chapter.page).padStart(3,'0')}.jpg" alt="Halaman ${chapter.page} buku teks Sejarah"></div>` : ''}${tab.key === 'practice' ? '<div data-additional-practice></div>' : ''}${tab.key === 'terms' ? `<div class="view-intro"><p class="eyebrow">KATA KUNCI</p><h3>Istilah penting</h3><p>Gunakan istilah ini dengan tepat dalam jawapan anda.</p></div><div class="term-grid">${chapter.terms.map(term => `<div class="term-card"><strong>${escapeHTML(term.term)}</strong><p>${escapeHTML(term.meaning)}</p></div>`).join('')}</div>` : ''}${tab.key === 'flashcards' ? flashcardsMarkup(chapter) : ''}${tab.key === 'quiz' ? `<div data-quiz-block>${quizMarkup(chapter, id)}</div>` : ''}${tab.key === 'written' ? `<div class="view-intro"><p class="eyebrow">LATIHAN BERTULIS</p><h3>Soalan struktur</h3><p>Cuba jawab dahulu dalam bentuk isi penting, kemudian buka jawapan contoh untuk menyemak.</p></div><div class="written-list">${chapter.structured.map((item, index) => `<details class="written-card"><summary><span class="written-number">Soalan ${index + 1}</span><span class="written-question">${escapeHTML(item.q)}</span><span class="written-toggle">Jawapan contoh</span></summary><div class="model-answer"><p class="eyebrow">JAWAPAN CONTOH</p><p>${escapeHTML(item.answer)}</p></div></details>`).join('')}</div>` : ''}</section>`).join('')}</div><nav class="lesson-pager" aria-label="Chapter navigation"><button type="button" data-lesson-prev${id === availableIds[0] ? ' disabled' : ''}>← Bab sebelumnya</button><span>Bab ${pad(id)} daripada 10</span><button type="button" data-lesson-next${id === availableIds[availableIds.length - 1] ? ' disabled' : ''}>Bab seterusnya →</button></nav>`;
  };

  const syncLessonTabs = (id, tabKey) => {
    lessonPanel.querySelectorAll('[data-tab]').forEach(button => {
      const isActive = button.dataset.tab === tabKey;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-selected', String(isActive));
      button.tabIndex = isActive ? 0 : -1;
    });
    lessonPanel.querySelectorAll('[data-view]').forEach(view => { view.hidden = view.dataset.view !== tabKey; });
    lessonTabs[id] = tabKey;
  };

  const renderLesson = (focusHeading = false) => {
    if (!lessonPanel || !lessonNav) return;
    const id = activeLesson;
    const chapter = getLesson(id);
    if (!chapter) return;
    renderLessonNav();
    lessonPanel.innerHTML = lessonPanelMarkup(chapter, id);
    window.mountAdditionalPractice(lessonPanel.querySelector('[data-additional-practice]'), chapter.quiz.map(q=>({question:q.q,options:q.options,answer:q.answer,explanation:q.explanation})));
    const heading = lessonPanel.querySelector('h2');
    if (focusHeading && heading) heading.focus({ preventScroll: true });
  };

  const activateLesson = (id, options = {}) => {
    if (!getLesson(id)) return;
    activeLesson = id;
    if (options.updateHash !== false) history.pushState({ lesson: id }, '', `#bab-${id}`);
    renderLesson(Boolean(options.focusHeading));
    if (options.scroll) lessonPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (lessonNav && lessonPanel && availableIds.length) {
    activeLesson = readHash();
    renderLesson();
    if (!location.hash) history.replaceState({ lesson: activeLesson }, '', `#bab-${activeLesson}`);

    lessonNav.addEventListener('click', event => {
      const button = event.target.closest('[data-lesson]');
      if (!button) return;
      activateLesson(Number(button.dataset.lesson), { focusHeading: true });
    });

    lessonPanel.addEventListener('click', event => {
      const step = event.target.closest('[data-book-step]');
      if (step) { const input = lessonPanel.querySelector('[data-book-page]'); input.value = Math.max(1, Math.min(256, Number(input.value) + Number(step.dataset.bookStep))); input.dispatchEvent(new Event('change', {bubbles:true})); return; }
      const tab = event.target.closest('[data-tab]');
      if (tab) { syncLessonTabs(activeLesson, tab.dataset.tab); return; }
      const check = event.target.closest('[data-quiz-check]');
      if (check) {
        quizChecked[activeLesson] = true;
        const block = lessonPanel.querySelector('[data-quiz-block]');
        if (block) block.innerHTML = quizMarkup(getLesson(activeLesson), activeLesson);
        const score = lessonPanel.querySelector('.quiz-score');
        if (score) { score.setAttribute('tabindex', '-1'); score.focus({ preventScroll: true }); }
        return;
      }
      const reset = event.target.closest('[data-quiz-reset]');
      if (reset) {
        delete quizChecked[activeLesson];
        delete quizAnswers[activeLesson];
        const block = lessonPanel.querySelector('[data-quiz-block]');
        if (block) block.innerHTML = quizMarkup(getLesson(activeLesson), activeLesson);
        return;
      }
      const previous = event.target.closest('[data-lesson-prev]');
      if (previous) activateLesson(activeLesson - 1, { focusHeading: true, scroll: true });
      const next = event.target.closest('[data-lesson-next]');
      if (next) activateLesson(activeLesson + 1, { focusHeading: true, scroll: true });
    });

    lessonPanel.addEventListener('change', event => {
      const pageInput = event.target.closest('[data-book-page]');
      if (pageInput) { const page = Math.max(1, Math.min(256, Number(pageInput.value) || 1)); pageInput.value = page; const image = lessonPanel.querySelector('[data-book-image]'); image.src = `pages/page-${String(page).padStart(3,'0')}.jpg`; image.alt = `Halaman ${page} buku teks Sejarah`; return; }
      const answer = event.target.closest('[data-quiz-answer]');
      if (answer) {
        if (!quizAnswers[activeLesson]) quizAnswers[activeLesson] = {};
        quizAnswers[activeLesson][Number(answer.dataset.quizAnswer)] = Number(answer.value);
        const block = lessonPanel.querySelector('[data-quiz-block]');
        if (block) block.innerHTML = quizMarkup(getLesson(activeLesson), activeLesson);
        const sameQuestion = lessonPanel.querySelector(`[data-quiz-answer="${answer.dataset.quizAnswer}"]:checked`);
        if (sameQuestion) sameQuestion.focus({ preventScroll: true });
        return;
      }
      const complete = event.target.closest('[data-lesson-done]');
      if (complete) {
        const done = readDone();
        const id = Number(complete.dataset.lessonDone);
        complete.checked ? done.add(id) : done.delete(id);
        saveDone(done);
        renderProgress();
        complete.closest('.lesson-complete')?.classList.toggle('is-done', complete.checked);
        const label = complete.closest('.lesson-complete')?.querySelector('span');
        if (label) label.textContent = complete.checked ? 'Bab selesai' : 'Tandakan selesai';
        renderLessonNav();
      }
    });

    window.addEventListener('hashchange', () => {
      const id = readHash();
      if (id && id !== activeLesson) activateLesson(id, { updateHash: false });
    });
  }

  renderProgress();
  renderTasks();
})();
