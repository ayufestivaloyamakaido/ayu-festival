/* ==========================================================
   「あゆ祭りで、できること」の中身
   - categories：上に並ぶ4つの括り
   - items：カテゴリごとのカード
     image  … images/ からの画像パス（null なら「準備中」の絵）
     link   … カードを押したときに開くページ（null ならリンクなし）
     soon   … true の間は写真に「Coming Soon」の幕をかける
   出店が決まったら、soon を false にして text を書き換えるだけで公開できます。
   ========================================================== */
window.AYU = window.AYU || {};

AYU.MENU = {
  categories: [
    { id: 'ayu',   name: '鮎の食べ物',             icon: 'ayu',   lead: 'お祭りの主役。多摩川ゆかりの鮎を味わう。' },
    { id: 'food',  name: 'その他フード',           icon: 'food',  lead: '河川敷でつまみたい、いろいろなごはん。' },
    { id: 'drink', name: 'ドリンク',               icon: 'drink', lead: '大山街道ゆかりの、地元の一杯。' },
    { id: 'kids',  name: '子ども向け\nアクティビティ', icon: 'kids',  lead: '見て、さわって、つくって遊ぼう。' },
  ],

  items: {
    ayu: [
      { title: '鮎の塩焼き', sub: '炭火でじっくり', text: '炭火で焼き上げる鮎の塩焼き。串でがぶりとどうぞ。',
        image: 'images/menu/shioyaki.jpg', link: null, soon: true },
    ],
    food: [
      { title: 'フード', sub: '出店者を準備中', text: 'どんなお店が並ぶかは、決まりしだいお知らせします。',
        image: 'images/menu/food.svg', link: null, soon: true },
    ],
    drink: [
      { title: 'クラフトビール', sub: '溝の口のブルワリーから', text: '川風に吹かれて飲む、地元のクラフトビール。',
        image: 'images/menu/beer.jpg', link: 'https://mizonokuchibrewery.com/', soon: true },
      { title: '日本酒', sub: '川崎の地酒', text: '地元・川崎の日本酒を、河川敷で一献。',
        image: 'images/menu/sake.jpg', position: '50% 62%', link: 'https://kawasakinosake.qloba.com/', soon: true },
      { title: '武州茶', sub: '大山街道 溝口宿の老舗から', text: '街道の町で受け継がれてきたお茶で、ほっとひと息。',
        image: 'images/menu/bushu_cha.jpg', link: 'https://tanakaya1760.com/menu', soon: true },
    ],
    kids: [
      { title: '鮎すくいあそび', sub: 'ちいさな子もOK', text: 'あみを持って、シートの上の鮎をすくってみよう。',
        image: 'images/menu/ayu_sukui.svg', link: null, soon: true },
      { title: '紙芝居', sub: '二子と鮎のおはなし', text: '多摩川の鮎と二子の町のおはなしを、紙芝居で。',
        image: 'images/menu/kamishibai.svg', link: null, soon: true },
      { title: '鮎の絵付け', sub: 'おみやげにできる', text: '自分だけの一匹に色をぬって、持って帰ろう。',
        image: 'images/menu/etsuke.svg', link: null, soon: true },
    ],
  },
};
