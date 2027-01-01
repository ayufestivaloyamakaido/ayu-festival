/* ==========================================================
   「お知らせ」を const/news.js から組み立てる
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const { $, esc } = AYU.util;
  const SHOW = 3; // そのまま見せる件数

  const item = n => {
    const pics = (n.images || []).map(p => `<img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy">`).join('');
    const icon = n.link && n.link.href === AYU.LINKS.instagram ? '<img src="images/icons/instagram.svg" alt="">' : '';
    return `<article class="notice">
      <div class="meta"><time datetime="${esc(n.date)}">${esc(n.date.replace(/-/g, '.'))}</time><span class="chip red">${esc(n.tag)}</span></div>
      <h3>${esc(n.title)}</h3>
      <p>${esc(n.text)}</p>
      ${pics ? `<div class="pics">${pics}</div>` : ''}
      ${n.link ? `<a class="btn red" href="${esc(n.link.href)}" target="_blank" rel="noopener">${icon}${esc(n.link.label)}<span class="arrow-out" aria-hidden="true"></span></a>` : ''}
    </article>`;
  };

  const older = AYU.NEWS.slice(SHOW);
  $('#noticeList').innerHTML = AYU.NEWS.slice(0, SHOW).map(item).join('')
    + (older.length ? `<details class="older"><summary class="btn white">以前のお知らせ（${older.length}件）</summary>${older.map(item).join('')}</details>` : '');
});
