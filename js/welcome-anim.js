(function(){
  try {
    const doc = document;
    const html = doc.documentElement;
    const prefersReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scroll progress bar
    const bar = doc.querySelector('.scroll-progress .bar');
    function updateProgress(){
      if(!bar) return;
      const h = html.scrollHeight - html.clientHeight;
      const p = h > 0 ? (html.scrollTop || doc.body.scrollTop) / h : 0;
      bar.style.width = (p * 100).toFixed(2) + '%';
    }
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    // Reveal on scroll using IO
    const revealEls = doc.querySelectorAll('.reveal-on-scroll');
    if(revealEls.length){
      if('IntersectionObserver' in window){
        const io = new IntersectionObserver((entries)=>{
          entries.forEach(en=>{
            if(en.isIntersecting){
              en.target.classList.add('is-visible');
              io.unobserve(en.target);
            }
          })
        }, { threshold: 0.2 });
        revealEls.forEach(el=>io.observe(el));
      } else {
        revealEls.forEach(el=>el.classList.add('is-visible'));
      }
    }

    if(prefersReduce) return; // Respect reduced motion

    // Parallax blobs on scroll
    const b1 = doc.querySelector('.blob.b1');
    const b2 = doc.querySelector('.blob.b2');
    const b3 = doc.querySelector('.blob.b3');
    let ticking = false;
    function parallax(){
      const y = (html.scrollTop || doc.body.scrollTop) || 0;
      if(b1) b1.style.transform = `translate3d(${-y*0.03}px, ${y*0.04}px, 0)`;
      if(b2) b2.style.transform = `translate3d(${y*0.02}px, ${-y*0.03}px, 0)`;
      if(b3) b3.style.transform = `translate3d(${y*0.04}px, ${y*0.015}px, 0)`;
      ticking = false;
    }
    function onScroll(){
      if(!ticking){
        window.requestAnimationFrame(parallax);
        ticking = true;
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    // Tilt effect for feature cards (lightweight)
    const cards = doc.querySelectorAll('.features-grid-adv .feature-card');
    cards.forEach(card=>{
      let enter = false;
      const strength = 10;
      function handleMove(e){
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width/2;
        const cy = rect.top + rect.height/2;
        const dx = (e.clientX - cx) / rect.width;
        const dy = (e.clientY - cy) / rect.height;
        const rx = (dy * -strength).toFixed(2);
        const ry = (dx * strength).toFixed(2);
        card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
      }
      function reset(){ card.style.transform = ''; }
      card.addEventListener('pointerenter', ()=>{ enter = true; card.setPointerCapture?.(event.pointerId); });
      card.addEventListener('pointermove', (e)=>{ if(enter) handleMove(e); });
      card.addEventListener('pointerleave', ()=>{ enter=false; reset(); });
    });

  } catch (e) { /* silent */ }
})();
