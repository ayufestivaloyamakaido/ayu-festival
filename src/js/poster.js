/* ==========================================================
   「今日のカウントダウン」画像（9:16）を作って、シェア・保存する
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const { $, $$, toast, copy } = AYU.util;
  const E = AYU.EVENT;
  const RED = getComputedStyle(document.documentElement).getPropertyValue('--c-red').trim() || '#C9161E';
  const days = AYU.util.daysLeft();
  const cv = $('#cv'), c = cv.getContext('2d');
  const W = 1080, H = 1920;
  let posterBlob = null;

  const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

  function fish(x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.moveTo(4, 25); c.bezierCurveTo(20, 6, 62, 2, 92, 18); c.lineTo(116, 6); c.lineTo(108, 25); c.lineTo(116, 44); c.lineTo(92, 32); c.bezierCurveTo(62, 48, 20, 44, 4, 25); c.closePath();
    c.fillStyle = '#fff'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#111'; c.lineJoin = 'round'; c.stroke();
    c.beginPath(); c.arc(20, 22, 3.5, 0, 7); c.fillStyle = '#111'; c.fill();
    c.restore();
  }
  function pill(txt, cx, cy, w, h, bg, fg, size) {
    c.fillStyle = '#111'; c.beginPath(); c.roundRect(cx - w / 2 + 8, cy - h / 2 + 8, w, h, h / 2); c.fill();
    c.fillStyle = bg; c.strokeStyle = '#111'; c.lineWidth = 5; c.beginPath(); c.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); c.fill(); c.stroke();
    c.fillStyle = fg; c.font = `${size}px "Mochiy Pop One"`; c.fillText(txt, cx, cy + size * .36);
  }

  async function draw(withLogo) {
    // 使う文字を指定して読み込む（漢字のデータも確実に読み込むため）
    await Promise.all([
      ['100px "Mochiy Pop One"', 'あゆ祭り開催まであと日0123456789年月（）:〜入場無料#二子新地'],
      ['900 40px "Zen Maru Gothic"', E.place + E.stationShort + '江戸の河川敷を現代へ'],
    ].map(([f, t]) => document.fonts.load(f, t)));

    c.clearRect(0, 0, W, H);
    c.fillStyle = RED; c.fillRect(0, 0, W, H);
    c.textAlign = 'center';

    // ロゴ（ローカルで開いたときなど、書き出せない環境では文字で代用）
    const logo = withLogo ? await loadImg('images/logo/ayu_logo.png') : null;
    if (logo) { const lw = 760; c.drawImage(logo, (W - lw) / 2, 90, lw, lw * logo.height / logo.width); }
    else {
      c.fillStyle = '#fff'; c.font = '900 40px "Zen Maru Gothic"'; c.fillText('O Y A M A K A I D O', W / 2, 260);
      c.font = '190px "Mochiy Pop One"'; c.lineWidth = 22; c.strokeStyle = '#fff'; c.strokeText('あゆ祭り', W / 2, 480); c.fillStyle = '#111'; c.fillText('あゆ祭り', W / 2, 480);
      c.fillStyle = '#fff'; c.font = '900 42px "Zen Maru Gothic"'; c.fillText('江 戸 の 河 川 敷 を 現 代 へ', W / 2, 580);
    }

    fish(50, 845, 1.1); fish(870, 1330, .9);

    // カウント
    c.fillStyle = '#fff'; c.font = '60px "Mochiy Pop One"'; c.fillText('開催まで あと', W / 2, 900);
    c.font = '380px "Mochiy Pop One"';
    c.fillStyle = '#111'; c.fillText(days, W / 2 + 16, 1256);
    c.lineWidth = 14; c.strokeStyle = '#111'; c.strokeText(days, W / 2, 1240);
    c.fillStyle = '#fff'; c.fillText(days, W / 2, 1240);
    c.font = '96px "Mochiy Pop One"'; c.fillText('日', W / 2, 1370);

    // 日時
    pill(`${E.dateShort.month}月${E.dateShort.day}日（${E.dateShort.week}）${E.time}`, W / 2, 1490, 880, 110, '#fff', '#111', 54);

    // 下の白い波
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, 1620);
    for (let x = 0; x <= W; x += 10) c.lineTo(x, 1620 + Math.sin(x / 90) * 22);
    c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
    c.fillStyle = RED; c.font = '50px "Mochiy Pop One"'; c.fillText('入場無料  #あゆ祭り', W / 2, 1745);
    c.fillStyle = '#111'; c.font = '900 34px "Zen Maru Gothic"'; c.fillText(`${E.place}（${E.stationShort}）`, W / 2, 1825);
  }

  (async () => {
    await draw(true);
    try { cv.toDataURL(); } catch (e) { await draw(false); }
    cv.toBlob(b => posterBlob = b, 'image/png');
  })();

  const fileName = () => `ayumatsuri_${days}days.png`;
  const save = () => { const a = document.createElement('a'); a.download = fileName(); a.href = cv.toDataURL('image/png'); a.click(); toast('画像を保存しました'); };
  $('#saveImg').addEventListener('click', save);

  $('#shareImg').addEventListener('click', async () => {
    const text = `あゆ祭りまで、あと${days}日！ ${E.hashtags.slice(0, 2).join(' ')}`;
    const file = posterBlob && new File([posterBlob], fileName(), { type: 'image/png' });
    // 画像つきで共有できる環境（スマホの Safari・Chrome など）→ 共有画面から Instagram を選べる
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      await copy(text);
      try { await navigator.share({ files: [file], text }); } catch (e) {}
      return;
    }
    // できない環境 → 画像を保存して、ハッシュタグをコピー
    save();
    await copy(text);
    setTimeout(() => toast('保存しました。Instagramアプリから投稿してください'), 2100);
  });

  // ハッシュタグのボタン
  $('#htagList').innerHTML = E.hashtags.map(h => `<button type="button" data-copy="${AYU.util.esc(h)}">${AYU.util.esc(h)}</button>`).join('');
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    await copy(b.dataset.copy);
    b.classList.add('copied'); setTimeout(() => b.classList.remove('copied'), 1200);
    toast(`${b.dataset.copy} をコピーしました`);
  }));
});
