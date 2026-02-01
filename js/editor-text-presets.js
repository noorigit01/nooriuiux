(function(){
  if(window.__editorTextPresetsInit) return; window.__editorTextPresetsInit=true;
  // سبک ها (بدون متن) -> هر آیتم فقط یک مجموعه Style می‌دهد و متن کاربر حفظ می‌شود
  const CATEGORIES=[
    { id:'hero', title:'Hero', items:[
      {label:'Hero Ultra Bold', style:{fontSize:'clamp(2.4rem,6vw,3.6rem)',fontWeight:'800',lineHeight:'1.1',letterSpacing:'-.04em'}},
      {label:'Hero Gradient Accent', style:{fontSize:'clamp(2.2rem,5.5vw,3.2rem)',fontWeight:'750',lineHeight:'1.13',background:'linear-gradient(120deg,var(--accent,#0b5ed7),#7928ca)',WebkitBackgroundClip:'text',color:'transparent'}},
      {label:'Hero Soft Large', style:{fontSize:'clamp(2rem,5vw,3rem)',fontWeight:'600',lineHeight:'1.2',letterSpacing:'-.5px'}},
      {label:'Hero Light Wide', style:{fontSize:'clamp(2rem,5.2vw,3rem)',fontWeight:'300',lineHeight:'1.18',letterSpacing:'.02em'}},
      {label:'Hero Serif Style', style:{fontSize:'clamp(2.1rem,5.4vw,3.2rem)',fontWeight:'700',fontFamily:'"Times New Roman",serif',lineHeight:'1.18'}}
    ]},
    { id:'display', title:'Display', items:[
      {label:'Display Tight', style:{fontSize:'clamp(1.9rem,4.6vw,2.8rem)',fontWeight:'700',lineHeight:'1.15',letterSpacing:'-.03em'}},
      {label:'Display Ghost', style:{fontSize:'clamp(1.9rem,4.8vw,2.9rem)',fontWeight:'600',lineHeight:'1.2',color:'rgba(0,0,0,.5)',backdropFilter:'blur(2px)'}},
      {label:'Display Accent Underline', style:{fontSize:'clamp(1.8rem,4.4vw,2.7rem)',fontWeight:'650',lineHeight:'1.18',position:'relative',paddingBottom:'.15em',borderBottom:'4px solid var(--accent,#0b5ed7)'}},
      {label:'Display Outline', style:{fontSize:'clamp(1.9rem,4.5vw,2.75rem)',fontWeight:'800',lineHeight:'1.12',color:'transparent',WebkitTextStroke:'2px var(--accent,#0b5ed7)'}},
      {label:'Display Neon', style:{fontSize:'clamp(1.9rem,4.7vw,2.85rem)',fontWeight:'700',lineHeight:'1.14',color:'#fff',textShadow:'0 0 4px var(--accent,#0b5ed7),0 0 18px var(--accent,#0b5ed7)'}}
    ]},
    { id:'heading', title:'Heading', items:[
      {label:'Heading Bold', style:{fontSize:'clamp(1.4rem,3vw,2rem)',fontWeight:'700',lineHeight:'1.25'}},
      {label:'Heading SemiBold', style:{fontSize:'clamp(1.35rem,2.8vw,1.9rem)',fontWeight:'600',lineHeight:'1.28'}},
      {label:'Heading Medium', style:{fontSize:'clamp(1.3rem,2.6vw,1.8rem)',fontWeight:'500',lineHeight:'1.3'}},
      {label:'Heading Upper Spaced', style:{fontSize:'clamp(1.25rem,2.5vw,1.75rem)',fontWeight:'650',lineHeight:'1.28',letterSpacing:'.12em',textTransform:'uppercase'}},
      {label:'Heading Accent Color', style:{fontSize:'clamp(1.35rem,2.7vw,1.85rem)',fontWeight:'700',lineHeight:'1.26',color:'var(--accent,#0b5ed7)'}}
    ]},
    { id:'paragraph', title:'Paragraph', items:[
      {label:'Paragraph Comfortable', style:{fontSize:'1.05rem',lineHeight:'1.95',fontWeight:'400'}},
      {label:'Paragraph Compact', style:{fontSize:'.95rem',lineHeight:'1.55',fontWeight:'400'}},
      {label:'Paragraph Reading', style:{fontSize:'1rem',lineHeight:'1.85',maxWidth:'72ch'}},
      {label:'Paragraph Subtle', style:{fontSize:'.95rem',lineHeight:'1.8',opacity:'.82'}},
      {label:'Paragraph Emphasis', style:{fontSize:'1.02rem',lineHeight:'1.9',fontWeight:'500'}}
    ]},
    { id:'callout', title:'Callout', items:[
      {label:'Callout Accent Box', style:{fontSize:'1.05rem',lineHeight:'1.55',fontWeight:'600',background:'linear-gradient(135deg,var(--accent,#0b5ed7),#2563eb)',color:'#fff',padding:'.65rem .9rem',borderRadius:'12px'}},
      {label:'Callout Border', style:{fontSize:'1.05rem',lineHeight:'1.6',fontWeight:'600',border:'2px dashed var(--accent,#0b5ed7)',padding:'.55rem .75rem',borderRadius:'10px'}},
      {label:'Callout Soft Accent', style:{fontSize:'1.05rem',lineHeight:'1.6',fontWeight:'600',background:'rgba(11,94,215,.08)',color:'var(--accent,#0b5ed7)',padding:'.6rem .8rem',borderRadius:'10px'}},
      {label:'Callout Tag', style:{fontSize:'.78rem',fontWeight:'700',letterSpacing:'.08em',textTransform:'uppercase',background:'var(--accent,#0b5ed7)',color:'#fff',padding:'.4rem .7rem',borderRadius:'100px'}},
      {label:'Callout Gradient Text', style:{fontSize:'1.1rem',fontWeight:'700',lineHeight:'1.55',background:'linear-gradient(110deg,#6366f1,#0ea5e9,#14b8a6)',WebkitBackgroundClip:'text',color:'transparent'}}
    ]},
    { id:'label', title:'Label / Meta', items:[
      {label:'Meta Upper', style:{fontSize:'.7rem',letterSpacing:'.18em',fontWeight:'700',textTransform:'uppercase',opacity:'.85'}},
      {label:'Meta Quiet', style:{fontSize:'.72rem',letterSpacing:'.05em',fontWeight:'500',opacity:'.55'}},
      {label:'Meta Bold', style:{fontSize:'.72rem',letterSpacing:'.09em',fontWeight:'700',opacity:'.75'}},
      {label:'Meta Accent', style:{fontSize:'.72rem',letterSpacing:'.12em',fontWeight:'700',color:'var(--accent,#0b5ed7)'}},
      {label:'Meta Outline', style:{fontSize:'.7rem',letterSpacing:'.15em',fontWeight:'800',color:'transparent',WebkitTextStroke:'1px var(--accent,#0b5ed7)'}}
    ]},
    { id:'badge', title:'Badge', items:[
      {label:'Badge Pill Accent', style:{fontSize:'.65rem',fontWeight:'700',letterSpacing:'.06em',textTransform:'uppercase',background:'var(--accent,#0b5ed7)',color:'#fff',padding:'.4rem .75rem',borderRadius:'999px'}},
      {label:'Badge Soft', style:{fontSize:'.65rem',fontWeight:'600',letterSpacing:'.05em',textTransform:'uppercase',background:'rgba(11,94,215,.12)',color:'var(--accent,#0b5ed7)',padding:'.4rem .7rem',borderRadius:'8px'}},
      {label:'Badge Gradient', style:{fontSize:'.65rem',fontWeight:'700',letterSpacing:'.05em',textTransform:'uppercase',background:'linear-gradient(135deg,#6366f1,#0ea5e9)',color:'#fff',padding:'.4rem .7rem',borderRadius:'10px',boxShadow:'0 4px 14px -4px rgba(0,0,0,.25)'}},
      {label:'Badge Outline', style:{fontSize:'.65rem',fontWeight:'700',letterSpacing:'.05em',textTransform:'uppercase',border:'1.5px solid var(--accent,#0b5ed7)',color:'var(--accent,#0b5ed7)',padding:'.38rem .7rem',borderRadius:'9px'}},
      {label:'Badge Glow', style:{fontSize:'.65rem',fontWeight:'700',letterSpacing:'.05em',textTransform:'uppercase',background:'var(--accent,#0b5ed7)',color:'#fff',padding:'.4rem .7rem',borderRadius:'9px',boxShadow:'0 0 0 4px rgba(11,94,215,.18)'}}
    ]},
    { id:'footer', title:'Footer / Small', items:[
      {label:'Foot Small', style:{fontSize:'.7rem',lineHeight:'1.6',opacity:'.75'}},
      {label:'Foot Mono', style:{fontSize:'.72rem',lineHeight:'1.55',fontFamily:'ui-monospace,monospace',opacity:'.8'}},
      {label:'Foot Upper', style:{fontSize:'.65rem',lineHeight:'1.55',letterSpacing:'.16em',textTransform:'uppercase',opacity:'.7'}},
      {label:'Foot Accent', style:{fontSize:'.7rem',lineHeight:'1.55',color:'var(--accent,#0b5ed7)',opacity:'.9'}},
      {label:'Foot Muted', style:{fontSize:'.68rem',lineHeight:'1.55',opacity:'.5'}}
    ]}
  ];

  function ensurePopup(){
    if(document.getElementById('textPresetsPopup')) return document.getElementById('textPresetsPopup');
    const wrap=document.createElement('div');
    wrap.id='textPresetsPopup';
    wrap.setAttribute('dir','rtl');
    wrap.style.cssText='position:fixed;inset:auto 0 0 auto;right:12px;bottom:12px;width:clamp(240px,38vw,420px);max-height:60vh;background:var(--panel,#fff);border:1px solid var(--border,rgba(15,23,32,.15));box-shadow:0 18px 48px -12px rgba(0,0,0,.25);border-radius:16px;z-index:6000;display:flex;flex-direction:column;font-size:.65rem;backdrop-filter:blur(10px);overflow:hidden;';
    wrap.innerHTML=`<div style="display:flex;align-items:center;justify-content:space-between;padding:.55rem .8rem;font-weight:700;color:var(--accent,#0b5ed7);background:linear-gradient(145deg,var(--bg-alt,#f6f9fc),var(--panel,#ffffff));border-bottom:1px solid var(--border,rgba(15,23,32,.12))">متن‌های آماده <button id="tp_close" style="background:transparent;border:none;color:inherit;font-size:.8rem;cursor:pointer">✕</button></div>
    <div style="padding:.45rem .65rem .55rem .65rem;display:flex;gap:.4rem;flex-wrap:wrap" id="tp_cats"></div>
    <div style="padding:0 .65rem .55rem .65rem"><input id="tp_search" type="text" placeholder="جستجو..." style="width:100%;font-size:.6rem;padding:.4rem .55rem;border:1px solid var(--border,rgba(15,23,32,.2));border-radius:8px;background:var(--bg-alt,#f1f5f9)"></div>
    <div id="tp_list" style="overflow:auto;flex:1;padding:.35rem .6rem .7rem .6rem;display:grid;gap:.4rem;grid-auto-rows:minmax(0,auto)"></div>`;
    document.body.appendChild(wrap);
    wrap.querySelector('#tp_close').addEventListener('click',()=>wrap.remove());
    return wrap;
  }

  function renderCats(active){
    const cats=document.getElementById('tp_cats'); if(!cats) return;
    cats.innerHTML='';
    CATEGORIES.forEach(c=>{
      const btn=document.createElement('button');
      btn.textContent=c.title;
      btn.style.cssText='border:1px solid var(--border,rgba(15,23,32,.18));background:'+(c.id===active?'var(--accent,#0b5ed7);color:#fff':'var(--bg-alt,#eef3f9);color:var(--text,#0f1720)')+';padding:.35rem .55rem;border-radius:9px;font-weight:600;cursor:pointer;font-size:.6rem;display:inline-flex;align-items:center;gap:.25rem;';
      btn.addEventListener('click',()=>{ renderCats(c.id); renderList(c.id, document.getElementById('tp_search').value.trim()); });
      cats.appendChild(btn);
    });
  }

  function renderList(cat, query){
    const list=document.getElementById('tp_list'); if(!list) return;
    const found=CATEGORIES.find(c=>c.id===cat)||CATEGORIES[0];
    const q=(query||'').toLowerCase();
    list.innerHTML='';
    found.items.filter(entry=>{
      const label=entry.label || 'Preset';
      return !q || label.toLowerCase().includes(q);
    }).forEach(entry=>{
      const label=entry.label||'Preset';
      const card=document.createElement('button');
      card.type='button';
      card.style.cssText='text-align:right;background:var(--bg-alt,#f6f9fc);border:1px solid var(--border,rgba(15,23,32,.15));padding:.55rem .6rem;border-radius:10px;cursor:pointer;font-size:.62rem;line-height:1.7;font-weight:500;direction:rtl;transition:.18s;'
        +'display:block;white-space:normal;text-wrap:balance;';
      card.textContent=label;
      card.addEventListener('click',()=>{
        const styleObj=entry.style||null;
        document.dispatchEvent(new CustomEvent('apply-text-preset',{detail:{ keepText:true, style:styleObj }}));
      });
      card.addEventListener('mouseenter',()=>{ card.style.background='var(--accent,#0b5ed7)'; card.style.color='#fff'; card.style.borderColor='var(--accent,#0b5ed7)'; });
      card.addEventListener('mouseleave',()=>{ card.style.background='var(--bg-alt,#f6f9fc)'; card.style.color='var(--text,#0f1720)'; card.style.borderColor='var(--border,rgba(15,23,32,.15))'; });
      list.appendChild(card);
    });
  }

  document.addEventListener('show-text-presets',()=>{
    const popup=ensurePopup();
    renderCats('hero');
    renderList('hero','');
    const search=popup.querySelector('#tp_search');
    search.oninput=()=>{ const activeCat=(popup.querySelector('#tp_cats button[style*="var(--accent"]')?.textContent)||'Hero'; const catObj=CATEGORIES.find(c=>c.title===activeCat)||CATEGORIES[0]; renderList(catObj.id, search.value.trim()); };
  });

  document.addEventListener('apply-text-preset', e=>{
    const styleObj=e.detail.style;
    if(!window.__lastSelectedNode){ if(window.showToast) window.showToast('ابتدا یک متن را انتخاب کن'); return; }
    const node=window.__lastSelectedNode;
    if(node.children && node.children.length>0){ if(window.showToast) window.showToast('این عنصر حاوی المان داخلی است'); return; }
    if(styleObj){ for(const k in styleObj){ try{ node.style[k]=styleObj[k]; }catch(_){} } }
    window.saveCurrentFrame && window.saveCurrentFrame();
  });
})();
