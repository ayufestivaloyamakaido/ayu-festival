/* ==========================================================
   ヘッダー（スクロールで白くなる）と、メニューの開け閉め
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const { $, $$ } = AYU.util;
  const hd = $('#hd');
  const onScroll = () => hd.classList.toggle('scrolled', scrollY > innerHeight * .5);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const drawer = $('#drawer');
  const openBtn = $('#menuOpen');
  const setOpen = open => {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('lock', open);
    if (open) $('.close', drawer).focus();
  };
  openBtn.addEventListener('click', () => setOpen(true));
  $('.close', drawer).addEventListener('click', () => setOpen(false));
  $$('nav a', drawer).forEach(a => a.addEventListener('click', () => setOpen(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
});
