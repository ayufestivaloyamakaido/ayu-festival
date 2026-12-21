/* ==========================================================
   ファーストビュー：日時・場所のカードと、カウントダウン
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const { $, esc } = AYU.util;
  const E = AYU.EVENT;

  $('#when').innerHTML = `
    <span class="chip red free">入場${esc(E.entry)}</span>
    <div class="year">${E.year}年</div>
    <div class="date">${E.dateShort.month}月${E.dateShort.day}日<small>（${esc(E.dateShort.week)}）</small></div>
    <div class="time">${esc(E.time)}</div>
    <div class="place">${AYU.util.nb(E.place)}<small>${AYU.util.nb(E.station)}</small></div>
    <span class="rain">※${esc(E.rain)}</span>`;

  // 数字がくるくる増えて、今日の残り日数で止まる
  const days = AYU.util.daysLeft();
  const el = $('#days');
  let n = 0;
  const step = () => { n = Math.min(days, n + Math.ceil(days / 30)); el.textContent = n; if (n < days) requestAnimationFrame(step); };
  step();
});
