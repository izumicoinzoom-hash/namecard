/**
 * BrightCard 本人カード（清田兼明）— マイスター統合フォーマット
 * デザイン土台 = owner-editorial テンプレ（二重露光フルブリードHero＋sticky-stack GQ誌面）。
 * Products 章の各商品にシネマティックAI生成画像（works/*.webp）を差した本人版。
 * 設計正本: KIYOTA-MAISTER-DESIGN.md。連絡先/SNS/QRは kiyota-sample / cmp-owner 準拠の実データ。
 * runtime参照方式（薄シェル + card.js + members/_assets/runtime/v1/boot.js）。ソース分裂を作らない。
 */
window.CARD = {
  schemaVersion: 1,
  slug: "digital-namecard",

  design: { template: "owner-editorial", accent: "#E8703A", photoPosition: "50% 18%" },

  name: { ja: "清田 兼明", en: "Kemmei Kiyota", kana: { last: "きよた", first: "けんめい" } },

  positions: [
    {
      company: "合同会社WBT",
      role: "代表社員",
      url: "https://withbt.com",
      desc: "働く人を笑顔に。自動車整備の現場で培った知恵を、AI・業務の仕組みづくり・人材育成で、ほかの現場へ届けています。",
    },
    {
      company: "株式会社清田自動車",
      role: "代表取締役",
      url: "https://www.kiyota-cars.com",
      desc: "熊本・近見で、車検・整備・鈑金から車の販売・保険・レッカーまで。地域の暮らしと、働く人の安心を支えています。",
    },
  ],

  tagline: "情の伝播 — 働く人を笑顔に。利益も、誇りも、次世代へ。",

  philosophy: {
    label: "情の伝播",
    text:
      "人に寄り添う「信情」。\n自ら現場で確かめる「実情」。\n変化をワクワクする挑戦に変える「熱情」。\n\nこの3つの「情」を、人から人へ、現場から現場へ広げていく。\n\n" +
      "私自身も、自動車整備の現場に立つ経営者です。日々の仕事がもっとスムーズに回ること。国籍を問わず、仲間が学び、成長できること。その積み重ねで、利益と誇りが次の世代へ続く現場をつくります。",
  },

  // metrics は実数値確定まで書かない（追加すれば Proof 章が自動点灯・採番も自動）。
  // 例) metrics: [{ value: 00, suffix: "年", label: "創業からの歩み" }],

  worksIntro: "現場の仕事を整える仕組みと、人が育つ学び。自社の課題に向き合う中で生まれたサービスを、同じ悩みを持つ現場へ届けています。",

  products: [
    {
      category: "SaaS",
      name: "BrightBoard",
      url: "https://withbt.com/demodeta/demo/",
      desc: "自動車整備業向け業務効率化ダッシュボード。工程管理・顧客管理・予約をワンストップで。",
      image: "works/brightboard.webp",
    },
    {
      category: "Education",
      name: "BrightAcademy",
      url: "https://withbt.com/digital-namecard/demos/brightacademy/index.html",
      desc: "外国人材向け教育プラットフォーム。対面×eラーニングで日本語研修から特定技能2号取得まで。",
      image: "works/brightacademy.webp",
    },
    {
      category: "Security",
      name: "BrightShield",
      url: "https://withbt.com/shoolies/brightshield/",
      desc: "中小企業向け経営の盾。コンプライアンス・BCP・組織図をワンストップで管理。",
      image: "works/brightshield.webp",
    },
    {
      category: "SaaS",
      name: "BrightCompliance",
      url: "https://withbt.com/brightcompliance/",
      desc: "保険代理店向けコンプライアンス管理SaaS。態勢整備から教育・記録までをデジタル化。",
      image: "works/brightcompliance.webp",
    },
  ],

  contacts: {
    address: {
      postal: "861-4101",
      region: "熊本県",
      locality: "熊本市南区",
      street: "近見7丁目12番20号",
      display: "熊本県熊本市南区近見7丁目12番20号",
    },
    phone: "080-3946-1430",
    email: "info@withbt.com",
    website: "https://withbt.com",
  },

  // 連絡先登録（vCard）に、清田自動車のサイトも2つ目のURLとして入れる
  businesses: [{ name: "株式会社清田自動車", url: "https://www.kiyota-cars.com" }],

  // 面談予約（owner-editorial テンプレの Contact 章に出る）。
  // 名刺を渡した相手が、その場で日程を選べるようにする。
  // 仮予約→承認制なので、勝手に予定が埋まることはない。
  booking: {
    url: "https://withbt.com/meet/soudan",
    label: "30分の相談を予約する",
    note: "空いている日時をその場で選べます",
  },

  sns: [
    { type: "line-official", id: "https://lin.ee/SJVNO5k", badge: "WBT公式" },
    { type: "line", id: "https://line.me/ti/p/y_ybYG_Jah", badge: "個人" },
    { type: "whatsapp", id: "818039461430" },
  ],

  // Contact章のQR（segno生成MECARD・2026-12-07 WBT版：info@withbt.com / withbt.com / 合同会社WBT）
  qr: {
    svg: '<svg preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" class="segno"><path fill="#f4f2ec" d="M0 0h49v49h-49z"/><path class="qrline" stroke="#0a0a0a" d="M4 4.5h7m2 0h2m3 0h3m1 0h2m2 0h3m2 0h1m1 0h1m4 0h7m-41 1h1m5 0h1m3 0h3m1 0h1m1 0h3m4 0h1m3 0h2m3 0h1m1 0h1m5 0h1m-41 1h1m1 0h3m1 0h1m4 0h2m1 0h2m1 0h2m1 0h2m2 0h2m4 0h1m1 0h1m1 0h1m1 0h3m1 0h1m-41 1h1m1 0h3m1 0h1m4 0h1m1 0h2m4 0h2m4 0h1m1 0h1m2 0h3m1 0h1m1 0h3m1 0h1m-41 1h1m1 0h3m1 0h1m2 0h1m2 0h1m3 0h1m4 0h1m1 0h1m1 0h2m1 0h3m1 0h1m1 0h1m1 0h3m1 0h1m-41 1h1m5 0h1m1 0h3m4 0h1m2 0h5m2 0h1m1 0h3m1 0h1m2 0h1m5 0h1m-41 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-32 1h1m2 0h1m3 0h2m4 0h1m2 0h1m1 0h1m-28 1h1m2 0h1m1 0h2m1 0h1m2 0h2m4 0h1m2 0h2m3 0h1m6 0h2m1 0h1m-34 1h1m1 0h2m2 0h3m3 0h2m1 0h1m1 0h2m5 0h2m1 0h1m3 0h2m3 0h3m-41 1h2m1 0h2m1 0h1m1 0h1m2 0h4m1 0h2m1 0h1m3 0h1m1 0h1m1 0h2m2 0h2m1 0h2m2 0h2m-38 1h1m2 0h1m5 0h2m2 0h2m1 0h1m1 0h3m1 0h2m2 0h1m5 0h1m3 0h3m-40 1h1m1 0h1m2 0h2m1 0h2m1 0h2m1 0h3m1 0h1m1 0h1m2 0h1m4 0h3m1 0h3m2 0h2m-40 1h1m1 0h1m1 0h1m4 0h3m4 0h1m3 0h1m1 0h1m1 0h1m2 0h5m1 0h3m3 0h1m-40 1h2m2 0h1m1 0h1m1 0h1m1 0h1m1 0h3m2 0h2m2 0h1m2 0h1m1 0h2m2 0h1m1 0h1m1 0h1m4 0h2m-41 1h2m2 0h2m3 0h3m3 0h3m3 0h2m2 0h1m1 0h3m2 0h4m1 0h1m1 0h1m-40 1h1m1 0h1m1 0h3m2 0h2m1 0h4m1 0h1m1 0h1m1 0h1m1 0h1m4 0h1m2 0h1m1 0h1m1 0h2m3 0h1m-41 1h4m1 0h1m1 0h3m1 0h1m1 0h1m3 0h1m3 0h1m1 0h1m4 0h1m2 0h1m1 0h1m1 0h1m1 0h2m1 0h1m-41 1h2m2 0h1m1 0h1m2 0h2m2 0h1m3 0h2m5 0h1m3 0h1m6 0h2m3 0h1m-41 1h4m1 0h1m1 0h1m3 0h1m1 0h2m1 0h3m3 0h4m1 0h2m1 0h2m2 0h2m1 0h1m1 0h1m-40 1h1m1 0h1m3 0h1m3 0h1m1 0h1m2 0h1m2 0h2m1 0h2m2 0h8m1 0h1m2 0h2m-36 1h1m1 0h1m4 0h1m1 0h2m3 0h6m2 0h1m1 0h4m3 0h2m1 0h1m1 0h1m-40 1h1m3 0h1m1 0h1m1 0h1m1 0h1m3 0h1m1 0h1m2 0h1m1 0h2m1 0h3m1 0h2m1 0h6m2 0h1m-40 1h1m1 0h2m1 0h1m1 0h2m5 0h1m3 0h1m5 0h3m2 0h1m4 0h3m1 0h3m-39 1h3m1 0h3m3 0h1m1 0h2m3 0h1m2 0h9m1 0h3m-34 1h1m1 0h1m4 0h2m1 0h4m1 0h1m2 0h1m3 0h1m5 0h2m1 0h2m3 0h1m1 0h1m-38 1h5m1 0h1m2 0h1m3 0h1m1 0h2m2 0h1m5 0h1m2 0h1m2 0h1m1 0h1m1 0h1m2 0h1m-38 1h1m1 0h1m2 0h1m1 0h5m1 0h3m1 0h2m1 0h8m3 0h1m1 0h1m2 0h1m-39 1h1m2 0h4m1 0h4m1 0h1m2 0h1m2 0h3m2 0h1m3 0h2m1 0h2m1 0h1m1 0h3m-39 1h2m1 0h2m2 0h1m1 0h4m4 0h2m5 0h2m1 0h4m5 0h1m1 0h2m-41 1h1m3 0h3m1 0h1m2 0h2m1 0h2m1 0h2m2 0h1m1 0h2m1 0h3m3 0h3m1 0h1m1 0h3m-39 1h1m2 0h1m1 0h1m4 0h1m1 0h1m1 0h2m1 0h3m1 0h2m2 0h3m1 0h1m1 0h3m3 0h2m-41 1h1m2 0h1m2 0h2m1 0h3m2 0h1m1 0h1m4 0h1m3 0h4m1 0h1m1 0h9m-33 1h1m2 0h2m5 0h1m1 0h1m1 0h5m1 0h3m1 0h1m3 0h1m3 0h1m-41 1h7m4 0h4m1 0h4m1 0h2m2 0h1m4 0h1m1 0h1m1 0h1m1 0h3m-39 1h1m5 0h1m1 0h1m2 0h1m1 0h1m1 0h2m1 0h1m2 0h1m1 0h1m2 0h1m2 0h1m1 0h2m3 0h4m-40 1h1m1 0h3m1 0h1m4 0h1m2 0h1m1 0h1m1 0h1m1 0h1m3 0h4m2 0h1m1 0h5m2 0h1m-40 1h1m1 0h3m1 0h1m1 0h1m1 0h2m1 0h1m1 0h2m2 0h2m2 0h4m1 0h1m2 0h1m1 0h3m1 0h3m-40 1h1m1 0h3m1 0h1m3 0h2m10 0h2m2 0h1m1 0h6m2 0h5m-41 1h1m5 0h1m4 0h1m1 0h3m4 0h1m2 0h1m3 0h1m4 0h1m3 0h1m2 0h1m-40 1h7m1 0h2m1 0h1m1 0h2m2 0h1m1 0h2m2 0h2m5 0h3m3 0h2m1 0h1"/></svg>',
  },

  vcard: {
    filename: "kiyota_kemmei",
    org: "合同会社WBT",
    note: "AI活用・業務の仕組みづくり・人材育成（自動車整備の現場から）",
  },

  updates: [
    { date: "2026-07-23", note: "マイスター統合フォーマット初版（owner-editorial＋シネマProducts 4枚）" },
  ],
};
