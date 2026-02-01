(function(){
  if(window.__editorPopupsInit) return; window.__editorPopupsInit=true;
  const POPUPS=[
    { id:'pluginPop', btn:'btnPlugins' }
  ];
  const GAP=6;
  function positionFixed(pop, btn){
    const r=btn.getBoundingClientRect();
    let top=r.bottom + GAP;
    let left=r.right - pop.offsetWidth;
    const vw=window.innerWidth, vh=window.innerHeight;
    if(left < 8) left=8;
    if(top + pop.offsetHeight > vh - 8) top = Math.max(8, r.top - pop.offsetHeight - GAP);
    if(left + pop.offsetWidth > vw - 8) left = vw - pop.offsetWidth - 8;
    pop.style.position='fixed';
    pop.style.top=top+'px';
    pop.style.left=left+'px';
    pop.style.right='auto';
    pop.style.maxHeight='min(60vh,420px)';
    pop.style.overflowY='auto';
  }
  function openPopup(pop, btn){
    // close others
    POPUPS.forEach(p=>{ const el=document.getElementById(p.id); if(el && el!==pop) el.classList.remove('show'); });
    // ensure in body
    if(pop.parentElement!==document.body){ document.body.appendChild(pop); }
    pop.classList.add('show');
    positionFixed(pop, btn);
    pop.setAttribute('data-open','1'); btn.setAttribute('data-open','1');
  }
  function closePopup(pop){ pop.classList.remove('show'); pop.removeAttribute('data-open'); }
  function togglePopup(pop, btn){ if(pop.classList.contains('show')){ closePopup(pop); } else { openPopup(pop, btn); } }
  function onGlobalClick(e){
    const t=e.target;
    if(POPUPS.some(p=> t.closest('#'+p.id) || t.closest('#'+p.btn))) return;
    POPUPS.forEach(p=>{ const el=document.getElementById(p.id); if(el) closePopup(el); });
  }
  function onKeyDown(e){ if(e.key==='Escape'){ POPUPS.forEach(p=>{ const el=document.getElementById(p.id); if(el) closePopup(el); }); } }
  function init(){
    POPUPS.forEach(cfg=>{
      const btn=document.getElementById(cfg.btn); const pop=document.getElementById(cfg.id);
      if(!btn || !pop) return;
      btn.addEventListener('click', ev=>{ ev.stopPropagation(); togglePopup(pop, btn); }, true);
      pop.addEventListener('click', ev=>ev.stopPropagation(), true);
      // Reposition on resize / scroll
      window.addEventListener('resize', ()=>{ if(pop.classList.contains('show')) positionFixed(pop, btn); });
      window.addEventListener('scroll', ()=>{ if(pop.classList.contains('show')) positionFixed(pop, btn); }, true);
    });
    document.addEventListener('click', onGlobalClick);
    document.addEventListener('keydown', onKeyDown);
  }
  document.addEventListener('DOMContentLoaded', ()=>setTimeout(init, 50));
})();
