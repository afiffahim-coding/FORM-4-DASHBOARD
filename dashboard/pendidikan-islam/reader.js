(() => {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = '../maths/reader.css';
  document.head.append(stylesheet);

  let page = 11;
  let lastChapter = 0;
  const savedReading = window.ReadingProgress.get('Pendidikan Islam');
  let resumeReading = true;
  const count = 224;
  function reader(host, chapter) {
    if (lastChapter !== chapter.n) {
      page = resumeReading && savedReading?.chapter === chapter.n ? savedReading.page : chapter.print[0];
      lastChapter = chapter.n;
      resumeReading = false;
    }
    host.innerHTML = '<h3>Buku teks Pendidikan Islam Tingkatan 4</h3><div class="controls maths-pager"><button type="button" data-prev>← Sebelum</button><label>Halaman PDF <input type="number" min="1" max="224" step="1"></label><span>/ 224</span><button type="button" data-next>Seterusnya →</button></div><button type="button" class="maths-zoom" aria-pressed="false">Besarkan halaman</button><div class="maths-paper" role="region" aria-label="Pembaca buku teks" tabindex="0"><img alt=""></div><p class="maths-error" role="status" hidden>Halaman gagal dimuatkan.</p>';
    let view = null;
    const input = host.querySelector('input');
    const paper = host.querySelector('.maths-paper');
    const img = paper.querySelector('img');
    const error = host.querySelector('.maths-error');
    img.onload = () => { error.hidden = true; };
    img.onerror = () => { error.hidden = false; };
    function go(value) {
      page = Math.max(1, Math.min(count, Math.trunc(value) || page));
      window.ReadingProgress.save('Pendidikan Islam',chapter.n,page);
      input.value = page;
      host.querySelector('[data-prev]').disabled = page === 1;
      host.querySelector('[data-next]').disabled = page === count;
      img.alt = 'Buku teks Pendidikan Islam Tingkatan 4, halaman PDF ' + page;
      img.src = '../pendidikan-islam/pages/' + page + '.webp';
      if(view)view.sync(page);
      paper.scrollTo(0, 0);
      if (img.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        img.animate([{opacity: .75, transform: 'translateX(4px)'}, {opacity: 1, transform: 'none'}], {duration: 170});
      }
    }
    host.querySelector('[data-prev]').onclick = () => go(page - 1);
    host.querySelector('[data-next]').onclick = () => go(page + 1);
    input.onchange = () => go(input.valueAsNumber);
    paper.onkeydown = event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      go(page + (event.key === 'ArrowRight' ? 1 : -1));
    };
    host.querySelector('.maths-zoom').onclick = event => {
      const enlarged = paper.classList.toggle('enlarged');
      event.currentTarget.setAttribute('aria-pressed', String(enlarged));
      event.currentTarget.textContent = enlarged ? 'Papar halaman penuh' : 'Besarkan halaman';
    };
    go(page);
    view=window.ReaderModes.mount({host,paper,subject:'Pendidikan Islam',start:1,end:count,page,src:n=>'../pendidikan-islam/pages/'+n+'.webp',onPage:go});
  }
  function shortcuts(host) {
    const section = document.createElement('details');
    section.className = 'maths-related';
    const summary = document.createElement('summary');
    summary.textContent = 'Sumber tambahan';
    section.append(summary);
    for (const resource of window.IslamResources || []) {
      const link = document.createElement('a');
      link.href = resource.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = resource.title + ' ↗';
      link.style.cssText = 'display:block;padding:9px 2px;color:var(--accent);text-decoration:underline';
      section.append(link);
    }
    host.append(section);
  }
  window.IslamReader = {reader, shortcuts};
})();
