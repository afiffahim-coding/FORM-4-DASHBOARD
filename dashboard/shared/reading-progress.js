/* Reading position is local to this browser and device. */
window.ReadingProgress = {
  get(subject) { try { const p=JSON.parse(localStorage.getItem('form4-reading-v1:'+subject)||'null'); return p && Number.isInteger(p.chapter) && p.chapter>0 && Number.isInteger(p.page) && p.page>0 ? p : null; } catch(e) { return null; } },
  save(subject, chapter, page, resource) { if(!Number.isInteger(chapter)||chapter<1||!Number.isInteger(page)||page<1)return;try{localStorage.setItem('form4-reading-v1:'+subject,JSON.stringify({chapter,page,...(typeof resource==='string'?{resource}: {})}));}catch(e){} }
};
