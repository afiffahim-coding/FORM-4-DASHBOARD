/* Shared extra practice: questions and answers come from each subject's own chapter data. */
window.mountAdditionalPractice = function (host, questions, chapter = {}) {
  let index = 0, mode = 'judge';
  const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const normalize = s => s.normalize('NFKC').toLocaleLowerCase().trim().replace(/\s+/g, ' ').replace(/[.!?。]+$/g, '');
  function draw() {
    const modes = `<div class="practice-modes" role="group" aria-label="Jenis latihan">${[['judge','Betul atau salah'],['write','Tulis jawapan'],['tips','Petua'],['faq','Soalan lazim']].map(([key,label]) => `<button type="button" data-mode="${key}" aria-pressed="${mode === key}">${label}</button>`).join('')}</div>`;
    function bindModes() {
      host.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => { mode = button.dataset.mode; draw(); host.querySelector('[data-mode="' + mode + '"]').focus({preventScroll:true}); }));
    }
    if (mode === 'tips' || mode === 'faq') {
      const entries = [...(chapter.faq || []), ...(chapter.cards || []), ...questions.map(q => [q.question, q.options[q.answer] + (q.explanation ? ' ? ' + q.explanation : '')])];
      const unique = entries.filter((entry, i) => entries.findIndex(other => other[0] === entry[0]) === i);
      const content = mode === 'tips'
        ? `<h4>Petua belajar</h4><p>${escape(chapter.tip || 'Rujuk nota bab dan semak jawapan menggunakan buku teks.')}</p>`
        : `<h4>Soalan lazim</h4>${unique.length ? unique.map(([question,answer]) => `<details><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`).join('') : '<p>Soalan belum tersedia untuk bab ini.</p>'}`;
      host.innerHTML = `<section class="shared-practice"><h3>Latihan tambahan</h3>${modes}${content}</section>`;
      bindModes();
      return;
    }
    if (!questions.length) { host.innerHTML = `<section class="shared-practice"><h3>Latihan tambahan</h3>${modes}<p>Latihan untuk bab ini belum tersedia.</p></section>`; bindModes(); return; }
    const q = questions[index % questions.length], correct = q.options[q.answer];
    const candidateIndex = index % 2 === 0 ? q.answer : (q.answer + 1) % q.options.length;
    host.innerHTML = `<section class="shared-practice"><h3>Latihan tambahan</h3>${modes}<p>Soalan ${index + 1} / ${questions.length}</p><h4>${escape(q.question)}</h4>${mode === 'judge' ? `<p>Cadangan jawapan: <strong>${escape(q.options[candidateIndex])}</strong></p><p>Adakah cadangan ini jawapan yang betul?</p><div class="practice-modes"><button type="button" data-judge="true">Betul</button><button type="button" data-judge="false">Salah</button></div>` : `<label>Jawapan anda <input data-response type="text" autocomplete="off"></label><p>Gunakan jawapan ringkas; ejaan dan perkataan perlu sepadan dengan jawapan contoh.</p><button type="button" data-check>Semak jawapan</button>`}<p data-feedback role="status"></p><button type="button" data-next>Soalan seterusnya</button></section>`;
    bindModes();
    host.querySelectorAll('[data-judge]').forEach(b => b.addEventListener('click', () => feedback((b.dataset.judge === 'true') === (candidateIndex === q.answer))));
    host.querySelector('[data-check]')?.addEventListener('click', () => { const input = host.querySelector('[data-response]').value; if (!input.trim()) { host.querySelector('[data-feedback]').textContent = 'Tulis jawapan dahulu.'; return; } feedback(normalize(input) === normalize(correct)); });
    host.querySelector('[data-next]').addEventListener('click', () => { index = (index + 1) % questions.length; draw(); });
    function feedback(right) { host.querySelector('[data-feedback]').innerHTML = `<strong>${right ? 'Betul!' : 'Semak jawapan anda.'}</strong> Jawapan contoh: ${escape(correct)}. ${escape(q.explanation || '')}${mode === 'write' && !right ? ' Jawapan yang berbeza perkataan mungkin juga betul; bandingkan maksudnya.' : ''}`; }
  }
  draw();
};
