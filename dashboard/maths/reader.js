(() => {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = '../maths/reader.css';
  document.head.append(stylesheet);

  let chapterNumber, currentId = 'teks-bm', page = 1;
  const savedReading = window.ReadingProgress.get('Maths');
  let resumeReading = true;
  function startingPage(chapter, id) {
    if (id === 'teks-bm') return chapter.bookStart[0];
    if (id === 'teks-dlp') return chapter.bookStart[1];
    return 1;
  }
  function changeResource(chapter, id) {
    chapterNumber = chapter.n;
    currentId = id;
    page = startingPage(chapter, id);
  }
  function openResource(chapter, id) {
    changeResource(chapter, id);
    document.querySelector('[data-tab="book"]').click();
    document.querySelector('#maths-source').focus();
  }

  function reader(host, chapter) {
    if (chapterNumber !== chapter.n) {
      const savedId=resumeReading && savedReading?.chapter===chapter.n && window.MathsResources.some(r=>r.id===savedReading.resource) ? savedReading.resource : null;
      changeResource(chapter, savedId || (currentId === 'teks-dlp' ? currentId : 'teks-bm'));
      if(savedId)page=savedReading.page;
      resumeReading=false;
    }
    const resources = window.MathsResources;
    host.innerHTML = '<h3>Buku teks dan bahan</h3><label class="maths-source">Pilih bahan bacaan<select id="maths-source"></select></label><div class="maths-reading"></div>';
    const select = host.querySelector('select');
    const reading = host.querySelector('.maths-reading');
    function group(label, items) {
      if (!items.length) return;
      const optgroup = document.createElement('optgroup');
      optgroup.label = label;
      for (const item of items) optgroup.append(new Option(item.title, item.id));
      select.append(optgroup);
    }
    group('Buku teks dan jawapan', resources.filter(r => r.group === 'Buku teks dan jawapan'));
    group('Bahan Bab ' + chapter.n, resources.filter(r => r.chapter === chapter.n));
    for (const category of new Set(resources.map(r => r.group))) {
      if (category === 'Buku teks dan jawapan') continue;
      group(category, resources.filter(r => r.group === category && r.chapter !== chapter.n));
    }
    select.value = currentId;
    function show() {
      const item = resources.find(r => r.id === currentId);
      if (item.html) {
        window.ReadingProgress.save('Maths',chapter.n,1,currentId);
        reading.innerHTML = '<iframe class="maths-document" title="Nota Asas Nombor" src="../maths/asas-nombor.html"></iframe>';
        return;
      }
      reading.innerHTML = '<div class="controls maths-pager"><button type="button" data-prev aria-label="Halaman sebelumnya">← Sebelum</button><label>Halaman bahan <input type="number" min="1" step="1"></label><span class="total"></span><button type="button" data-next aria-label="Halaman seterusnya">Seterusnya →</button></div><button type="button" class="maths-zoom" aria-pressed="false">Besarkan halaman</button><div class="maths-paper" tabindex="0" role="region" aria-label="Pembaca halaman"><img alt=""></div><p class="maths-error" role="status" hidden>Halaman gagal dimuatkan. Cuba buka halaman ini semula.</p>';
      let view = null;
      const prev = reading.querySelector('[data-prev]');
      const next = reading.querySelector('[data-next]');
      const input = reading.querySelector('input');
      const paper = reading.querySelector('.maths-paper');
      const image = paper.querySelector('img');
      const zoom = reading.querySelector('.maths-zoom');
      const error = reading.querySelector('.maths-error');
      input.max = item.pages;
      reading.querySelector('.total').textContent = '/ ' + item.pages;
      image.onerror = () => { error.hidden = false; };
      image.onload = () => { error.hidden = true; };
      function go(number) {
        if (!Number.isFinite(number)) number = page;
        page = Math.max(1, Math.min(item.pages, Math.trunc(number)));
        window.ReadingProgress.save('Maths',chapter.n,page,currentId);
        input.value = page;
        prev.disabled = page === 1;
        next.disabled = page === item.pages;
        image.alt = item.title + ' · Halaman bahan ' + page;
        image.src = '../maths/pages/' + item.id + '/' + page + '.webp';
        if(view)view.sync(page);
        paper.scrollTo(0, 0);
        if (image.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          image.animate([{opacity: .78, transform: 'translateX(4px)'}, {opacity: 1, transform: 'none'}], {duration: 170});
        }
      }
      prev.onclick = () => go(page - 1);
      next.onclick = () => go(page + 1);
      input.onchange = () => go(input.valueAsNumber);
      paper.onkeydown = e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        go(page + (e.key === 'ArrowRight' ? 1 : -1));
      };
      zoom.onclick = () => {
        const enabled = paper.classList.toggle('enlarged');
        zoom.setAttribute('aria-pressed', String(enabled));
        zoom.textContent = enabled ? 'Papar halaman penuh' : 'Besarkan halaman';
      };
      go(page);
      view=window.ReaderModes.mount({host,paper,subject:'Maths',start:1,end:item.pages,page,src:n=>'../maths/pages/'+item.id+'/'+n+'.webp',onPage:go});
    }
    select.onchange = () => { changeResource(chapter, select.value); show(); };
    show();
  }

  function shortcuts(host, chapter, tab) {
    const materials = window.MathsResources.filter(item => item.chapter === chapter.n &&
      (tab === 'notes' ? item.group !== 'Latihan topikal dwibahasa' : item.group === 'Latihan topikal dwibahasa'));
    const section = document.createElement('section');
    section.className = 'maths-related';
    const title = document.createElement('h4');
    title.textContent = tab === 'notes' ? 'Baca bahan asal bab ini' : 'Lembaran latihan bab ini';
    section.append(title);
    for (const item of materials) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = item.title;
      button.onclick = () => openResource(chapter, item.id);
      section.append(button);
    }
    host.append(section);
  }
  window.MathsReader = {reader, shortcuts};
})();
