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
  const renderProgress = () => {
    const done = readDone();
    document.querySelectorAll('[data-done-count]').forEach(el => el.textContent = done.size);
    document.querySelectorAll('[data-progress-fill]').forEach(el => el.style.width = `${done.size * 10}%`);
    document.querySelectorAll('.progress-track').forEach(el => el.setAttribute('aria-valuenow', done.size));
    const next = chapters.find(ch => !done.has(ch.id));
    document.querySelectorAll('[data-next-chapter]').forEach(el => el.textContent = next ? `Next up: Bab ${next.id} · ${next.title}` : 'All ten chapters are marked complete.');
    document.querySelectorAll('[data-home-chapters]').forEach(container => {
      container.innerHTML = chapters.map(ch => `<a class="chapter-tile${done.has(ch.id) ? ' is-done' : ''}" href="chapters.html#bab-${ch.id}"><span class="tile-number">BAB ${String(ch.id).padStart(2, '0')}</span><strong>${escapeHTML(ch.title)}</strong><small>Textbook p. ${ch.page}</small><span class="tile-check" aria-hidden="true">✓</span></a>`).join('');
    });
    const list = document.querySelector('[data-chapter-list]');
    if (list) {
      list.innerHTML = chapters.map(ch => `<article class="chapter-row${done.has(ch.id) ? ' is-done' : ''}" id="bab-${ch.id}" data-chapter-row="${ch.id}" data-search="${escapeHTML(ch.title.toLowerCase())}"><span class="row-number">BAB ${String(ch.id).padStart(2, '0')}</span><a class="row-title" href="resources.html">${escapeHTML(ch.title)}</a><span class="row-page">Textbook p. ${ch.page}</span><label class="check-label"><input type="checkbox" data-chapter-check="${ch.id}"${done.has(ch.id) ? ' checked' : ''}><span>Done</span></label></article>`).join('');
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
  renderProgress(); renderTasks();
})();
