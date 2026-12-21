/* ==========================================================
   「あゆ祭りについて」の開催情報と、「アクセス」の地図
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const { $, esc } = AYU.util;
  const E = AYU.EVENT;
  const L = AYU.LINKS;

  $('#infoList').innerHTML = `
    <dt>日時</dt><dd>${esc(E.dateLabel)}<small>${esc(E.time)}</small></dd>
    <dt>会場</dt><dd>${AYU.util.nb(E.place)}<small>${AYU.util.nb(E.station)}</small></dd>
    <dt>入場</dt><dd>${esc(E.entry)}</dd>
    <dt>雨天時</dt><dd>${esc(E.rain)}</dd>
    <hr>
    <dt>主催</dt><dd>${esc(E.host)}</dd>
    <dt>後援</dt><dd>${E.support.map(esc).join('<br>')}</dd>`;

  $('#accessList').innerHTML = `
    <dt>会場</dt><dd>${AYU.util.nb(E.place)}<small>${esc(E.address)}</small></dd>
    <dt>最寄り駅</dt><dd>${esc(E.stationShort)}<small>東急田園都市線</small></dd>`;

  // 地図：表示は埋め込み、押すと Google マップ（アプリが入っていればアプリ）で開く
  const q = encodeURIComponent(L.mapQuery);
  const center = L.mapCenter ? `${L.mapCenter.lat},${L.mapCenter.lng}` : q;
  $('#mapFrame').src = `https://www.google.com/maps?q=${center}&z=16&hl=ja&output=embed`;
  $('#mapLink').href = `https://www.google.com/maps/search/?api=1&query=${L.mapCenter ? center : q}`;
});
