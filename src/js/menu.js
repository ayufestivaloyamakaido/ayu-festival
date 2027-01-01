/* ==========================================================
   「あゆ祭りで、できること」を const/menu.js から組み立てる
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const { $, esc } = AYU.util;
  const { categories, items } = AYU.MENU;

  const icon = name => name === 'ayu'
    ? '<img class="fish" src="images/icons/ayu.svg" alt="">'
    : `<img src="images/icons/${name}.svg" alt="">`;

  // 上の4つの括り
  $('#cats').innerHTML = categories.map(c => `
    <a class="tap" href="#cat-${c.id}">
      <span class="ic">${icon(c.icon)}</span>
      <b>${esc(c.name)}</b>
      <span class="go">見る</span>
    </a>`).join('');

  // カード1枚
  const card = it => {
    const tag = it.link ? 'a' : 'article';
    const attr = it.link ? ` class="card tap" href="${esc(it.link)}" target="_blank" rel="noopener"` : ' class="card"';
    const pic = it.image
      ? `<img src="${esc(it.image)}" alt="${esc(it.title)}のイメージ" loading="lazy"${it.position ? ` style="object-position:${esc(it.position)}"` : ''}>`
      : '';
    const mask = it.soon ? '<div class="soon-mask"><b>Coming Soon</b><small>近日発表</small></div>' : '';
    const foot = it.link
      ? '<span class="more ext">くわしく見る<span class="arrow-out" aria-hidden="true"></span></span>'
      : '<span class="later">くわしい内容は、決まりしだいお知らせします</span>';
    return `<${tag}${attr}>
      <div class="pic">${pic}${mask}</div>
      <div class="body">
        <span class="sub">${esc(it.sub)}</span>
        <h4>${esc(it.title)}</h4>
        <p>${esc(it.text)}</p>
        ${foot}
      </div>
    </${tag}>`;
  };

  // カテゴリごとのまとまり
  $('#catBlocks').innerHTML = categories.map(c => {
    const list = items[c.id] || [];
    const many = list.length > 1;
    return `<div class="cat reveal" id="cat-${c.id}">
      <div class="cat-head"><span class="ic">${icon(c.icon)}</span><h3>${esc(c.name).replace('\n', '<br>')}</h3></div>
      <p class="cat-lead">${esc(c.lead)}</p>
      ${many ? '<p class="swipe-hint">横にスワイプして見る</p>' : ''}
      <div class="rail${many ? '' : ' single'}">${list.map(card).join('')}</div>
    </div>`;
  }).join('');
});
