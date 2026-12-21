/* ==========================================================
   スクロールして見えたら、ふわっと出す
   （ほかの JS がカードを作ったあとに動かすため、最後に読み込む）
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const els = AYU.util.$$('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('on')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
  }), { threshold: .1 });
  els.forEach(el => io.observe(el));
});
