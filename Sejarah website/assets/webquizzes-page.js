
(() => {
  const data = window.SEJARAH_WEB_QUIZZES;
  if (!data) return;
  const nav = document.querySelector('[data-wq-nav]');
  const panel = document.querySelector('[data-wq-panel]');
  if (!nav || !panel) return;
  const pad = n => String(n).padStart(2,'0');
  const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // Build set list
  const sets = [];
  const lubuk = data.lubuk || {};
  Object.keys(lubuk).map(Number).sort((a,b)=>a-b).forEach(k => {
    const s = lubuk[k];
    sets.push({id:'lubuk-'+k, group:'Lubuk Soalan (ikut bab)', label:`Bab ${k} — ${s.title}`, short:`Bab ${k}`, count:(s.questions||[]).length, questions:s.questions||[], source:'Lubuk Soalan'});
  });
  const extra = data.wayground_extra || {};
  if (extra['bab1-4']) sets.push({id:'wg-bab1-4', group:'Wayground / Quizizz', label: extra['bab1-4'].name || 'Bab 1-4 (60 soalan)', short:'Bab 1-4', count:(extra['bab1-4'].questions||[]).length, questions:extra['bab1-4'].questions||[], source:'Wayground'});
  if (extra['bab1-10']) sets.push({id:'wg-bab1-10', group:'Wayground / Quizizz', label: extra['bab1-10'].name || 'Bab 1-10 (40 soalan)', short:'Bab 1-10', count:(extra['bab1-10'].questions||[]).length, questions:extra['bab1-10'].questions||[], source:'Wayground'});
  if (data.wayground_30) sets.push({id:'wg-30', group:'Wayground / Quizizz', label: data.wayground_30.name || 'KSSM 30 soalan', short:'KSSM 30', count:(data.wayground_30.questions||[]).length, questions:data.wayground_30.questions||[], source:'Wayground'});

  let active = sets[0] ? sets[0].id : null;
  const answers = {}; // setId -> {index: optionIndex}
  const checked = {};

  function readHash(){
    const m = location.hash.match(/^#set-(.+)$/);
    if (m && sets.find(s=>s.id===m[1])) return m[1];
    return sets[0] ? sets[0].id : null;
  }

  function renderNav(){
    let html = '';
    let currentGroup = '';
    sets.forEach((s, idx) => {
      if (s.group !== currentGroup){
        if (currentGroup) html += '</div>';
        currentGroup = s.group;
        html += `<div class="lesson-nav-heading"><span>SUMBER</span><strong>${esc(currentGroup)}</strong></div><div class="wq-nav-group">`;
      }
      const isActive = s.id === active;
      html += `<button class="lesson-link${isActive?' is-active':''}" type="button" data-wq-set="${esc(s.id)}"${isActive?' aria-current="true"':''}><span class="lesson-number">${pad(idx+1)}</span><span class="lesson-link-copy"><strong>${esc(s.label)}</strong><small>${s.count} soalan</small></span><span class="lesson-check" aria-hidden="true"></span></button>`;
    });
    if (currentGroup) html += '</div>';
    html += `<div class="wq-total"><span>Jumlah</span><strong>${sets.reduce((n,s)=>n+s.count,0)} soalan</strong></div>`;
    nav.innerHTML = html;
  }

  function renderQuiz(set){
    const qs = set.questions;
    const ans = answers[set.id] || {};
    const isChecked = !!checked[set.id];
    const answered = Object.keys(ans).length;
    const score = qs.reduce((t,q,i)=> t + (ans[i] === q.answer ? 1 : 0), 0);
    return `<div class="quiz-summary"><div><p class="eyebrow">LATIH TUBI</p><h3>${qs.length} soalan objektif</h3><p>Pilih satu jawapan bagi setiap soalan, kemudian tekan <b>Semak jawapan</b>. Sumber: ${esc(set.source)}.</p></div><div class="quiz-score" aria-live="polite"><strong>${isChecked ? score : answered}</strong><span>${isChecked ? ` / ${qs.length} betul` : ` / ${qs.length} dijawab`}</span></div></div>
    <div class="quiz-list">${qs.map((q,i)=>{
      const sel = ans[i];
      const options = (q.options||[]).map((opt,oi)=>{
        const isCorrect = isChecked && oi === q.answer;
        const isWrong = isChecked && sel === oi && oi !== q.answer;
        const isSelected = sel === oi;
        return `<label class="quiz-option${isSelected?' is-selected':''}${isCorrect?' is-correct':''}${isWrong?' is-wrong':''}"><input type="radio" name="wq-${esc(set.id)}-${i}" value="${oi}" data-wq-answer="${i}"${isSelected?' checked':''}${isChecked?' disabled':''}><span class="quiz-letter">${String.fromCharCode(65+oi)}</span><span class="quiz-option-text">${esc(opt)}</span>${isCorrect?'<span class="quiz-mark" aria-hidden="true">✓</span>':''}${isWrong?'<span class="quiz-mark is-wrong-mark" aria-hidden="true">✕</span>':''}</label>`;
      }).join('');
      const feedback = isChecked ? `<div class="quiz-explanation${sel===q.answer?' is-right':''}"><strong>${sel===q.answer?'Betul.':`Jawapan betul: ${String.fromCharCode(65+q.answer)}.`}</strong> ${sel===q.answer?'Jawapan anda tepat.':'Semak semula topik ini dalam nota bab berkaitan.'}</div>` : '';
      return `<article class="quiz-card"><p class="quiz-number">Soalan ${i+1} / ${qs.length}</p><h4>${esc(q.q)}</h4><div class="quiz-options">${options}</div>${feedback}</article>`;
    }).join('')}</div>
    <div class="quiz-actions"><button class="button button-dark" type="button" data-wq-check${answered===0?' disabled':''}>Semak jawapan</button><button class="button button-quiet" type="button" data-wq-reset>Set semula</button><span class="quiz-hint">${answered===0?'Jawab sekurang-kurangnya satu soalan untuk mula.':`${answered} daripada ${qs.length} soalan telah dijawab.`}</span></div>`;
  }

  function renderPanel(){
    const set = sets.find(s=>s.id===active);
    if (!set){ panel.innerHTML = '<p>Tiada soalan ditemui.</p>'; return; }
    panel.innerHTML = `<header class="lesson-header"><div class="lesson-heading"><p class="eyebrow">${esc(set.group.toUpperCase())}</p><h2 tabindex="-1">${esc(set.label)}</h2><p class="lesson-synopsis">Jawab soalan objektif di bawah. Anda boleh semak markah terus dalam halaman ini.</p></div><div class="lesson-header-side"><span class="lesson-page">${set.count} soalan</span></div></header><div data-wq-quiz>${renderQuiz(set)}</div>`;
  }

  function select(id, opts={}){
    if (!sets.find(s=>s.id===id)) return;
    active = id;
    if (opts.hash !== false) history.replaceState(null,'','#set-'+id);
    renderNav(); renderPanel();
    if (opts.focus){ const h = panel.querySelector('h2'); if(h) h.focus({preventScroll:true}); }
    if (opts.scroll) panel.scrollIntoView({behavior:'smooth', block:'start'});
  }

  nav.addEventListener('click', e => {
    const btn = e.target.closest('[data-wq-set]');
    if (!btn) return;
    select(btn.dataset.wqSet, {focus:true});
  });

  panel.addEventListener('change', e => {
    const inp = e.target.closest('[data-wq-answer]');
    if (!inp) return;
    if (!answers[active]) answers[active] = {};
    answers[active][Number(inp.dataset.wqAnswer)] = Number(inp.value);
    const quiz = panel.querySelector('[data-wq-quiz]');
    const set = sets.find(s=>s.id===active);
    if (quiz && set) quiz.innerHTML = renderQuiz(set);
  });

  panel.addEventListener('click', e => {
    const check = e.target.closest('[data-wq-check]');
    if (check){
      checked[active] = true;
      const quiz = panel.querySelector('[data-wq-quiz]');
      const set = sets.find(s=>s.id===active);
      if (quiz && set) quiz.innerHTML = renderQuiz(set);
      const score = panel.querySelector('.quiz-score');
      if (score){ score.setAttribute('tabindex','-1'); score.focus({preventScroll:true}); }
      return;
    }
    const reset = e.target.closest('[data-wq-reset]');
    if (reset){
      delete checked[active]; delete answers[active];
      const quiz = panel.querySelector('[data-wq-quiz]');
      const set = sets.find(s=>s.id===active);
      if (quiz && set) quiz.innerHTML = renderQuiz(set);
      return;
    }
  });

  active = readHash();
  renderNav(); renderPanel();
  if (!location.hash && active) history.replaceState(null,'','#set-'+active);
  window.addEventListener('hashchange', ()=>{ const id=readHash(); if(id && id!==active) select(id,{hash:false}); });
})();
