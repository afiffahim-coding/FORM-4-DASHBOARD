(() => {
  const host = document.querySelector('#content');
  let zoom = 100;
  let bookActive = false;

  function enhance() {
    const active = document.querySelector('[data-tab="book"]')?.classList.contains('active');
    if (!active) {
      bookActive = false;
      zoom = 100;
      return;
    }
    bookActive = true;
    const image = host.querySelector('.maths-paper img') || host.querySelector(':scope > img');
    if (!image || image.closest('.reader-zoom-paper')) return;

    const oldButton = host.querySelector('.maths-zoom');
    if (oldButton) oldButton.remove();
    let paper = image.closest('.maths-paper');
    if (!paper) {
      paper = document.createElement('div');
      image.before(paper);
      paper.append(image);
    }
    paper.classList.add('reader-zoom-paper');
    paper.tabIndex = 0;
    paper.setAttribute('role', 'region');
    paper.setAttribute('aria-label', 'Halaman buku teks. Tatal untuk melihat bahagian yang dibesarkan.');

    const controls = document.createElement('div');
    controls.className = 'reader-zoom-controls';
    controls.innerHTML = '<button type="button" data-zoom="out" aria-label="Kecilkan halaman">−</button><output aria-live="polite"></output><button type="button" data-zoom="in" aria-label="Besarkan halaman">+</button><button type="button" data-zoom="reset">Muat halaman</button>';
    paper.before(controls);
    const output = controls.querySelector('output');
    const out = controls.querySelector('[data-zoom="out"]');
    const plus = controls.querySelector('[data-zoom="in"]');
    function setZoom(value) {
      zoom = Math.max(50, Math.min(300, value));
      paper.style.setProperty('--reader-width', zoom + '%');
      output.textContent = zoom + '%';
      out.disabled = zoom === 50;
      plus.disabled = zoom === 300;
    }
    controls.onclick = event => {
      const action = event.target.dataset.zoom;
      if (action === 'in') setZoom(zoom + 25);
      if (action === 'out') setZoom(zoom - 25);
      if (action === 'reset') setZoom(100);
    };
    image.onclick = () => setZoom(zoom + 25);
    setZoom(bookActive ? zoom : 100);
  }

  new MutationObserver(enhance).observe(host, { childList: true, subtree: true });
  enhance();
})();
