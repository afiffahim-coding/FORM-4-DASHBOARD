(() => {
  const subject = new URLSearchParams(location.search).get('subject');
  const data = {
    'Sejarah': ['ARKIB SEJARAH','Jejak masa silam, satu kisah pada satu masa.', '<path d="M10 29h44M14 29V13l18-9 18 9v16M19 28V15h5v13m6 0V15h5v13m6 0V15h5v13M9 34h46"/>'],
    'Bahasa Melayu': ['PENTAS BAHASA','Setiap perkataan membuka dunia baharu.', '<path d="M7 11c10-5 18-3 25 2v32c-7-5-15-7-25-2zm50 0c-10-5-18-3-25 2v32c7-5 15-7 25-2zM13 19c5-1 9 0 13 2m-13 5c5-1 9 0 13 2m12-7c4-2 8-3 13-2m-13 9c4-2 8-3 13-2"/>'],
    'Physics': ['PHYSICS LAB / 04','Explore the forces that shape our universe.', '<circle cx="32" cy="25" r="5"/><ellipse cx="32" cy="25" rx="25" ry="10"/><ellipse cx="32" cy="25" rx="25" ry="10" transform="rotate(60 32 25)"/><ellipse cx="32" cy="25" rx="25" ry="10" transform="rotate(120 32 25)"/>'],
    'Maths': ['MATHS PLAYGROUND','Cari corak. Cuba idea. Jadikan nombor hidup.', '<path d="M10 39 29 7l20 32zm5-8h27M44 11h14m-7-7v14M7 45h49"/><circle cx="29" cy="7" r="2"/>'],
    'Add Maths': ['THE FUNCTION LAB','Bina idea daripada fungsi, graf dan perubahan.', '<path d="M9 42h48M14 46V6M17 38c7-1 9-24 16-24s8 24 15 24c3 0 5-3 8-7"/><circle cx="33" cy="14" r="3"/>'],
    'Pendidikan Islam': ['TAMAN ILMU','Ilmu yang dipelajari, nilai yang diamalkan.', '<path d="M10 44h44V20L32 4 10 20zM21 44V29c0-14 22-14 22 0v15M8 44h48M32 8v8m-4-4h8"/>'],
    'Sains Komputer': ['SYSTEM / SAINS KOMPUTER','Bina logik. Tulis arahan. Cipta kemungkinan.', '<rect x="6" y="7" width="52" height="37" rx="3"/><path d="m14 17 6 5-6 5m11 1h10M23 50h18m-9-6v6"/>']
  };
  const item=data[subject]; if (!item) { document.querySelector('.preview-brand').hidden = true; document.querySelector('.preview-intro').hidden = true; return; }
  document.body.dataset.design = subject;
  document.querySelector('.preview-brand-label').textContent=item[0];
  document.querySelector('.preview-intro').textContent=item[1];
  document.querySelector('.preview-symbol').innerHTML='<svg viewBox="0 0 64 55" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+item[2]+'</svg>';
})();
