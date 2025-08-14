/* Minimal gallery JS */
(function(){
  const thumbs = Array.from(document.querySelectorAll('.thumb'));
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  let idx = -1;
  function openAt(i){ idx = (i+thumbs.length)%thumbs.length; lbImg.src = thumbs[idx].dataset.full; lb.classList.remove('hidden'); document.body.style.overflow='hidden'; }
  function closeLb(){ lb.classList.add('hidden'); lbImg.src=''; document.body.style.overflow=''; }
  function next(){ openAt(idx+1); }
  function prev(){ openAt(idx-1); }
  thumbs.forEach((t,i)=> t.addEventListener('click', e=>{ e.preventDefault(); openAt(i); }));
  document.getElementById('lb-bg').addEventListener('click', closeLb);
  nextBtn.addEventListener('click', e=>{ e.stopPropagation(); next(); });
  prevBtn.addEventListener('click', e=>{ e.stopPropagation(); prev(); });
  document.addEventListener('keydown', e=>{ if (lb.classList.contains('hidden')) return; if (e.key==='ArrowRight'||e.key===' ') next(); if (e.key==='ArrowLeft') prev(); if (e.key==='Escape') closeLb(); });
  // touch swipe
  let startX=0;
  lbImg.addEventListener('touchstart', e=>{ startX = e.touches[0].clientX; });
  lbImg.addEventListener('touchend', e=>{ let dx = (e.changedTouches[0].clientX - startX); if (dx>30) prev(); else if (dx<-30) next(); });
})();