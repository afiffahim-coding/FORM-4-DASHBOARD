(() => {
  const name = new URLSearchParams(location.search).get('subject') || 'Kimia';
  const sources = {Kimia:'data-kimia.js', Science:'data-science.js', Sejarah:'../sejarah/assets/materials.js'};
  const legacy = {Kimia:'../kimia/index.html', Science:'../science/index.html', Sejarah:'../sejarah/resources.html'};
  const tabs = [['summary','Ringkasan'],['notes','Nota'],['cards','Kad imbas'],['quiz','Kuiz'],['book','Buku teks'],['practice','Betul atau salah'],['fill','Isi tempat kosong'],['tips','Petua'],['faq','Soalan lazim']];
  const $ = s => document.querySelector(s), esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let chapters=[], current=0, tab='summary', card=0, question=0, page=1;
  let resumePending = true, revealResumedReader = false;
  let bookMode='cards', bookCard=0, bookQuestion=0, bookChoice=null;
  document.body.dataset.subject=name.toLowerCase(); $('#subject').textContent=name; document.title=name+' · Form 4';
  if(legacy[name]){const a=$('#legacy');a.hidden=false;a.href=legacy[name]}
  const primaryTabs = [...tabs.slice(0, 5), ['practice', 'Latihan tambahan']];
  const extraTabs = tabs.slice(5);
  $('#tools').innerHTML = `<div class="primary-tools"><button type="button" class="tool-arrow" data-direction="-1" aria-label="Pilihan sebelumnya" hidden>?</button><div class="primary-tool-list">${primaryTabs.map(([key,label])=>`<button type="button" data-tab="${key}">${label}</button>`).join('')}</div><button type="button" class="tool-arrow" data-direction="1" aria-label="Pilihan seterusnya" hidden>?</button></div>`;
  const toolList = $('.primary-tool-list');
  const toolArrows = [...document.querySelectorAll('.tool-arrow')];
  function updateToolArrows() {
    const overflow = toolList.scrollWidth > toolList.clientWidth + 1;
    for (const arrow of toolArrows) arrow.hidden = !overflow;
    toolArrows[0].disabled = toolList.scrollLeft < 1;
    toolArrows[1].disabled = toolList.scrollLeft + toolList.clientWidth >= toolList.scrollWidth - 1;
  }
  new ResizeObserver(updateToolArrows).observe($('#tools'));
  toolList.addEventListener('scroll', updateToolArrows, { passive: true });
  function renderBookStudy() {
    const chapter = chapters[current];
    const panel = $('#book-study');
    panel.hidden = tab !== 'book' || !chapter;
    if (panel.hidden) return;
    panel.querySelectorAll('[data-book-mode]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.bookMode === bookMode));
    });
    const content = $('#book-study-content');
    const cards = chapter.cards || [];
    const questions = chapter.quiz || [];
    if (bookMode === 'summary') {
      content.innerHTML = `<h4>Idea utama</h4><p>${esc(chapter.summary || chapter.desc)}</p>${chapter.tip ? `<div class="book-study-tip"><strong>Petua belajar</strong><p>${esc(chapter.tip)}</p></div>` : ''}`;
    } else if (bookMode === 'notes') {
      const notes = chapter.notes || [];
      content.innerHTML = notes.length ? notes.map(note => `<article class="book-study-note"><h4>${esc(note[0])}</h4><p>${esc(note[1])}</p></article>`).join('') : `<p>${esc(chapter.summary || chapter.desc)}</p>`;
    } else if (bookMode === 'cards') {
      if (!cards.length) { content.innerHTML = empty('Kad imbas untuk bab ini belum ditambah.'); return; }
      bookCard %= cards.length;
      const item = cards[bookCard];
      content.innerHTML = `<p class="book-study-count">Kad ${bookCard + 1} / ${cards.length}</p><details class="book-study-card"><summary>${esc(item[0])}</summary><p>${esc(item[1])}</p></details><div class="book-study-actions"><button type="button" data-book-card="-1">← Sebelum</button><button type="button" data-book-card="1">Seterusnya →</button></div>`;
      content.querySelectorAll('[data-book-card]').forEach(button => {
        button.onclick = () => { bookCard = (bookCard + Number(button.dataset.bookCard) + cards.length) % cards.length; renderBookStudy(); };
      });
    } else {
      if (!questions.length) { content.innerHTML = empty('Soalan untuk bab ini belum ditambah.'); return; }
      bookQuestion %= questions.length;
      const item = questions[bookQuestion];
      const correct = Number(item[2]);
      content.innerHTML = `<p class="book-study-count">Soalan ${bookQuestion + 1} / ${questions.length}</p><h4>${esc(item[0])}</h4><div class="book-study-choices">${item[1].map((option,i)=>`<button type="button" data-book-choice="${i}" aria-pressed="${bookChoice === i}">${esc(option)}</button>`).join('')}</div><div class="book-study-feedback" role="status"></div><div class="book-study-actions"><button type="button" data-book-next>Soalan seterusnya →</button></div>`;
      const feedback = content.querySelector('.book-study-feedback');
      function showFeedback() {
        if (bookChoice === null) return;
        feedback.innerHTML = `<strong>${bookChoice === correct ? 'Betul' : 'Semak jawapan anda'}</strong><p>Jawapan contoh: ${esc(item[1][correct])}. ${esc(item[3] || '')}</p>`;
      }
      content.querySelectorAll('[data-book-choice]').forEach(button => {
        button.onclick = () => {
          bookChoice = Number(button.dataset.bookChoice);
          content.querySelectorAll('[data-book-choice]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
          showFeedback();
        };
      });
      content.querySelector('[data-book-next]').onclick = () => { bookQuestion = (bookQuestion + 1) % questions.length; bookChoice = null; renderBookStudy(); };
      showFeedback();
    }
  }
  $('#book-study').onclick = event => {
    const button = event.target.closest('[data-book-mode]');
    if (!button) return;
    bookMode = button.dataset.bookMode;
    renderBookStudy();
  };
  function loadMathsFile(file) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = '../maths/' + file;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }
  function historyStudyData(id, x) {
    const cards=x.terms.map(t=>[t.term,t.meaning]);
    const quiz=x.quiz.map(q=>[q.q,q.options,q.answer,q.explanation]);
    x.terms.forEach((term,i)=>{
      const other=x.terms.filter((_,j)=>j!==i).slice(0,3).map(t=>t.meaning);
      const answer=i%4,options=[...other];options.splice(answer,0,term.meaning);
      quiz.push(['Apakah maksud '+term.term+' dalam bab ini?',options,answer,term.meaning]);
    });
    const extra=[
      ['Antara berikut, manakah undang-undang Kesultanan Melayu Melaka?','Hukum Kanun Melaka','Perlembagaan 1957','Akta Pendidikan 1996','Perjanjian Persekutuan 1948'],
      ['Apakah peranan akhbar dan majalah dalam kebangkitan nasionalisme?','Menyebarkan kesedaran dan idea kepada masyarakat','Menghapuskan semua bentuk pendidikan','Menggantikan semua pilihan raya','Menutup perbincangan masyarakat'],
      ['Apakah kesan pendudukan Jepun yang dipelajari dalam bab ini?','Kesukaran hidup dan perubahan pentadbiran','Kemerdekaan terus pada tahun 1942','Persekutuan Malaysia ditubuhkan pada tahun 1942','Pentadbiran British terus kekal tanpa perubahan'],
      ['Apakah rancangan British yang mendapat tentangan orang Melayu selepas perang?','Malayan Union','Rukun Negara','Dasar Ekonomi Baru','Wawasan 2020'],
      ['Bilakah Persekutuan Tanah Melayu 1948 dibentuk?','1948','1942','1955','1963'],
      ['Apakah ancaman yang menyebabkan darurat diisytiharkan pada 1948?','Ancaman komunis','Ancaman letusan gunung berapi','Ancaman peperangan angkasa','Ancaman kemarau semata-mata'],
      ['Apakah kepentingan kerjasama antara kaum dalam usaha kemerdekaan?','Membantu membina persefahaman politik','Menghapuskan keperluan perundingan','Menamatkan semua perbezaan pandangan serta-merta','Menggantikan setiap pilihan raya'],
      ['Apakah tujuan pilihan raya?','Memilih wakil melalui proses pengundian','Melantik wakil secara rawak','Menghapuskan perwakilan','Menggantikan semua perlembagaan'],
      ['Apakah fungsi perlembagaan?','Menjadi asas undang-undang dan pemerintahan negara','Menggantikan semua institusi negara secara automatik','Menentukan cuaca tahunan','Menjadi jadual sekolah'],
      ['Bilakah kemerdekaan Persekutuan Tanah Melayu dimasyhurkan?','31 Ogos 1957','31 Ogos 1948','16 September 1942','1 Januari 1969']
    ][Number(id)-1];
    const [question,correct,...wrong]=extra;const answer=(Number(id)-1)%4,options=[...wrong];options.splice(answer,0,correct);
    quiz.push([question,options,answer,'Jawapan: '+correct+'.']);
    const used=new Set(cards.map(c=>c[0].toLowerCase().trim()));
    for(const q of quiz){if(cards.length>=15)break;const key=q[0].toLowerCase().trim();if(!used.has(key)){cards.push([q[0],q[1][q[2]]]);used.add(key);}}
    return {cards,quiz};
  }
  function load(){
    if (name === 'Bahasa Melayu') {
      const script = document.createElement('script');
      script.src = '../bahasa-melayu/chapters.js';
      script.onload = () => { chapters = window.SUBJECT_DATA; render(); };
      script.onerror = () => { $('#content').textContent = 'Bahan Bahasa Melayu gagal dimuatkan. Muat semula halaman.'; };
      document.head.append(script);
      return;
    }
    if (name === 'Pendidikan Islam') {
      Promise.all(['chapters.js', 'resources.js', 'reader.js'].map(file => new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = '../pendidikan-islam/' + file;
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      }))).then(() => { chapters = window.SUBJECT_DATA; render(); }).catch(() => {
        $('#content').textContent = 'Bahan Pendidikan Islam gagal dimuatkan. Muat semula halaman untuk mencuba lagi.';
      });
      return;
    }
    if (name === 'Add Maths') {
      Promise.all(['chapters.js', 'resources.js', 'reader.js'].map(file => new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = '../add-maths/' + file;
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      }))).then(() => { chapters = window.SUBJECT_DATA; render(); }).catch(() => {
        $('#content').textContent = 'Bahan Matematik Tambahan gagal dimuatkan. Muat semula halaman untuk mencuba lagi.';
      });
      return;
    }
    if (name === 'Sains Komputer') {
      Promise.all(['chapters.js', 'resources.js', 'reader.js'].map(file => new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = '../sains-komputer/' + file;
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      }))).then(() => { chapters = window.SUBJECT_DATA; render(); }).catch(() => {
        $('#content').textContent = 'Bahan Sains Komputer gagal dimuatkan. Muat semula halaman untuk mencuba lagi.';
      });
      return;
    }
    if (name === 'Physics') {
      Promise.all(['chapters.js', 'resources.js', 'reader.js'].map(file => new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = '../physics/' + file;
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      }))).then(() => { chapters = window.SUBJECT_DATA; render(); }).catch(() => {
        $('#content').textContent = 'Bahan Fizik gagal dimuatkan. Muat semula halaman untuk mencuba lagi.';
      });
      return;
    }
    if (name === 'Maths') {
      Promise.all(['chapters.js', 'library.js', 'reader.js'].map(loadMathsFile)).then(() => {
        chapters = window.SUBJECT_DATA;
        render();
      }).catch(() => {
        $('#content').textContent = 'Bahan Matematik gagal dimuatkan. Muat semula halaman untuk mencuba lagi.';
      });
      return;
    }
    if(!sources[name]){render();return}const s=document.createElement('script');s.src=sources[name];s.onload=()=>{if(name==='Sejarah') chapters=Object.entries(window.SEJARAH_MATERIALS).map(([id,x])=>({n:+id,name:x.title,desc:x.synopsis,summary:x.synopsis,notes:x.sections.map(y=>[y.heading,[y.highlight,...y.points].filter(Boolean).join(' ')]),...historyStudyData(id,x),tip:x.focus,print:[x.page,Math.min(256,(window.SEJARAH_MATERIALS[+id+1]?.page || 257)-1)]}));else chapters=window.SUBJECT_DATA||[];page=chapters[0]?.print?.[0]||1;render()};s.onerror=()=>render();document.head.appendChild(s)}
  function render(){if(resumePending && chapters.length){resumePending=false;const saved=window.ReadingProgress.get(name);const index=saved?chapters.findIndex(x=>x.n===saved.chapter):-1;if(index>=0 && name!=='Bahasa Melayu'){current=index;page=saved.page;tab='book';revealResumedReader=true;}}const c=chapters[current];$('#chapter-count').textContent=chapters.length?chapters.length+' bab':'';$('#chapters').innerHTML=chapters.length?chapters.map((x,i)=>`<button type="button" data-chapter="${i}" ${i===current?'aria-current="page"':''} class="${i===current?'active':''}"><span>${String(x.n).padStart(2,'0')}</span>${esc(x.short||x.name)}</button>`).join(''):'<p>Bab belum ditambah</p>';$('#chapter-label').textContent=c?'Bab '+c.n:'Bahan belum ditambah';$('#chapter-title').textContent=c?c.name:name;$('#chapter-description').textContent=c?(c.desc||''):'Pilih alat belajar untuk melihat ruang yang disediakan.';$('#tools').querySelectorAll('[data-tab]').forEach(b=>{const active=b.dataset.tab===tab || (b.dataset.tab==='practice' && extraTabs.some(([key])=>key===tab));b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});const isExtra=extraTabs.some(([key])=>key===tab);const content=$('#content');if(isExtra){content.innerHTML=`<h3>Latihan tambahan</h3><div class="practice-modes" aria-label="Jenis latihan">${extraTabs.map(([key,label])=>`<button type="button" data-extra="${key}" aria-pressed="${key===tab}">${label}</button>`).join('')}</div><div id="practice-content"></div>`;content.querySelectorAll('[data-extra]').forEach(button=>button.onclick=()=>{tab=button.dataset.extra;question=0;render();$('#content [data-extra="'+tab+'"]').focus({preventScroll:true})})}draw();renderBookStudy();updateToolArrows();if(revealResumedReader){revealResumedReader=false;requestAnimationFrame(()=>$('#content').scrollIntoView({block:'start',behavior:'instant'}))}}
  const empty = message => `<div class="empty"><h3>Belum tersedia</h3><p>${esc(message)}</p></div>`;
  function draw(){let c=chapters[current],host=$('#practice-content') || $('#content');if(!c){host.innerHTML=empty('Bahan bab untuk subjek ini belum ditambah.');return}let cards=c.cards||[],qs=c.quiz||[];
    if(tab==='summary'){host.innerHTML=`<h3>Ringkasan bab</h3><div class="note summary-card"><h4>Idea utama</h4><p>${esc(c.summary||c.desc)}</p>${c.tip?`<div class="summary-tip"><strong>Petua belajar</strong><p>${esc(c.tip)}</p></div>`:''}<div class="summary-actions"><button type="button" data-open-tab="cards">Kad imbas →</button><button type="button" data-open-tab="quiz">Kuiz →</button><button type="button" data-open-tab="book">Buku teks →</button></div></div>${c.topics?.length?`<div class="note topic-card"><h4>Topik dalam bab ini</h4><ul>${c.topics.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}`;host.querySelectorAll('[data-open-tab]').forEach(button=>button.onclick=()=>$('#tools [data-tab="'+button.dataset.openTab+'"]').click());return}
    if(tab==='notes'){let notes=c.notes||[];host.innerHTML=notes.length?`<h3>Nota mengikut topik</h3>${notes.map(n=>`<article class="note"><h4>${esc(n[0])}</h4><p>${esc(n[1])}</p></article>`).join('')}`:`<h3>Nota mengikut bab</h3><div class="note"><p>${esc(c.summary||c.desc)}</p>${c.topics?.length?`<ul>${c.topics.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}</div>`;if(c.bookStart)window.MathsReader.shortcuts(host,c,'notes');if(name==='Physics')window.PhysicsReader.shortcuts(host);if(name==='Sains Komputer')window.ComputerScienceReader.shortcuts(host);if(name==='Add Maths')window.AddMathsReader.shortcuts(host);if(name==='Pendidikan Islam')window.IslamReader.shortcuts(host);if(name==='Bahasa Melayu')host.insertAdjacentHTML('beforeend','<p><a class="study-link" href="../bahasa-melayu/panduan.html" target="_blank" rel="noopener noreferrer">Buka pusat sumber BM ↗</a></p>');return}
    if(tab==='cards'){if(!cards.length){host.innerHTML=empty('Kad imbas untuk bab ini belum ditambah.');return}const item=cards[card%cards.length];host.innerHTML=`<h3>Kad imbas</h3><p class="count">${card+1} / ${cards.length}</p><details class="note"><summary>${esc(item[0])}</summary><p>${esc(item[1])}</p></details><div class="controls"><button data-card="-1">Sebelum</button><button data-card="1">Seterusnya</button></div>`;host.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{card=(card+Number(b.dataset.card)+cards.length)%cards.length;draw()});return}
    if(tab==='book' && name==='Bahasa Melayu'){host.innerHTML=empty('Buku teks belum ditambah. Rujuk pusat sumber BM di bahagian Nota.');return}
    if(tab==='book' && name==='Pendidikan Islam'){window.IslamReader.reader(host,c);return}
    if(tab==='book' && name==='Add Maths'){window.AddMathsReader.reader(host,c);return}
    if(tab==='book' && name==='Sains Komputer'){window.ComputerScienceReader.reader(host,c);return}
    if(tab==='book' && name==='Physics'){window.PhysicsReader.reader(host,c);return}
    if(tab==='book' && c.bookStart){window.MathsReader.reader(host, c);return}
    if(tab==='book'){if(!c.print){host.innerHTML=empty('Halaman buku teks bagi bab ini belum tersedia.');return}page=Math.max(c.print[0],Math.min(c.print[1],page));window.ReadingProgress.save(name,c.n,page);const img=name==='Kimia'?`../kimia/pages/page-${String(page+9).padStart(3,'0')}.jpg`:name==='Science'?`../science/pages/bab-${String(c.n).padStart(2,'0')}/halaman-${String(page).padStart(3,'0')}.jpg`:`../sejarah/pages/page-${String(page).padStart(3,'0')}.jpg?v=sharp-20261224`;host.innerHTML=`<h3>Buku teks</h3><div class="controls"><button data-page="-1" ${page<=c.print[0]?'disabled':''}>← Sebelum</button><label>Halaman <input id="page" type="number" min="${c.print[0]}" max="${c.print[1]}" value="${page}"></label><span> / ${c.print[1]}</span><button data-page="1" ${page>=c.print[1]?'disabled':''}>Seterusnya →</button></div><div class="maths-paper"><img src="${img}" alt="Halaman ${page} buku teks ${esc(name)}"></div>`;host.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{page+=Number(b.dataset.page);draw()});host.querySelector('#page').onchange=e=>{page=Number(e.target.value)||c.print[0];draw()};window.ReaderModes.mount({host,paper:host.querySelector('.maths-paper'),subject:name,start:c.print[0],end:c.print[1],page,src:n=>name==='Kimia'?`../kimia/pages/page-${String(n+9).padStart(3,'0')}.jpg`:name==='Science'?`../science/pages/bab-${String(c.n).padStart(2,'0')}/halaman-${String(n).padStart(3,'0')}.jpg`:`../sejarah/pages/page-${String(n).padStart(3,'0')}.jpg?v=sharp-20261224`,onPage:n=>{page=n;window.ReadingProgress.save(name,c.n,page);host.querySelector('#page').value=page;host.querySelectorAll('[data-page]')[0].disabled=page<=c.print[0];host.querySelectorAll('[data-page]')[1].disabled=page>=c.print[1];const image=host.querySelector('.maths-paper img');image.src=name==='Kimia'?`../kimia/pages/page-${String(n+9).padStart(3,'0')}.jpg`:name==='Science'?`../science/pages/bab-${String(c.n).padStart(2,'0')}/halaman-${String(n).padStart(3,'0')}.jpg`:`../sejarah/pages/page-${String(n).padStart(3,'0')}.jpg?v=sharp-20261224`;image.alt='Halaman '+n+' buku teks '+name}});return}
    if(tab==='tips'){host.innerHTML=c.tip?`<h3>Petua belajar</h3><div class="note"><p>${esc(c.tip)}</p></div>`:empty('Petua untuk bab ini belum ditambah.');return}
    if(tab==='faq'){const entries=[...(c.faq||[]),...cards,...qs.map(q=>[q[0],q[1][q[2]]+(q[3]?' — '+q[3]:'')])];const unique=entries.filter((entry,index)=>entries.findIndex(other=>other[0]===entry[0])===index);host.innerHTML=unique.length?`<h3>Soalan untuk ulang kaji</h3><p>Gunakan soalan ini untuk menyemak perkara penting dalam bab.</p>${unique.map(x=>`<details><summary>${esc(x[0])}</summary><p>${esc(x[1])}</p></details>`).join('')}`:empty('Soalan untuk bab ini belum ditambah.');return}
    const authoredJudge = tab === 'practice' && [...(c.judge || []), ...qs.flatMap(q => q[1].map((option,index) => [q[0] + ' — Cadangan jawapan: ' + option, index === q[2], 'Jawapan contoh: ' + q[1][q[2]] + '. ' + (q[3] || '')]))];
    const authoredFill = tab === 'fill' && [...(c.fill || []), ...qs.map(q => [q[0], q[1][q[2]], q[3] || ''])];
    const bank = authoredJudge || authoredFill || qs;
    if (!bank.length) { host.innerHTML = empty('Soalan untuk bab ini belum ditambah.'); return; }
    const item = bank[question % bank.length];
    let expected = authoredJudge ? (item[1] ? 'Betul' : 'Salah') : authoredFill ? item[1] : item[1][item[2]];
    const explanation = authoredJudge || authoredFill ? item[2] : item[3];
    let body, correctJudgement;
    if (tab === 'quiz') {
      body = '<div class="choices">' + item[1].map((option, i) =>
        '<button aria-pressed="false" data-choice="' + i + '">' + esc(option) + '</button>').join('') + '</div>';
    } else if (tab === 'practice') {
      correctJudgement = authoredJudge ? item[1] : question % 2 === 0;
      const candidate = authoredJudge ? '' : '<p>Cadangan jawapan: <strong>' +
        esc(item[1][correctJudgement ? item[2] : (item[2] + 1) % item[1].length]) + '</strong></p><p>Adakah jawapan ini betul?</p>';
      body = candidate + '<div class="controls"><button aria-pressed="false" data-judge="true">Betul</button><button aria-pressed="false" data-judge="false">Salah</button></div>';
    } else {
      body = '<form><label>Jawapan <input id="answer" type="text" autocomplete="off"></label><div class="controls"><button id="check">Semak</button></div></form>';
    }
    host.innerHTML = '<h3>' + tabs.find(x=>x[0]===tab)[1] + '</h3><p class="count">Soalan ' + (question+1) + ' / ' + bank.length +
      '</p><h4>' + esc(item[0]) + '</h4>' + body + '<div id="feedback" role="status"></div><div class="controls"><button id="next">Soalan seterusnya</button></div>';
    const feedback = host.querySelector('#feedback');
    function checkAnswer(right) {
      feedback.innerHTML = '<div class="feedback"><strong>' + (right ? 'Betul' : 'Semak jawapan anda') +
        '</strong><p>Jawapan contoh: ' + esc(expected) + '. ' + esc(explanation || '') +
        (tab === 'fill' ? ' Bandingkan maksud jika jawapan anda berbeza.' : '') + '</p></div>';
    }
    const answers = host.querySelectorAll('[data-choice], [data-judge]');
    for (const button of answers) {
      button.onclick = () => {
        for (const option of answers) option.setAttribute('aria-pressed', String(option === button));
        checkAnswer(tab === 'quiz' ? Number(button.dataset.choice) === item[2] : (button.dataset.judge === 'true') === correctJudgement);
      };
    }
    if (tab === 'fill') {
      host.querySelector('form').onsubmit = e => {
        e.preventDefault();
        const value = host.querySelector('#answer').value.trim().toLowerCase();
        if (!value) { feedback.textContent = 'Tulis jawapan dahulu.'; return; }
        const normal = text => String(text).toLowerCase().replace(/[.!?]+$/, '');
        let right = normal(value) === normal(expected);
        if (authoredFill && !right && /^-?\d+(?:\.\d+)?$/.test(expected)) {
          const normalized = value.replace(',', '.');
          const match = /^(-?\d+(?:\.\d+)?)(?:\s*\/\s*(\d+(?:\.\d+)?))?$/.exec(normalized);
          if (match) right = Number(match[1]) / Number(match[2] || 1) === Number(expected);
        }
        checkAnswer(right);
      };
    }
    host.querySelector('#next').onclick = () => { question = (question + 1) % bank.length; draw(); };
    if (c.bookStart && tab === 'quiz') window.MathsReader.shortcuts(host,c,'quiz');
  }
  $('#chapters').onclick=e=>{let b=e.target.closest('[data-chapter]');if(!b)return;current=+b.dataset.chapter;card=question=bookCard=bookQuestion=0;bookChoice=null;page=chapters[current]?.print?.[0]||1;render();$('#chapters [aria-current]').focus({preventScroll:true})};$('#tools').onclick=e=>{const arrow=e.target.closest('[data-direction]');if(arrow){toolList.scrollBy({left:Number(arrow.dataset.direction)*Math.max(120,toolList.clientWidth*.75),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return}let b=e.target.closest('[data-tab]');if(!b)return;tab=b.dataset.tab;question=card=0;render()};load();
})();
