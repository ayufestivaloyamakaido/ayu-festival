/* ==========================================================
   共通で使う小さな道具
   ========================================================== */
window.AYU = window.AYU || {};

AYU.util = {
  $: (sel, root = document) => root.querySelector(sel),
  $$: (sel, root = document) => [...root.querySelectorAll(sel)],

  // 日本時間の「今日」から開催日までの日数
  daysLeft() {
    const target = new Date(AYU.EVENT.startISO);
    const jstToday = new Date(new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10) + 'T00:00:00+09:00');
    return Math.max(0, Math.round((target - jstToday) / 86400e3));
  },

  // 画面下に出る小さな通知
  toast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove('show'), 2000);
  },

  async copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
  },

  // スペースの位置でだけ改行させる（例：「多摩川河川敷 / 瀬田ピクニック広場」）
  nb: s => String(s).split(' ').map(w => `<span class="nb">${AYU.util.esc(w)}</span>`).join(' '),

  esc: s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
};

// data-ev="キー" の要素に、const/event.js の値を流し込む（例：主催者名）
document.addEventListener('DOMContentLoaded', () => {
  AYU.util.$$('[data-ev]').forEach(el => {
    const v = AYU.EVENT[el.dataset.ev];
    el.textContent = Array.isArray(v) ? v.join('、') : v;
  });
  AYU.util.$$('[data-link]').forEach(el => { el.href = AYU.LINKS[el.dataset.link]; });
});
