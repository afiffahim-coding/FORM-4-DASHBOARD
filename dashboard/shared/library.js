(() => {
  const subjects = [
    { name: 'Kimia', code: '⚗︎', navColor: '#ffab96', chapters: 8, color: '#193c58', ink: '#ffcfb0' },
    { name: 'Sejarah', code: '◷', navColor: '#f6c278', chapters: 10, color: '#653b47', ink: '#ffe2b5' },
    { name: 'Science', code: '✳', navColor: '#a9e889', chapters: 12, color: '#254b3e', ink: '#dfedb9' },
    { name: 'Bahasa Melayu', code: '✎', navColor: '#52e3d1', chapters: 5, color: '#075e65', ink: '#dcfff5' },
    { name: 'Physics', code: '∿', navColor: '#80d8fa', chapters: 6, color: '#1a3552', ink: '#b7e0fa' },
    { name: 'Maths', code: '∑', navColor: '#ffd173', chapters: 10, color: '#524037', ink: '#f6d5a2' },
    { name: 'Add Maths', code: '∫', navColor: '#d7a6ff', chapters: 10, color: '#48335a', ink: '#f3d7fc' },
    { name: 'Pendidikan Islam', code: '۞', navColor: '#86e0bf', chapters: 25, color: '#234239', ink: '#e5d2a4' },
    { name: 'Sains Komputer', code: '⌘', navColor: '#9bdffa', chapters: 3, color: '#173939', ink: '#d5efae' }
  ];
  const nav = document.querySelector('#nav');
  const shelf = document.querySelector('#books');
  const directory = document.querySelector('#directory');
  const frame = document.querySelector('#subjectFrame');
  const home = document.querySelector('#home');
  const study = document.querySelector('#study');
  const crumb = document.querySelector('#crumb');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function linkFor(subject, kind) {
    const link = document.createElement('a');
    link.className = kind;
    link.href = '#' + encodeURIComponent(subject.name);
    link.dataset.subject = subject.name;
    link.style.setProperty('--swatch', subject.navColor);
    return link;
  }

  subjects.forEach((subject, index) => {
    const navLink = linkFor(subject, 'nav-link');
    navLink.innerHTML = `<span class="index-mark" aria-hidden="true">${subject.code}</span><span>${subject.name}</span>`;
    nav.append(navLink);

    if (!subject.chapters) {
      const link = linkFor(subject, 'directory-link');
      link.innerHTML = `<span class="index-mark" aria-hidden="true">${subject.code}</span>${subject.name}<span class="arrow" aria-hidden="true">›</span>`;
      directory.append(link);
      return;
    }

    const book = linkFor(subject, 'book');
    book.style.setProperty('--cloth', subject.color);
    book.style.setProperty('--foil', subject.ink);
    book.setAttribute('aria-label', `Buka ${subject.name}, ${subject.chapters} bab`);
    book.innerHTML = `<div class="jacket">
      <div class="book-head"><span>Tingkatan 4</span><strong>${subject.name}</strong></div>
      <canvas width="560" height="312" aria-hidden="true"></canvas>
      <div class="book-foot"><span>${subject.chapters} bab</span><span class="book-arrow" aria-hidden="true">↗</span></div>
    </div>`;
    shelf.append(book);
    const canvas = book.querySelector('canvas');
    const context = canvas.getContext('2d');
    if (context && window.SubjectArt) {
      const [draw] = window.SubjectArt[subject.name.toLowerCase()];
      draw(context, [0.055, 0.10, 0.20][index] ?? 0.15);
    }
  });

  const gallery = window.createSubjectGallery(subjects);
  let listMode = false;

  function setView(list) {
    listMode = list;
    document.querySelector('#catalogue').hidden = !list;
    document.querySelector('#gallery-panel').hidden = list;
    document.querySelector('#show-gallery').setAttribute('aria-pressed', String(!list));
    document.querySelector('#show-list').setAttribute('aria-pressed', String(list));
    gallery.setVisible(!list && !home.hidden);
  }
  document.querySelector('#show-gallery').onclick = () => setView(false);
  document.querySelector('#show-list').onclick = () => setView(true);

  let current = null;
  const versions = document.querySelector('#workspace-switch');
  const originals = {Kimia: 'dashboard/kimia/index.html', Science: 'dashboard/science/index.html'};
  function showVersion(name, version) {
    const original = version === 'original' && originals[name];
    frame.src = original || 'dashboard/shared/workspace.html?subject=' + encodeURIComponent(name);
    versions.querySelectorAll('[data-version]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.version === (original ? 'original' : 'shared')));
    });
  }
  versions.addEventListener('click', event => {
    const button = event.target.closest('[data-version]');
    if (button && current && button.getAttribute('aria-pressed') !== 'true') showVersion(current, button.dataset.version);
  });
  function route() {
    let requested = '';
    try { requested = decodeURIComponent(location.hash.slice(1)); } catch { /* Open the shelf for an invalid fragment. */ }
    const subject = subjects.find(item => item.name === requested);
    const name = subject?.name || '';
    if (current === name) return;
    current = name;
    home.hidden = Boolean(subject);
    study.hidden = !subject;
    gallery.setVisible(!subject && !listMode);
    crumb.hidden = !subject;
    crumb.textContent = name;
    document.title = (name || 'Rak buku') + ' · Form Four';
    for (const link of nav.children) {
      if (link.dataset.subject === name) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    if (subject) {
      frame.title = name + ' · Ruang belajar';
      versions.hidden = !originals[name];
      showVersion(name, originals[name] ? 'original' : 'shared');
      if (matchMedia('(max-width: 760px)').matches) {
        nav.querySelector('[aria-current]')?.scrollIntoView({block:'nearest', inline:'nearest', behavior:reduced.matches?'instant':'smooth'});
      }
    } else {
      frame.removeAttribute('src');
    }
    window.scrollTo(0, 0);
    document.querySelector('#main').focus({preventScroll:true});
  }
  window.addEventListener('hashchange', route);
  route();
})();
