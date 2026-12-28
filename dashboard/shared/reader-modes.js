(() => {
 const instances=new WeakMap();
 function getPrefs(subject){try{const p=JSON.parse(localStorage.getItem('form4-reader-view:'+subject)||'{}');return {mode:p.mode==='scroll'?'scroll':'single',focus:p.focus===true}}catch(e){return {mode:'single',focus:false}}}
 function mount({host,paper,subject,start,end,page,src,onPage}){
  instances.get(host)?.dispose();
  const prefs=getPrefs(subject),bar=document.createElement('div'),viewport=document.createElement('div');let current=page,fromScroll=false,ignoreUntil=0,scheduled=0,timer=0;
  bar.className='reader-mode-bar';bar.setAttribute('role','group');bar.setAttribute('aria-label','Pilihan paparan buku teks');
  bar.innerHTML='<button type="button" data-reader-mode="single">Satu halaman</button><button type="button" data-reader-mode="scroll">Skrol</button><button type="button" data-reader-focus>Fokus baca</button>';
  viewport.className='reader-scroll-view';viewport.tabIndex=0;viewport.setAttribute('role','region');viewport.setAttribute('aria-label','Halaman buku teks; tatal untuk membaca');viewport.hidden=true;
  paper.before(bar);paper.after(viewport);
  function save(){try{localStorage.setItem('form4-reader-view:'+subject,JSON.stringify(prefs))}catch(e){}}
  function buttons(){bar.querySelectorAll('[data-reader-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.readerMode===prefs.mode)));const focus=bar.querySelector('[data-reader-focus]');focus.setAttribute('aria-pressed',String(prefs.focus));focus.textContent=prefs.focus?'Belajar sambil baca':'Fokus baca';document.body.classList.toggle('reader-focus',prefs.focus)}
  function build(){const fragment=document.createDocumentFragment();for(let n=start;n<=end;n++){const figure=document.createElement('figure');figure.dataset.readerPage=String(n);const shell=document.createElement('div');shell.className='reader-page-image';const image=new Image();image.loading=n===current?'eager':'lazy';image.decoding='async';image.alt='Halaman '+n;image.src=src(n);shell.append(image);const caption=document.createElement('figcaption');caption.textContent='Halaman '+n;figure.append(shell,caption);fragment.append(figure)}viewport.replaceChildren(fragment)}
  function locate(n){const target=viewport.querySelector('[data-reader-page="'+n+'"]');if(!target)return;ignoreUntil=performance.now()+700;viewport.scrollTop=target.offsetTop;}
  function sync(n){current=n;if(prefs.mode==='scroll'&&!fromScroll)locate(n)}
  function activate(){buttons();const scroll=prefs.mode==='scroll';paper.classList.toggle('reader-mode-hidden',scroll);viewport.hidden=!scroll;document.body.classList.toggle('reader-scroll-active',scroll);if(scroll){if(!viewport.children.length)build();requestAnimationFrame(()=>locate(current))}save()}
  function onScroll(){if(prefs.mode!=='scroll')return;const remaining=ignoreUntil-performance.now();if(remaining>0){clearTimeout(timer);timer=setTimeout(onScroll,remaining+20);return}if(scheduled)return;scheduled=requestAnimationFrame(()=>{scheduled=0;const edge=viewport.getBoundingClientRect().top+Math.min(viewport.clientHeight*.3,160);let candidate=null;for(const figure of viewport.children){const r=figure.getBoundingClientRect();if(r.bottom>edge){candidate=figure;break}}if(candidate){const n=Number(candidate.dataset.readerPage);if(n!==current){current=n;fromScroll=true;try{onPage(n)}finally{fromScroll=false}}}})}
  viewport.addEventListener('scroll',onScroll,{passive:true});bar.onclick=e=>{const mode=e.target.closest('[data-reader-mode]');if(mode){prefs.mode=mode.dataset.readerMode;activate();return}if(e.target.closest('[data-reader-focus]')){prefs.focus=!prefs.focus;buttons();save()}};
  const result={sync,dispose(){clearTimeout(timer);cancelAnimationFrame(scheduled);viewport.removeEventListener('scroll',onScroll);bar.remove();viewport.remove();paper.classList.remove('reader-mode-hidden')}};instances.set(host,result);activate();return result;
 }
 window.ReaderModes={mount};
})();
