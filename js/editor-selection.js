(function(){
  // Allow re-init on each iframe load; guard only core wiring once.
  if(window.__editorSelectionCore) return; window.__editorSelectionCore=true;
  const POLL_IFRAME_INTERVAL=400;
  let editFrame=null, frameDoc=null;
  let currentEl=null; // element inside iframe
  let overlay=null, boxEl=null, handlesWrap=null, rotateBtn=null;
  let dragging=false, resizing=false, rotating=false;
  let dragStart={x:0,y:0,l:0,t:0};
  let resizeStart={x:0,y:0,w:0,h:0,l:0,t:0,dir:''};
  let rotateStart={x:0,y:0,cx:0,cy:0,angle:0};
  const MIN_SIZE=12;

  function log(){ /* console.debug('[Sel]',...arguments); */ }

  function waitForFrame(){
    editFrame=document.getElementById('editFrame');
    if(editFrame && editFrame.contentDocument){
      frameDoc=editFrame.contentDocument;
      setup();
    } else {
      setTimeout(waitForFrame, POLL_IFRAME_INTERVAL);
    }
  }

  function ensureStylesInIframe(){
    try{
      if(!frameDoc) return;
      // If external link already added, skip
      if(frameDoc.getElementById('__editorSelLink')) return;
      const link=frameDoc.createElement('link');
      link.rel='stylesheet';
      link.href='css/editor-transform.css';
      link.id='__editorSelLink';
      link.onerror=function(){
        // fallback inline minimal styles if loading fails
        if(frameDoc.getElementById('__editorSelFallback')) return;
        const st=frameDoc.createElement('style');
        st.id='__editorSelFallback';
        st.textContent='.es-box{position:absolute;box-sizing:border-box;border:2px solid #fff;outline:1px solid #0b5ed7;background:rgba(11,94,215,.08);border-radius:4px;pointer-events:none}'+
          '.es-h{position:absolute;width:9px;height:9px;background:#fff;border:1px solid #0b5ed7;border-radius:50%;pointer-events:auto}'+
          '.es-h[data-dir=n]{top:-6px;left:50%;transform:translate(-50%,-50%);cursor:n-resize}'+
          '.es-h[data-dir=s]{bottom:-6px;left:50%;transform:translate(-50%,50%);cursor:s-resize}'+
          '.es-h[data-dir=e]{right:-6px;top:50%;transform:translate(50%,-50%);cursor:e-resize}'+
          '.es-h[data-dir=w]{left:-6px;top:50%;transform:translate(-50%,-50%);cursor:w-resize}'+
          '.es-h[data-dir=ne]{top:-6px;right:-6px;cursor:ne-resize}'+
          '.es-h[data-dir=nw]{top:-6px;left:-6px;cursor:nw-resize}'+
          '.es-h[data-dir=se]{bottom:-6px;right:-6px;cursor:se-resize}'+
          '.es-h[data-dir=sw]{bottom:-6px;left:-6px;cursor:sw-resize}'+
          '.es-rotate{position:absolute;top:-38px;left:50%;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:50%;background:#0b5ed7;border:2px solid #fff;color:#fff;font-size:11px;display:flex;align-items:center;justify-content:center;cursor:grab;pointer-events:auto}';
        frameDoc.head.appendChild(st);
      };
      frameDoc.head.appendChild(link);
    }catch(e){}
  }
  function createOverlay(){
    if(overlay) return;
    if(!frameDoc || !frameDoc.body){ return; }
    ensureStylesInIframe();
    overlay=frameDoc.createElement('div');
    overlay.className='editor-selection-overlay';
    boxEl=frameDoc.createElement('div'); boxEl.className='es-box';
    // Handles and rotate button removed for content-only editing
    overlay.appendChild(boxEl);
    frameDoc.body.appendChild(overlay);
  }

  function selectElement(el){
    if(!el || el===frameDoc.body){ clearSelection(); return; }
    currentEl=el; updateBox();
    try{ window.selectedNode=el; }catch(e){}
  }

  function clearSelection(){ currentEl=null; if(boxEl) boxEl.style.display='none'; }

  function getComputedTransformAngle(el){
    try{ const st=getComputedStyle(el); const tr=st.transform; if(tr && tr!=='none'){ const m=tr.match(/matrix\(([^)]+)\)/); if(m){ const vals=m[1].split(',').map(v=>parseFloat(v)); const a=vals[0], b=vals[1]; const angle=Math.round(Math.atan2(b,a)*180/Math.PI); return angle; } } }catch(e){} return 0; }

  function updateBox(){
    if(!currentEl){ clearSelection(); return; }
    createOverlay(); boxEl.style.display='block'; ensureStylesInIframe();
    const r=currentEl.getBoundingClientRect();
    const bodyRect=frameDoc.body.getBoundingClientRect();
    const scrollLeft=frameDoc.body.scrollLeft, scrollTop=frameDoc.body.scrollTop;
    const left=r.left-bodyRect.left+scrollLeft; const top=r.top-bodyRect.top+scrollTop;
    boxEl.style.left=left+'px'; boxEl.style.top=top+'px'; boxEl.style.width=r.width+'px'; boxEl.style.height=r.height+'px';
    const ang=getComputedTransformAngle(currentEl); boxEl.style.transform='rotate('+ang+'deg)';
  }

  function ensureAbsolutePosition(el){
    const cs=getComputedStyle(el); if(cs.position==='absolute' || cs.position==='fixed') return; // compute current position
    const r=el.getBoundingClientRect(); const bodyRect=frameDoc.body.getBoundingClientRect();
    const left=r.left-bodyRect.left+frameDoc.body.scrollLeft; const top=r.top-bodyRect.top+frameDoc.body.scrollTop;
    el.style.position='absolute'; el.style.left=left+'px'; el.style.top=top+'px';
  }

  function onMouseDown(e){
    if(!currentEl) return;
    const target=e.target;
    if(target.classList.contains('es-h')){ startResize(e, target.dataset.dir); return; }
    if(target===rotateBtn){ startRotate(e); return; }
    if(target===boxEl || target.parentElement===boxEl){ startDrag(e); }
  }

  function startDrag(e){ e.preventDefault(); dragging=true; ensureAbsolutePosition(currentEl); const r=currentEl.getBoundingClientRect(); const b=frameDoc.body.getBoundingClientRect(); dragStart={x:e.clientX,y:e.clientY,l:r.left-b.left+frameDoc.body.scrollLeft,t:r.top-b.top+frameDoc.body.scrollTop}; }
  function startResize(e,dir){ e.preventDefault(); resizing=true; ensureAbsolutePosition(currentEl); const r=currentEl.getBoundingClientRect(); const b=frameDoc.body.getBoundingClientRect(); resizeStart={x:e.clientX,y:e.clientY,w:r.width,h:r.height,l:r.left-b.left+frameDoc.body.scrollLeft,t:r.top-b.top+frameDoc.body.scrollTop,dir}; }
  function startRotate(e){ e.preventDefault(); rotating=true; const r=currentEl.getBoundingClientRect(); rotateStart.cx=r.left+r.width/2; rotateStart.cy=r.top+r.height/2; rotateStart.x=e.clientX; rotateStart.y=e.clientY; rotateStart.angle=getComputedTransformAngle(currentEl); }

  function onMouseMove(e){ if(!currentEl) return; if(dragging){ doDrag(e); } else if(resizing){ doResize(e); } else if(rotating){ doRotate(e); } }
  function onMouseUp(){ if(dragging||resizing||rotating){ dragging=resizing=rotating=false; try{ window.saveCurrentFrame && window.saveCurrentFrame(); }catch(e){} } }

  function doDrag(e){ const dx=e.clientX-dragStart.x; const dy=e.clientY-dragStart.y; currentEl.style.left=(dragStart.l+dx)+'px'; currentEl.style.top=(dragStart.t+dy)+'px'; updateBox(); }
  function doResize(e){ const dx=e.clientX-resizeStart.x; const dy=e.clientY-resizeStart.y; let {w,h,l,t,dir}=resizeStart; let nw=w, nh=h, nl=l, nt=t; if(dir.includes('e')) nw=Math.max(MIN_SIZE,w+dx); if(dir.includes('s')) nh=Math.max(MIN_SIZE,h+dy); if(dir.includes('w')){ nw=Math.max(MIN_SIZE,w-dx); nl=l+dx; } if(dir.includes('n')){ nh=Math.max(MIN_SIZE,h-dy); nt=t+dy; } currentEl.style.width=nw+'px'; currentEl.style.height=nh+'px'; currentEl.style.left=nl+'px'; currentEl.style.top=nt+'px'; updateBox(); }
  function doRotate(e){ const ang=Math.atan2(e.clientY-rotateStart.cy, e.clientX-rotateStart.cx)*180/Math.PI; const delta=ang-90; currentEl.style.transform='rotate('+delta+'deg)'; updateBox(); }

  const TOUCH_DOUBLE_DELAY=400;
  let lastTouchTime=0;
  let lastTouchTarget=null;

  function isMobileContext(){
    try{
      if(typeof window.shouldUseMobileEditor==='function') return window.shouldUseMobileEditor();
    }catch(_){ }
    try{
      if(document.body?.classList.contains('mobile-editor')) return true;
    }catch(_){ }
    const touchCap = ('ontouchstart' in window) || (navigator.maxTouchPoints||0)>1;
    const coarse = window.matchMedia ? window.matchMedia('(pointer:coarse)').matches : false;
    return touchCap || coarse || window.innerWidth<=980;
  }

  function handleTouchDoubleTap(e){
    if(!isMobileContext()) return;
    if(e.touches && e.touches.length>1){
      lastTouchTime=0; lastTouchTarget=null;
      return;
    }
    const target=e.target;
    const now=Date.now();
    if(lastTouchTarget===target && (now-lastTouchTime)<=TOUCH_DOUBLE_DELAY){
      e.preventDefault();
      const mockEvt={
        target,
        __handled:false,
        preventDefault(){},
        stopPropagation(){}
      };
      iframeClick(mockEvt);
      if(window.showMobileEditPanelNear){
        const chosen=window.selectedNode||target;
        window.showMobileEditPanelNear(chosen);
      }
      lastTouchTime=0; lastTouchTarget=null;
      return;
    }
    lastTouchTime=now;
    lastTouchTarget=target;
  }

  function attachListeners(){
    frameDoc.addEventListener('scroll', updateBox, {passive:true});
    // bubble phase to minimize interference
    frameDoc.addEventListener('click', iframeClick, false);
    // Double click for mobile edit
    frameDoc.addEventListener('dblclick', function(e){
      iframeClick(e);
      if(isMobileContext()){
        e.preventDefault();
        if(window.showMobileEditPanelNear){
          const target=window.selectedNode || e.target;
          window.showMobileEditPanelNear(target);
        }
      }
    });
    frameDoc.addEventListener('touchend', handleTouchDoubleTap, {passive:false});
    frameDoc.addEventListener('mousedown', onMouseDown);
    frameDoc.addEventListener('mousemove', onMouseMove);
    frameDoc.addEventListener('mouseup', onMouseUp);
    window.addEventListener('resize', updateBox);
  }

  function iframeClick(e){
    try{
      if(e.__handled) return;
      if(!frameDoc) return;
      const selectable='h1,h2,h3,h4,h5,h6,p,span,strong,b,em,small,label,a,img,i,button,li,figcaption,td,th';
      let target=e.target;
      if(!target) return;
      if(!(target.matches && target.matches(selectable))){
        target=target.closest(selectable);
      }
      if(!target){ if(e.target===frameDoc.body) clearSelection(); return; }
      e.__handled=true; e.preventDefault(); e.stopPropagation();
      selectElement(target);
      // باز کردن پنل ویرایش فقط یکبار بدون recursion
      try{
        let tag=target.tagName.toLowerCase(); let type='text'; if(tag==='img') type='img'; else if(tag==='a') type='a'; else if(tag==='i') type='i';
        window.showEditPanel && window.showEditPanel(type,target);
        if(isMobileContext() && window.showMobileEditPanelNear){
          window.showMobileEditPanelNear(target);
        }
      }catch(err2){}
    }catch(err){ log('click err',err); }
  }

  // Public API for other scripts
  window.__editorSelectElement=selectElement;

  function setup(){ if(!frameDoc) return; createOverlay(); attachListeners();
    if(window.selectedNode && window.selectedNode.isConnected){ selectElement(window.selectedNode); }
    if(!window.__editorSelectHelp){ window.__editorSelectHelp=true; console.info('%cانتخاب عنصر: Ctrl + Click داخل قاب','color:#0b5ed7;font-weight:bold'); }
  }

  // Hook into existing loadEditableFrame if defined later
  const prevLoad=window.loadEditableFrame; if(prevLoad){ window.loadEditableFrame=function(html,nohistory){ prevLoad.call(this,html,nohistory); setTimeout(()=>{ try{ editFrame=document.getElementById('editFrame'); frameDoc=editFrame.contentDocument; setup(); setTimeout(updateBox,120); }catch(e){} },900); }; }

  // If frame already exists or will load
  document.addEventListener('DOMContentLoaded', waitForFrame);
  window.addEventListener('load', waitForFrame);
  // also attach to iframe load directly (in case replaced)
  const obs=setInterval(()=>{
    const fr=document.getElementById('editFrame');
    if(fr && !fr.__selHooked){
      fr.__selHooked=true;
      fr.addEventListener('load',()=>{
        try{ editFrame=fr; frameDoc=fr.contentDocument; setup(); setTimeout(updateBox,120); }catch(e){}
      });
    }
  },500);
})();
