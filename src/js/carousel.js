/* ==========================================================
   写真のカルーセル
   - 指で横にスワイプして見る（scroll-snap）。自動では進まない
   - 下の点を押すと、その写真へ移動
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const { $, esc } = AYU.util;
  const track = $('#galleryTrack');
  const dots = $('#galleryDots');
  const photos = AYU.PHOTOS;

  track.innerHTML = photos.map((p, i) =>
    `<figure class="slide"><img src="${esc(p.src)}" alt="${esc(p.alt)}" ${i > 1 ? 'loading="lazy"' : ''}></figure>`).join('');
  dots.innerHTML = photos.map((_, i) => `<button type="button" aria-label="${i + 1}枚目の写真"></button>`).join('');

  const slides = [...track.children];
  const btns = [...dots.children];

  btns.forEach((b, i) => b.addEventListener('click', () => {
    const s = slides[i];
    track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.clientWidth) / 2, behavior: 'smooth' });
  }));

  // 画面の真ん中にある写真を「今の写真」として点に反映
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      const cur = slides.indexOf(e.target);
      btns.forEach((b, i) => b.setAttribute('aria-current', String(i === cur)));
    }
  }), { root: track, threshold: .6 });
  slides.forEach(s => io.observe(s));
});
