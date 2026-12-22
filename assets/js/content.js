/*
 * サイトに載せる中身（文章・リンク・動画・画像）はこのファイルだけ直せば反映されます。
 * 画像や動画は assets/ の中に置いて、ここにパスを書いてください。
 * 例: 背景動画を assets/video/hero.mp4 に置いたら hero.video に "assets/video/hero.mp4" と書く。
 */
window.RAFU_CONTENT = {
  /* トップの大きな画面 */
  hero: {
    image: "",                              // 1枚絵のキービジュアル（入れると赤い集中線の背景と入れ替わる）。例: "assets/img/kv/key-visual.jpg"
    video: "",                              // 背景動画（画像より優先）。例: "assets/video/hero.mp4"
    poster: "",                             // 動画の読み込み前に出す画像。例: "assets/video/hero.jpg"
    mascot: "assets/img/logo-outline.webp", // 真ん中のキャラ画像（立ち絵などに差し替え可）
  },

  /*
   * 真ん中のトマトを押したとき（1回押すごとに、文字が1つ出て、笑い声がランダムで1つ鳴る）
   * voices … 笑い声の音声ファイル。assets/audio/laugh/ に置いてパスを書く（MP3ならどのブラウザでも鳴る）
   * texts  … 出る文字。けいふぉんとで表示（ひらがな・カタカナ・英数字・！？ー〜♪なら何でも使える。漢字はふつうの太字）
   */
  laugh: {
    voices: [
      "assets/audio/laugh/laugh-01.mp3", // 元の場面 https://youtu.be/AL810Tyj0wo?t=1968
      "assets/audio/laugh/laugh-02.mp3", // 元の場面 https://youtu.be/NL5IzGNj56M?t=3044
      "assets/audio/laugh/laugh-03.mp3", // 元の場面 https://youtu.be/w8jWAPluPuA?t=2464
      "assets/audio/laugh/laugh-04.mp3", // 元の場面 https://youtu.be/vEoOmyXm7OU?t=11489
      "assets/audio/laugh/laugh-05.mp3", // 元の場面 https://youtu.be/JxnOEu-tScA?t=21874
      "assets/audio/laugh/laugh-06.mp3", // 元の場面 https://youtu.be/Z-H7NhLZzPk?t=2226
      "assets/audio/laugh/laugh-07.mp3", // 元の場面 https://youtu.be/Z-H7NhLZzPk?t=524
      "assets/audio/laugh/laugh-08.mp3", // 元の場面 https://youtu.be/wE3YhLLS1po?t=587
      "assets/audio/laugh/laugh-09.mp3", // 元の場面 https://youtu.be/4f34sAY_MfQ?t=403
      "assets/audio/laugh/laugh-10.mp3", // 元の場面 https://youtu.be/5454VNomlNY?t=14453
      "assets/audio/laugh/laugh-11.mp3", // 元の場面 https://youtu.be/nNxPBu7MnJM?t=1714
      "assets/audio/laugh/laugh-12.mp3", // 元の場面 https://youtu.be/dJdny4Y1S9g?t=1389
      "assets/audio/laugh/laugh-13.mp3", // 元の場面 https://youtu.be/TlreEy-PJgw?t=830
    ],
    texts: ["アハハ", "アハハハ!", "あはは", "ハハッ!"],
  },

  /*
   * 音の大きさ（1 がいまの大きさ。0.5 にすると小さく、1.5 にすると大きくなる。0 で鳴らない）
   * effects … ボタンを押したとき・カーソルを乗せたときの効果音（効果音をONにした人だけに鳴る）
   * hover   … そのうち、カーソルを乗せたときの音だけの大きさ（effects にかけ算。0.5 で半分）
   * voice   … トマトを押したときの笑い声
   * いまは効果音と笑い声が同じくらいの大きさに聞こえるようにそろえてあり、カーソルを乗せたときの音だけ半分にしてあります
   */
  sound: { effects: 1, hover: 0.5, voice: 1 },

  /*
   * ニュース（上から新しい順。トップの下に並びます）
   * tag … "お知らせ" / "配信" / "Discord" / "更新" など自由に。色は main.js の NEWS_TAG で決まります
   * url … 押したときに開くページ（空なら押せない行になる。"discord" / "youtube" と書くと下のリンクを使う）
   * 日付が2週間以内のものには自動で「NEW」が付きます
   */
  news: [
    { date: "2026-12-22", tag: "更新",     title: "寒がりマジロ v1.2.3を公開しました（ゲーム内のBGMを変更）", url: "downloads.html#samugari-majiro" },
    { date: "2026-12-20", tag: "更新",     title: "締切を自動で知らせるアプリ「締切教官」の配布を始めました", url: "downloads.html#simekiri-kyokan" },
    { date: "2026-11-10", tag: "更新",     title: "ゲームソフト「寒がりマジロ」のPVを公開しました", url: "downloads.html#samugari-majiro" },
    { date: "2026-11-10", tag: "更新",     title: "「よくばりカブト」のWindows版を配布開始。「寒がりマジロ」とあわせてコントローラーに対応しました", url: "downloads.html#yokubari-kabuto" },
    { date: "2026-11-10", tag: "更新",     title: "ゲームソフト「よくばりカブト」のPVを公開しました", url: "downloads.html#yokubari-kabuto" },
    { date: "2026-11-07", tag: "更新",     title: "ゲームソフト「寒がりマジロ」を載せました（Windows版・unityroom）", url: "downloads.html#samugari-majiro" },
    { date: "2026-10-31", tag: "更新",     title: "ゲームソフト「よくばりカブト」「ゾンバク」「ゆきコロ」を載せました", url: "downloads.html?tab=game" },
    { date: "2026-10-30", tag: "お知らせ", title: "公式サイトをリニューアルしました", url: "" },
    { date: "2026-10-30", tag: "Discord",  title: "Discordサーバーが 日本語・English・Русский の3言語に対応しました", url: "discord" },
    { date: "2026-09-20", tag: "配信",     title: "配信「東京から消える漢」のアーカイブを公開中", url: "https://www.youtube.com/watch?v=01DwgkXvCWc" },
  ],

  /* 投稿スケジュール（ニュースの横に出ます） */
  schedule: [
    { label: "Shorts",   value: "月・金・日 15:00" },
    { label: "切り抜き", value: "隔週 土 18:00" },
    { label: "配信",     value: "気まぐれ（Discordでお知らせ）" },
  ],

  /*
   * 動画の欄は、YouTubeに出した動画が自動で並びます（手で書き足さなくてOK）。
   * url  … 自動で作られる動画の一覧の場所。"" にすると自動をやめて、下の videos だけを出す
   * max  … 「すべて」や種類ごとのタブに並べる数
   * hide … サイトに出したくない動画のID（例: ["01DwgkXvCWc"]）
   * 種類（配信・動画・切り抜き・Shorts）はYouTubeでの種類から決まる。タイトルに「切り抜き」と入った動画は切り抜きになる
   */
  videoFeed: {
    url: "https://raw.githubusercontent.com/RafuGH/rafu_site/data/videos.json",
    max: 12,
    hide: [],
  },

  /*
   * 予備の動画（自動の一覧が読めなかったときだけ出ます。上から順に並ぶ）
   * id   … YouTubeの動画ID（URLの v= のあと、Shortsなら /shorts/ のあと）
   * kind … "live"（配信） / "video"（動画） / "clip"（切り抜き） / "shorts"
   * thumb… サムネを自分の画像にしたいときだけパスを書く（空ならYouTubeのサムネ）
   */
  videos: [
    { id: "01DwgkXvCWc", kind: "live",   date: "2026-09-20", title: "東京から消える漢" },
    { id: "pODARRmGiCo", kind: "live",   date: "2026-09-18", title: "初めて東京にきた漢" },
    { id: "TlreEy-PJgw", kind: "live",   date: "2026-09-17", title: "【ポケモンレジェンズZ-A】初見漢がやる ＃１５" },
    { id: "xxgSUu2noWs", kind: "shorts", date: "2026-03-29", title: "スマホロトムの安全装置を使いこなせない漢【ポケモンZA】" },
  ],

  /* Minecraftサーバー（ロゴは assets/img/redhub-logo.webp） */
  server: {
    name: "REDHUB",                         // サーバーの名前（サーバー欄の「サーバー名」に出る）
    address: "rafuserver.duckdns.org",
    bedrockPort: "19132",                   // 統合版のポート
    editions: "Java版・統合版 どちらもOK",
    version: "26.2",
    versionNote: "Java版。統合版は最新版で参加してください",
    showStatus: true,                       // サーバーのオンライン状態を表示する
    /*
     * ワールドの写真（REDHUB の欄の上と、参加のしかたのページの見出しの背景。上から順に切りかわる）
     * image   … 写真（assets/img/world/ に置く）。tools/make_world.py で、横2560・1600・800 の3つを作る
     *           （元のPNGを渡すと「名前.webp」「名前-m.webp」「名前-s.webp」ができる）
     * caption … 写真の左下に出る一言
     * focus   … 画面が縦長のとき、どこを中心に見せるか（"左右% 上下%"。なくてもOK＝まんなか）
     */
    world: [
      { image: "assets/img/world/world-04.webp", caption: "夕焼けの街", focus: "48% 50%" },
      { image: "assets/img/world/world-01.webp", caption: "山に囲まれた街", focus: "50% 55%" },
      { image: "assets/img/world/world-07.webp", caption: "時計塔のある街並み", focus: "66% 50%" },
      { image: "assets/img/world/world-08.webp", caption: "丘の上のお城", focus: "36% 50%" },
      { image: "assets/img/world/world-09.webp", caption: "ビル街と桜", focus: "45% 55%" },
      { image: "assets/img/world/world-02.webp", caption: "岩の柱が立つ入り江", focus: "62% 50%" },
      { image: "assets/img/world/world-10.webp", caption: "湖と滝の崖", focus: "45% 55%" },
      { image: "assets/img/world/world-03.webp", caption: "山すその寺町", focus: "58% 55%" },
      { image: "assets/img/world/world-06.webp", caption: "夜の街", focus: "58% 55%" },
    ],
  },

  /*
   * 参加のしかた（join.html。トップのサーバー欄の「機種ごとの参加のしかた」から開く）
   * 機種のタブを選ぶと、その機種の手順が出ます。
   * account … ゲーム機でフレンドになるアカウント（ゲーマータグ）
   * devices … 機種のタブ（上から順に左から並ぶ）
   *   id     … ページのURLの # に使う名前（例: join.html#switch）。半角英数字
   *   label  … タブの文字 / sub … タブの下の小さい文字
   *   method … 手順の種類（下の methods の名前）
   *   note   … その機種だけの注意（なくてもOK）
   *   icon   … タブの絵（cube / win / phone / game など）
   * methods … 手順の中身。title が見出し、steps が手順
   *   title … 手順の見出し / text … 説明 / press … 絵の中で押すボタンの文字
   *   copy  … コピーできる欄を出す（"address" アドレス / "port" ポート / "account" ゲーマータグ。["address", "port"] のように並べられる）
   *   image … 画面の写真（assets/img/join/ に置く。書くと絵のかわりに出る）
   *   tip   … 黄色い「ポイント」の一言（なくてもOK）
   *   文の中の {account} {address} {port} は、それぞれの名前に置きかわる
   * faq … うまくいかないとき（q が質問、a が答え）
   */
  join: {
    account: "Rafu002",
    heroImage: "assets/img/world/world-05.webp",   // 見出しの背景の写真（なくてもOK＝夕焼けのドット絵）
    devices: [
      { id: "java",    label: "Java版",           sub: "Windows・Mac・Linux",  method: "java", icon: "cube" },
      { id: "windows", label: "Windows",          sub: "統合版",               method: "server", icon: "win",
        note: "ゲーム機と同じように、フレンド（{account}）からも参加できます。" },
      { id: "mobile",  label: "スマホ・タブレット", sub: "iPhone・iPad・Android", method: "server", icon: "phone",
        note: "ゲーム機と同じように、フレンド（{account}）からも参加できます。" },
      { id: "switch",  label: "Switch",           sub: "Switch・Switch 2",    method: "friend", icon: "game",
        note: "オンラインで遊ぶには Nintendo Switch Online への加入が必要です。" },
      { id: "ps",      label: "PlayStation",      sub: "PS4・PS5",            method: "friend", icon: "game",
        note: "オンラインで遊ぶには PlayStation Plus への加入が必要です。本体の設定で、ほかの機種の人と遊ぶこと（クロスプレイ）が制限されていないかも確認してください。" },
      { id: "xbox",    label: "Xbox",             sub: "Xbox One・Series X|S", method: "friend", icon: "game",
        note: "オンラインで遊ぶには、Xbox のオンライン用の有料サービスへの加入が必要な場合があります。" },
    ],
    methods: {
      java: {
        title: "サーバーアドレスで参加",
        steps: [
          { title: "マルチプレイを開く", text: "Minecraft Java版を起動し、タイトル画面の「マルチプレイ」を選びます。", press: "マルチプレイ", image: "" },
          { title: "サーバーを追加する", text: "「サーバーを追加」を選び、「サーバーアドレス」に下のアドレスを入力します。サーバー名は自由です（例: REDHUB）。", press: "サーバーを追加", copy: "address", image: "" },
          { title: "サーバーに接続", text: "「完了」を押すと、一覧に REDHUB が追加されます。選んで「サーバーに接続」を押せば参加できます。", press: "サーバーに接続", image: "" },
        ],
      },
      server: {
        title: "サーバーを追加して参加",
        steps: [
          { title: "「サーバー」タブを開く", text: "Minecraft を起動して「遊ぶ」を選び、上のタブから「サーバー」を開きます。", press: "サーバー", image: "" },
          { title: "サーバーを追加する", text: "一覧のいちばん下にある「サーバーを追加」を選び、下のサーバーアドレスとポートを入力します。サーバー名は自由です（例: REDHUB）。", press: "サーバーを追加", copy: ["address", "port"], image: "" },
          { title: "サーバーに参加", text: "保存すると、一覧に REDHUB が追加されます。選んで「サーバーに参加」を押せば参加できます。", press: "サーバーに参加", image: "" },
        ],
      },
      friend: {
        title: "フレンドから参加",
        steps: [
          { title: "Microsoft アカウントでサインイン", text: "ゲーム機ではサーバーのアドレスを入力できないため、Minecraft のフレンド機能を使って参加します。まず Minecraft に Microsoft アカウント（無料）でサインインしてください。", press: "サインイン", image: "" },
          { title: "{account} をフレンドに追加", text: "「遊ぶ」→「フレンド」タブ→「フレンドを追加」を選び、ゲーマータグ {account} を検索して追加します。", press: "フレンドを追加", copy: "account", image: "",
            tip: "数字の 0（ゼロ）と英字の O（オー）をまちがえやすいので注意してください。" },
          { title: "フレンドになるのを待つ", text: "{account} は自動でフレンドを承認します。数分たってもフレンドタブに出てこないときは、Minecraft を起動し直してください。", press: "{account}", image: "" },
          { title: "REDHUB に参加", text: "フレンドタブの「参加できるフレンド」に REDHUB が表示されます。選んで「参加」を押せば参加できます。", press: "参加", image: "",
            tip: "次からは、フレンドタブから「参加」を押すだけで入れます。" },
        ],
      },
    },
    faq: [
      { q: "フレンドタブに REDHUB が出てこない", a: "Microsoft アカウントでサインインしているか確認してください。Minecraft を起動し直すと表示されることがあります。" },
      { q: "「マルチプレイができません」と表示される", a: "本体や Microsoft アカウントの保護者による制限（見守り設定）で、マルチプレイやほかの機種の人と遊ぶことが止められている可能性があります。保護者の方に設定を確認してもらってください。" },
      { q: "バージョンが違うと表示される", a: "Minecraft を最新版にアップデートしてから、もう一度試してください。" },
      { q: "それでも参加できない", a: "Discord の #support で質問してください。機種と、どの画面で止まったかを書いてもらえると早く答えられます。" },
    ],
  },

  /*
   * これまでの参加型企画（トップの REDHUB の欄に、上から順に並びます）
   * title  … 企画の名前（ドット文字で大きく出る）
   * sub    … 名前の下の小さい英語（なくてもOK）
   * kind   … 左上の札（例: "長期サバイバル"）
   * date   … 開いた日。"2023-09-10" のように書く。期間なら "2023-09-30〜2024-01-01"
   * dateNote … 日付の後ろに付ける一言（例: "配信" / "動画公開"）。なくてもOK
   * text   … 紹介文
   * facts  … 小さい札で並べる一言（例: "参加 5人"）。なくてもOK
   * image  … いちばん大きい画像（16:9。assets/img/events/ に置く）。押すと videos の1つ目が流れる
   * videos … 動画（YouTubeのURL。"?t=1519" のように付けると、その秒から流れる）。label はボタンの文字
   *          1つ目は緑の大きいボタン、2つ目からは灰色の小さいボタンになる
   * shots  … 画面写真（押すと大きく見られる。何枚でもOK）
   */
  events: [
    {
      title: "鼓膜クラフト",
      sub: "Earsplitting Survival",
      kind: "爆音サバイバル",
      date: "2024-11-17〜2024-11-24",
      dateNote: "配信",
      text: "ブロックを置く音も、レシピ解放の音も、マイクラの音がぜんぶ爆音になるサバイバル。モブも強くなった中で、サーバーを開いている期間のうちに、鼓膜を守りながらエンダードラゴンを倒すのが目標でした。配信のない日もみんなが素材を集めてくれて、最終日に討伐成功。普通の音に戻したとき、マイクラは耳に優しいゲームだったと気づきました。",
      facts: ["目標はエンドラ討伐", "配信 3回"],
      image: "assets/img/events/komaku.webp",
      videos: [
        { url: "https://youtu.be/uu31iBYU1hs?t=15410", label: "エンドラ戦 4:16:50〜" },
        { url: "https://youtu.be/B2dQk1ZqQjQ", label: "1日目" },
        { url: "https://youtu.be/QUrRv372wHs", label: "2日目" },
      ],
      shots: [
        "assets/img/events/komaku-2.webp",
        "assets/img/events/komaku-3.webp",
        "assets/img/events/komaku-4.webp",
        "assets/img/events/komaku-5.webp",
        "assets/img/events/komaku-6.webp",
      ],
    },
    {
      title: "WildCraft",
      sub: "Savagery Minecraft",
      kind: "長期サバイバル",
      date: "2023-09-30〜2024-01-01",
      text: "MODとデータパックを85個入れた、いつもどおり野蛮なサバイバル。建築破壊も放火も当たり前の中、巨大なダンジョンで銃の設計図やボスの武器を探したり、メイドを仲間にしたり、街や工場を作ったりと、みんな好きに暮らしていました。サーバーが壊れてしまい、元日で幕を閉じました。",
      facts: ["MOD・データパック 85個", "ダンジョン・ボス・銃"],
      image: "assets/img/events/wildcraft.webp",
      videos: [
        { url: "https://youtu.be/4f34sAY_MfQ?t=1519", label: "総まとめ動画 25:19〜" },
      ],
      shots: [
        "assets/img/events/wildcraft-2.webp",
        "assets/img/events/wildcraft-3.webp",
        "assets/img/events/wildcraft-4.webp",
        "assets/img/events/wildcraft-5.webp",
        "assets/img/events/wildcraft-6.webp",
      ],
    },
    {
      title: "SavageWars",
      sub: "Survival Battleroyale",
      kind: "サバイバルPVP",
      date: "2023-09-10",
      dateNote: "配信",
      text: "サバイバルで集めた物資で戦うバトルロイヤル。ソロ・デュオ・トリオなどのモードがあり、地形も自然のままなので、腕前だけでなく作戦とその場の判断も試されます。PvPは昔の仕様に寄せて、剣のクールダウンなし。Rafuがコマンドだけで1人で作りました。",
      facts: ["参加 5人", "ソロ・デュオ・トリオ"],
      image: "assets/img/events/savagewars.webp",
      videos: [
        { url: "https://youtu.be/-63ugRP6oI4", label: "動画を見る" },
        { url: "https://youtu.be/4f34sAY_MfQ?t=828", label: "総まとめ 13:48〜" },
      ],
      shots: [
        "assets/img/events/savagewars-2.webp",
        "assets/img/events/savagewars-3.webp",
        "assets/img/events/savagewars-4.webp",
        "assets/img/events/savagewars-5.webp",
      ],
    },
    {
      title: "即退場ハードコア",
      sub: "Hardcore Survival",
      kind: "ハードコア",
      date: "2022-10-08",
      dateNote: "動画公開",
      text: "一度でも死んだら、その場で退場のサバイバル。ベッドで夜を飛ばすのも禁止の中、みんなで拠点を作って生き残りを目指しました。初日から退場者が出る波乱のスタートに。ゆっくり実況のシリーズで公開しています。",
      facts: ["死んだら即退場", "ベッドで夜スキップ禁止"],
      image: "assets/img/events/hardcore.webp",
      videos: [
        { url: "https://youtu.be/NWcKF4DudGQ", label: "動画を見る（Part1）" },
      ],
      shots: [],
    },
  ],

  /*
   * 配布物（ダウンロードページ downloads.html に並びます）
   * games … トップの「ゲームソフト」の欄にカードで並ぶ（押すとダウンロードページのその作品へ。先頭はピックアップにも出る）
   * works … トップの「Minecraft」の欄のカードにも出ます
   * apps  … ゲーム以外のソフト（ダウンロードページの「アプリ」のタブ）。書き方は games と同じ。
   *         info に requires（動作環境）も書ける。engine は「使用技術」として出る
   *
   * id        … ページのURLに使う名前（半角英数字とハイフン。例: downloads.html#clear-xp ）
   * series    … 「第一弾」などのラベル（なくてもOK）
   * edition   … 「Java版」など（Minecraftの作品だけ。対応の横に出る。なくてもOK）
   * text      … 短い紹介（カードとアイコンの説明に出る）
   * about     … ダウンロードページの紹介文（改行は \n。`/reload` のように ` で囲むとコマンドの見た目、【 】だけの行は小見出しになる）
   * pv        … 紹介PVや、作品を使った動画のYouTube（IDでもURLでもOK。空ならアイコンの絵を出す）
   * pvLabel   … 動画の左上に出す名前（空なら "PV"。例: "使用した動画" ）
   * pvNote    … 動画の下に出す一言（例: "2022年10月19日に投稿した動画で使ったデータパックです" ）
   * iconImage … アイコン画像（正方形。ダウンロードページとトップのカードに出る。空ならドット絵のアイコン）
   * versions  … ダウンロードできるファイル（1行に1ファイル）。ページではプルダウンで選ぶ
   *             label    … バージョン。Minecraftなら対応バージョン（例: "1.21" ）。
   *                        "1.18.2〜1.20.6" のように範囲でもOK（下の mcVersions の中のバージョンが全部選べるようになる。
   *                        "1.18〜" のように後ろを空けると、いちばん新しいバージョンまで）
   *             version  … 作品のバージョン（例: "2.0" ）。書くと「作品のバージョン」も選べる・表示される。なくてもOK
   *             loader   … MODローダーなど（Minecraftの作品だけ。例: "Fabric" / "Forge" / "NeoForge" / "Paper" ）。なくてもOK
   *             platform … 対応機種（ゲームだけ。"windows" / "mac" / "ios" / "android" / "web"（ブラウザで遊べる） ）。なくてもOK
   *             file     … ファイルの場所（例: "downloads/clear-xp/Clear_XP.zip" ）。
   *                        大きいファイルや iOS・Android はURLでもOK（App Store / Google Play のURLならストアのボタンになる）
   *                        ほかのサイトのURL（unityroom・Googleドライブなど）は新しいタブで開く。platform が "web" なら「ブラウザで遊ぶ」ボタン
   *             fileName … URLのときに見せるファイル名（例: "ゾンバク.zip" ）。なくてもOK
   *             note     … ボタンの上に出す一言（例: "スマホでは動かないことがあります" ）。なくてもOK
   *             size / date … 表示用（例: "2.4MB" / "2026-10-30" ）。空でもOK。date は「新しい順」の並びにも使う
   *             file が空のものは「準備中」になる。対応していない機種・バージョンは行ごと消す
   * updates   … アップデートの履歴（上から新しい順）。書くと、ページに「UPDATE」の矢印のリボンが出て
   *             いちばん上の title を短く見せる（押すと notes と昔の版も見られる）。最初の版も残したいときは いちばん下に書く
   *             version … 作品のバージョン / date … 日付 / title … ひとことで / notes … くわしい内容（1行ずつ）
   * howto     … 導入のしかた（1行ずつ。空なら出ない）。howtoTitle で見出しを変えられる（ゲームは "遊び方" など）
   * ― ここからゲームソフト（games）で使うもの ―
   * cat       … ジャンル（例: "アクション" ）
   * tags      … 関連タグ（ダウンロードページの下に並び、押すとその言葉で一覧を絞り込む。検索にも使う）
   * info      … 「詳細情報」の表に出す項目（書いたものだけ出る。ジャンル・対応機種・制作・公開日は自動で出る）
   *             players … プレイ人数（例: "1人"） / controls … 操作（例: "キーボード＋マウス"）
   *             playtime … 1回のプレイ時間（例: "10〜15分"） / lang … 対応言語（例: "日本語"）
   *             price … 価格（例: "無料"） / size … 必要な容量（例: "250MB"。ダウンロードするソフトだけ）
   *             engine … 使ったエンジン（例: "Unity"） / platforms … 対応機種の書き方を変えたいときだけ（例: "ブラウザ（PCがおすすめ）"）
   *             release … 公開日を versions の日付と変えたいときだけ（例: "2026-09-10"）
   * specs     … 「対応」の横に出す短い情報（なくてもOK。例: ["10〜15分"] ）
   * catch     … トップのカードに出る一言
   * points    … 特徴を3つくらい（ダウンロードページの紹介文の下に出る）。例: [{ title: "誘導", text: "…" }]
   * team      … 制作チーム。{ members: [{ name: "Rafu", role: "ディレクター" }, …] }
   *             ダウンロードページに チーム「作品のタイトル」 と出て、押すと担当が開く（Rafu の行は色が変わる）
   *             担当がまだ決まっていないときは team: { members: [] } で「チーム制作」とだけ出る
   * developer … 開発の名義（例: "Rafixel" ）。Rafixel として出した作品だけ書く。
   *             team と両方書くと、トップのカードに「Developed by Rafixel × チーム制作」、
   *             ダウンロードページに「制作 Rafixel × チーム「作品のタイトル」」と並んで出る
   * credits   … 使った素材のクレジット（1行ずつ。チームの下に小さく出る）
   * links     … 作品ページなどへのリンク。[{ label: "unityroom の作品ページ", url: "https://…" }]
   * image     … トップのカードの絵（16:9）。空なら iconImage を集中線の上に貼る
   * shots     … ダウンロードページで動画の下に並べる画面写真（押すと大きく見られる）
   * pvThumb   … 動画のサムネを自分の画像にしたいときだけ（空ならYouTubeのサムネ）
   * discord   … Discordの配布チャンネル（ダウンロードページの予備のリンク）
   */
  games: [
    {
      id: "samugari-majiro",
      title: "寒がりマジロ",
      cat: "アクション",
      tags: ["冬", "雪", "アルマジロ", "アクション", "カジュアル", "スコアアタック", "3D", "ワンボタン", "コントローラー対応", "実況OK", "Unity"],
      catch: "ころがれ、もぐれ、割りまくれ！ 寒がりアルマジロのスコアアタック。",
      text: "暖かいネツホタルを集めて寒波を乗りこえろ！ 転がって、潜って、結晶をまとめて割ってハイスコアをねらう90秒の3Dスコアアタック。",
      about: "主人公はアルマジロ！ アルマジロのマジロはとっても寒がり！\n各所にある暖かいネツホタルを集めて、寒波を乗りこえよう！\nMAPには雪雲が徘徊。雪によってネツホタルは結晶化！ 結晶を連続で壊せば高得点！\n【90秒のスコアアタック】\n丸まって転がるマジロを操作して、マップに散らばるポイントを集めてスコアを稼ぐ、1プレイ90秒のゲームです。\n【ころがる・もぐる】\nマウスで向きを変えて、クリックで「転がり」と「潜り」を切り替えるだけ。転がりは速いけどスタミナを使う。潜りは遅いけどスタミナが回復して、地中のポイントを掘り出せる。\n【準備して、一気に回収】\n雪雲の下ではポイントが結晶に変わる。結晶を割るたびにコンボが伸びて、スコア倍率とスピードがアップ！ 潜って結晶の種を仕込み、雪雲で結晶にして、まとめて一気に割るのが高得点のコツ。割った瞬間のスローとヒットストップも気持ちいい。\n【のこり30秒、雪が強まる】\n終盤は雪が強まって、大逆転のチャンス！\nチュートリアル付きで初めてでもすぐ遊べます。実績（コレクション）やコスチュームの着せかえで、「もう1回！」と何度でもやりこめます。",
      image: "assets/img/games/majiro-key.webp",
      iconImage: "assets/img/games/majiro-app-icon.webp",
      trailer: "hP-q0YkvrI8",
      shots: [
        "assets/img/games/majiro-combo.webp",
        "assets/img/games/majiro-mode.webp",
        "assets/img/games/majiro-result.webp",
        "assets/img/games/majiro-character.webp",
      ],
      points: [
        { title: "ワンボタン", text: "視点移動とボタンひとつで、転がりと潜りを切り替える" },
        { title: "準備して一気に回収", text: "潜って仕込み、雪雲で結晶にして、まとめて割ってコンボ" },
        { title: "やりこみ", text: "実績（コレクション）・コスチューム着せかえ・ランク" },
      ],
      info: { players: "1人", controls: "キーボード・マウス / コントローラー（Xbox・Switch・PlayStation） / スマホ（ブラウザ版。タップとスワイプ）", playtime: "10分くらい（1プレイ90秒）", lang: "日本語", price: "無料", engine: "Unity", size: "約500MB（Windows版）", release: "2026-09-24" },
      versions: [
        { platform: "windows", label: "最新版", version: "1.2.3", file: "https://github.com/RafuGH/Majiro-Releases/releases/download/v1.2.3/SamugariMajiro_v1.2.3_Windows.zip", fileName: "SamugariMajiro_v1.2.3_Windows.zip", size: "115MB", date: "2026-12-22" },
        { platform: "web", label: "ブラウザ版", file: "https://unityroom.com/games/samugarimajiro", date: "2026-12-22", note: "スマホでも遊べます（タップとスワイプ）。PCがおすすめ" },
      ],
      howtoTitle: "遊び方",
      howto: [
        "Windows版：「ダウンロード」を押してzipを保存",
        "zipを展開（すべて展開）して、SamugariMajiro フォルダの中の SamugariMajiro.exe を起動",
        "マウス：マウスで向きを変えて、クリックで転がり／潜りを切り替え",
        "コントローラー：左スティックとボタンだけ（Switch・PlayStation・Xbox）",
        "スマホ（ブラウザ版）：タップとスワイプだけ",
      ],
      developer: "Rafixel",
      team: {
        members: [
          { name: "Rafu",           role: "ディレクター（ゲーム全体の方針 / UIデザイン）" },
          { name: "にわとり",       role: "アーティスト（アートディレクター / 背景モデル）" },
          { name: "おだんご",       role: "アーティスト（キャラクターモデル / モーション）" },
          { name: "暇人君",         role: "アーティスト（エフェクト）" },
          { name: "しゅーと",       role: "メインプログラマー（コレクション / コスチュームシステム）" },
          { name: "とらお",         role: "プログラマー（アプリケーション / プレイヤー制御）" },
          { name: "トマトの究極神", role: "プログラマー（アプリケーション / ギミック制御）" },
          { name: "さめ",           role: "プログラマー（シェーダー / 演出）" },
        ],
      },
      credits: [
        "BGM：OpenTracks（Slap A Go Go・Thumping Skip・Slap Beer／MFP【Marron Fields Production】、Roll Crash／かずち、おとなのせかいってこわい／んぃん、Cool Groove／Make a field Music）",
        "トゥーンシェーダー：Flexible Cel Shader",
        "効果音：Pixabay（Rolling Thunder、20_Erdbeben、Collect Item、Retro SFX small explosion、metal beaten SFX、Funny Boing、Flexatone Wobble、Heavy Body Fall、Bitter Cold Wind、Rock destroy、Get Coin、Big Cinematic Whoosh Sound Effect、Animated Cartoon Explosion Impact、Football_referee、Soft Transition、065391_drumroll.wav、Boom 2d (snare crash)、Pop!、New Notification 041、Jolly Beat Success Fanfare Trumpets）",
      ],
      links: [
        { label: "unityroom の作品ページ", url: "https://unityroom.com/games/samugarimajiro" },
        { label: "GitHub のリリース（Windows版）", url: "https://github.com/RafuGH/Majiro-Releases/releases" },
        { label: "ゲームクリエイター甲子園の作品ページ", url: "https://gameparade.creators-guild.com/works/work-20261110-013/" },
      ],
    },
    {
      id: "yokubari-kabuto",
      title: "よくばりカブト",
      cat: "カジュアル",
      tags: ["夏", "カジュアル", "カブトムシ", "3D", "コントローラー対応", "実況OK", "Unity"],
      catch: "樹液を吸いつくせ！ 欲張りなカブトムシの夏休み。",
      text: "虫取り網をかいくぐって、木からあふれる樹液を吸い尽くすカジュアルゲーム。",
      about: "主人公はカブトムシ！\n木からあふれ出る樹液を吸いつくしたい欲張りなカブトは、夏休みの小学生たちから狙われる！\n虫取り網をかいくぐり、樹液を吸い尽くせ！！\n【テーマは「夏 × カジュアル」】\nすぐに遊べる手軽さはそのままに、「もう少し吸うか、逃げるか」のリスクとリターンの駆け引きが楽しめるように作りました。結果はランクで評価されます。",
      image: "",
      iconImage: "assets/img/games/yokubari-kabuto.webp",
      trailer: "ww6UTWFd3CI",
      points: [
        { title: "夏 × カジュアル", text: "夏休みが舞台。ブラウザですぐ遊べる" },
        { title: "駆け引き", text: "もう少し吸うか、逃げるか。欲張りすぎに注意" },
        { title: "ランク", text: "結果はランクで評価。上のランクはかなり手ごわい" },
      ],
      info: { players: "1人", controls: "キーボード（WASD）＋マウス / コントローラー（Switch・PlayStation・Xbox）", playtime: "10分くらい", lang: "日本語", price: "無料", engine: "Unity", size: "約190MB（Windows版）", release: "2026-09-10" },
      versions: [
        { platform: "windows", label: "最新版", file: "downloads/yokubari-kabuto/YokubariKabuto_Windows.zip", size: "55MB", date: "2026-11-10" },
        { platform: "web", label: "ブラウザ版", file: "https://unityroom.com/games/yokubarikabuto", date: "2026-09-10", note: "スマホでは動かないことがあります。PCがおすすめ" },
      ],
      howtoTitle: "遊び方",
      howto: [
        "Windows版：zipを展開（すべて展開）して、YokubariKabuto フォルダの中の よくばりカブト.exe を起動",
        "WASDキーとマウス（カーソル）で操作します",
        "Switch・PlayStation・Xbox のコントローラーでも遊べます",
      ],
      team: {
        members: [
          { name: "Rafu",       role: "ディレクター / アートディレクター / UIデザイン" },
          { name: "TK",         role: "モデラー / プランナー / レベルデザイン" },
          { name: "ナタデコイ", role: "メインプログラマー" },
        ],
      },
      credits: [
        "背景モデル：Low-Poly Simple Nature Pack（Unity Asset Store）",
        "BGM：DOVA-SYNDROME、MusMus",
        "効果音：効果音ラボ、On-Jin ～音人～、Pixabay、ニコニ・コモンズ、Springin' Sound Stock、TNO SITE",
      ],
      links: [
        { label: "unityroom の作品ページ", url: "https://unityroom.com/games/yokubarikabuto" },
        { label: "ゲームクリエイター甲子園の作品ページ", url: "https://gameparade.creators-guild.com/works/work-20261107-103/" },
      ],
    },
    {
      id: "zombaku",
      title: "ゾンバク",
      cat: "アクション",
      series: "GC甲子園2025",
      tags: ["2D", "ドット絵", "カジュアル", "ゾンビ", "爆弾", "ゲームクリエイター甲子園"],
      catch: "爆弾でゾンビを誘い込んで、まとめてドカン！",
      text: "置いた爆弾でゾンビを誘導して、好きなタイミングで起爆。一気に倒してスコアを稼ぐアクション。",
      about: "設置した爆弾でゾンビを誘導し、好きなタイミングで起爆して一気に倒すアクションゲームです。\n爆発で地面が壊れて逃げ道がだんだん減っていくので、爆弾をどこに置くかがカギ。\n一度にたくさんのゾンビを倒すとボーナス得点！ スコアを伸ばしてランキングの上位をねらおう。\n【ゲームクリエイター甲子園 2025 出展作品】",
      image: "assets/img/games/zombaku-pv.webp",
      iconImage: "assets/img/games/zombaku-icon.webp",
      trailer: "QJdOE16TNM0",
      pvThumb: "assets/img/games/zombaku-pv.webp",
      shots: [
        "assets/img/games/zombaku-title.webp",
        "assets/img/games/zombaku-bomb.webp",
        "assets/img/games/zombaku-result.webp",
      ],
      points: [
        { title: "誘導", text: "置いた爆弾にゾンビをおびき寄せる" },
        { title: "起爆", text: "好きなタイミングで一気にドカン" },
        { title: "ボーナス", text: "まとめて倒すほど得点アップ" },
      ],
      info: { players: "1人", controls: "キーボード＋マウス", playtime: "10〜15分", lang: "日本語", price: "無料" },
      versions: [
        { platform: "windows", label: "最新版", file: "https://drive.google.com/file/d/1FsuSEMDqHjJ4aW0asCPm_NrtAVNmm5kw/view?usp=sharing", fileName: "ゾンバク.zip", date: "2025-11-14" },
      ],
      howtoTitle: "遊び方",
      howto: [
        "「ダウンロード」を押すとGoogleドライブのページが開きます",
        "右上のダウンロードボタンで「ゾンバク.zip」を保存",
        "zipを展開（すべて展開）して、中のゲームを起動",
      ],
      team: {
        members: [
          { name: "Rafu",   role: "プランナー（進行管理・UIデザイン）" },
          { name: "馬車馬", role: "プログラマー（ゾンビAI・アイテム・爆弾）" },
          { name: "はたけ", role: "プログラマー（リザルト・ランキング）" },
          { name: "胡桃",   role: "デザイナー（キャラクターデザイン）" },
        ],
      },
      links: [{ label: "ゲームクリエイター甲子園の作品ページ", url: "https://gameparade.creators-guild.com/works/3482" }],
    },
    {
      id: "yukikoro",
      title: "ゆきコロ",
      cat: "パズル",
      tags: ["冬", "雪", "パズル", "Unity"],
      catch: "いつ、どこで落とす？ ゆきだまを大きくするパズル。",
      text: "ゆきだまを大きくしていくのが目的。いつ、どこで落とすかを考えるパズルゲーム。",
      about: "ゆきだまを大きくしていくのが目的のゲーム。\nゆきだまをいつ、どこでおとすかを考えるパズルゲームです。",
      image: "",
      iconImage: "assets/img/games/yukikoro.webp",
      trailer: "",
      points: [],
      info: { players: "1人", controls: "キーボード", lang: "日本語", price: "無料", engine: "Unity", platforms: "ブラウザ（PCがおすすめ）" },
      versions: [
        { platform: "web", label: "ブラウザ版", file: "https://unityroom.com/games/yukikorokorokoro", date: "2025-09-20", note: "スマホでは動かないことがあります。PCがおすすめ" },
      ],
      howtoTitle: "遊び方",
      howto: ["A・Dキーで横に移動", "スペースキーで雪玉を落とす"],
      team: {
        members: [
          { name: "Rafu",           role: "ディレクター / UIデザイン" },
          { name: "しろのくまたろう", role: "メインプログラマー" },
          { name: "air",            role: "サブプログラマー" },
          { name: "夜桜 魈華",      role: "サウンド / ステージ設計" },
          { name: "たぐぐみ",        role: "アートディレクター" },
        ],
      },
      links: [{ label: "unityroom の作品ページ", url: "https://unityroom.com/games/yukikorokorokoro" }],
    },
  ],

  apps: [
    {
      id: "simekiri-kyokan",
      title: "締切教官",
      cat: "締切通知ツール",
      tags: ["締切", "タスク管理", "チーム作業", "Excel", "Googleスプレッドシート", "Discord", "Slack", "Teams", "Windows", "Python"],
      catch: "Excelの締切を、Discordで自動通知。",
      text: "Excelやスプレッドシートで管理している作業の締切を、担当者にメンション付きでDiscordなどへ自動で知らせるWindowsアプリ。",
      about: "チーム制作で「締切を忘れてた！」をなくすために作った、締切の見張り役アプリです。\n" +
        "Excel（またはGoogleスプレッドシート）の作業リストを読み取って、締切が近い作業を担当者ごとにメンション付きで通知します。作業リストは画像にして送るので、ひと目で分かります。\n" +
        "【締切の◯日前に通知】\n" +
        "何日前から知らせるか（0〜60日）と、送る時刻・頻度を決めるだけ。あとはWindowsのタスクスケジューラが毎日自動で送ってくれます。アプリを閉じていても大丈夫（PCの電源は入れておいてください）。\n" +
        "【いろいろなチャットに対応】\n" +
        "Discord・Slack・Teams・Chatwork・Google Chat のWebhookに送れます。\n" +
        "【確認待ちはレビュアーへ】\n" +
        "進捗が「確認待ち」になった作業は、担当者ではなくレビュアーに知らせます。\n" +
        "【提出フォルダの見張り】\n" +
        "OneDrive・Teamsの同期フォルダや Google Drive のフォルダにファイルが提出されたら通知します。\n" +
        "【教官をいくつでも】\n" +
        "チームや個人ごとに「教官」を作って、管理画面から編集・削除・今すぐ実行ができます。ライト／ダークの切り替えや、起動時の自動アップデートつき。",
      image: "assets/img/apps/simekiri-key.webp",
      iconImage: "assets/img/apps/simekiri-icon.webp",
      shots: [
        "assets/img/apps/simekiri-settings.webp",
        "assets/img/apps/simekiri-manager.webp",
        "assets/img/apps/simekiri-features.webp",
      ],
      points: [
        { title: "自動で通知", text: "締切の◯日前から、決めた時刻に毎日お知らせ" },
        { title: "メンション付き", text: "担当者ごとに、作業リストの画像を添えて送る" },
        { title: "提出も見張る", text: "フォルダにファイルが置かれたら通知" },
      ],
      info: {
        requires: "Windows 10 / 11（64bit）。インストールに管理者権限が必要",
        lang: "日本語",
        price: "無料",
        engine: "Python / PyQt6",
        size: "約63MB（インストーラー）",
        release: "2026-02-25",
      },
      versions: [
        { platform: "windows", label: "最新版", version: "3.5", file: "https://github.com/RafuGH/SimekiriKyokan/releases/download/v3.5/SimekiriKyokan_Setup_v3.5.exe", fileName: "SimekiriKyokan_Setup_v3.5.exe", size: "63MB", date: "2026-10-04", note: "インストール後は、起動時に新しい版を自動でお知らせします" },
      ],
      updates: [
        { version: "3.5", date: "2026-10-04", title: "Googleの再認可と、提出フォルダの見張りを10分ごとに",
          notes: ["Googleの認可が切れたときや権限が足りないときに分かるように", "提出フォルダの見張りを10分ごとの定期チェックに変更"] },
        { version: "3.4", date: "2026-10-04", title: "タスク登録のあと管理画面が開けない問題を修正" },
        { version: "3.3", date: "2026-10-04", title: "終了日が過去のときのエラーを事前にお知らせ",
          notes: ["終了日が過去のときのタスク登録エラーを、登録の前に見つけるように", "管理者側で登録に失敗したときはダイアログで表示"] },
        { version: "3.2", date: "2026-10-03", title: "Driveから選ぶときと管理画面の不具合を修正",
          notes: ["Driveから選べないことがある問題と、管理画面が落ちる問題を修正", "マニュアルをウィンドウで表示するように統一"] },
        { version: "3.1", date: "2026-09-26", title: "「?」ボタンで説明書の該当ページを表示",
          notes: ["各項目の「?」で説明書の該当ページを画像で表示", "説明書をv3.0の機能に合わせて更新", "メンションの＋／－ボタンの文字が出ない問題と、管理画面のボタンが切れる問題を修正"] },
      ],
      howtoTitle: "使い方",
      howto: [
        "「ダウンロード」を押して SimekiriKyokan_Setup_v3.5.exe を保存し、実行してインストール",
        "「WindowsによってPCが保護されました」と出たら「詳細情報」→「実行」",
        "スタートメニューの「締切教官」を起動して、専用のExcel（作業リスト）を作る",
        "通知先のWebhook URLと「何日前から知らせるか」を入れて「新規作成」で登録",
        "くわしくは画面右上の「マニュアル」か、各項目の「?」ボタンで",
      ],
      developer: "Rafixel",
      links: [
        { label: "説明書（PDF）", url: "https://github.com/RafuGH/SimekiriKyokan/blob/main/assets/SimekiriKyokan_Manual.pdf" },
        { label: "GitHub のリリース（すべての版）", url: "https://github.com/RafuGH/SimekiriKyokan/releases" },
      ],
    },
  ],

  works: [
    {
      id: "clear-xp", developer: "Rafixel", series: "第一弾", cat: "データパック", edition: "Java版",
      title: "Clear_XP", icon: "datapack", color: "#2fa84f",
      text: "XPにほんの少しでも触れると、インベントリのアイテムが全部消える。XPから逃げろ！",
      about: "XPから逃げろ！！！\n" +
        "XPにほんの少しでも触れた瞬間、インベントリのアイテムはすべて消されます。このデータパックを入れると、XPはレベル1にギリギリならないくらいの所で止まります。\n" +
        "個人的に、killされるよりclearされる方がかなりメンタルにくるので、今回はclearにしました。いいね\n" +
        "【ちょっぴり楽しく遊べるモード】\n" +
        "`/function death:1death` と入力すると、デスゲームモードが始まります。始まってから30秒の間にXPを取るとkillされ、すべてのプレイヤーにエンチャントビンが3個配られる、恐怖のデスゲームです。",
      image: "", iconImage: "assets/img/works/clear-xp.webp",
      pv: "https://youtu.be/BHGJ7f7yhqk", pvLabel: "使用した動画",
      pvNote: "2022年10月19日に投稿した動画で使ったデータパックです",
      versions: [
        { label: "1.18.2〜1.20.6", file: "downloads/clear-xp/Clear_XP.zip", size: "9.7KB", date: "2022-10-19" },
      ],
      howto: [
        "ダウンロードした zip を解凍せずに、ワールドのフォルダ（.minecraft/saves/ワールドの名前）の中の datapacks に入れる",
        "ゲーム内で `/reload` を実行する（ワールドに入り直してもOK）",
        "チャットに [Clear_XP] のメッセージが出たら準備OK",
      ],
      discord: "https://discord.com/channels/911549273294925865/1168026049288863844",
    },
    {
      id: "bomb-animals", developer: "Rafixel", series: "第二弾", cat: "データパック", edition: "Java版",
      title: "Bomb_Animals", icon: "datapack", color: "#d4730b",
      text: "動物がスポーンしてから30秒たつと、その場で爆散する。スポーンエッグのレシピつき。",
      about: "半年以上ぶりに戻ってきた \"Bomb_Animals\"！ ver1.0のときよりも大幅にアップデートされてるぞ！\n" +
        "動物はスポーンしてから30秒たつと、その場で爆散します。（前回に引き続き、爆散する瞬間に一匹ずつ許可をもらってるからな！）\n" +
        "【超楽しい最高の要素たち】\n" +
        "入れると、動物のスポーンエッグを作るレシピが追加されます。うまくタイミングを合わせれば、ほかのプレイヤーにドッキリを仕掛けられるかも！ レシピは zip の中の「レシピ一覧」フォルダに画像で入っています。\n" +
        "※ロバ・ラバ・ヤマネコ・ヤギ・ラマ・イカ・ヒカリイカ・コウモリ・ウーパールーパーのレシピはありません。\n" +
        "※1.19以降に追加された動物（カエルなど）は爆発しません。",
      image: "", iconImage: "assets/img/works/bomb-animals.webp",
      pv: "https://youtu.be/bZliv1P1ghg", pvLabel: "使用した動画",
      pvNote: "2022年12月15日に投稿した動画で使ったデータパックです（動画で使ったのは ver1.0）",
      versions: [
        { label: "1.18〜1.20.4", version: "2.0", file: "downloads/bomb-animals/Bomb_Animals_v2.0.zip", size: "181KB", date: "2023-09-09" },
      ],
      updates: [
        {
          version: "2.0", date: "2023-09-09",
          title: "動物ごとに、スポーンから30秒で爆散するように",
          notes: [
            "動物がスポーンしてから、それぞれ30秒たつと爆散するように変更（前は30秒たつと、すべての動物が同時に爆散していた）",
            "爆散したあとに、動物の死骸が飛び散るのを修正",
          ],
        },
        { version: "1.0", date: "2022-12-15", title: "最初の版（動画で使ったもの）" },
      ],
      howto: [
        "ダウンロードした zip を解凍せずに、ワールドのフォルダ（.minecraft/saves/ワールドの名前）の中の datapacks に入れる",
        "ゲーム内で `/reload` を実行する（ワールドに入り直してもOK）",
        "チャットに「導入に成功しました」と出たら準備OK",
      ],
      discord: "https://discord.com/channels/911549273294925865/1168026049288863844",
    },
    {
      id: "lost-ozon", developer: "Rafixel", series: "第三弾", cat: "データパック", edition: "Java版",
      title: "Lost_Ozon", icon: "datapack", color: "#7a44c9",
      text: "オゾン層が消えて、外に出るだけでダメージを受ける。頭の上にブロックがあれば安全。",
      about: "地球のオゾン層が消えてしまった！\n" +
        "直接ふりそそぐ紫外線に注意しよう。空の下にいると、毒と衰弱でどんどんダメージを受けます。ちなみに、頭の上にブロックがあれば紫外線はすべて防がれます。\n" +
        "※入れると、作物や草が育つ速さ（randomTickSpeed）が 1 になります。元に戻すときは `/gamerule randomTickSpeed 3`",
      image: "", iconImage: "assets/img/works/lost-ozon.webp",
      pv: "", pvLabel: "使用した動画",
      pvNote: "2022年12月23日に撮影した動画で使ったデータパックです（動画はお蔵入り）",
      versions: [
        { label: "1.18.2〜1.20.6", version: "1.0", file: "downloads/lost-ozon/Lost_Ozon_v1.0.zip", size: "11.4KB", date: "2023-09-09" },
      ],
      howto: [
        "ダウンロードした zip を解凍せずに、ワールドのフォルダ（.minecraft/saves/ワールドの名前）の中の datapacks に入れる",
        "ゲーム内で `/reload` を実行する（ワールドに入り直してもOK）",
        "チャットに「導入に成功しました」と出たら準備OK",
      ],
      discord: "https://discord.com/channels/911549273294925865/1168026049288863844",
    },
  ],

  /*
   * Minecraft（Java版）のバージョンの一覧（古い順）。versions の label に "1.18.2〜1.20.6" のような範囲を書くと、ここから選ばれる
   * 新しいバージョンが出たら後ろに足す
   */
  mcVersions: [
    "1.13", "1.13.1", "1.13.2",
    "1.14", "1.14.1", "1.14.2", "1.14.3", "1.14.4",
    "1.15", "1.15.1", "1.15.2",
    "1.16", "1.16.1", "1.16.2", "1.16.3", "1.16.4", "1.16.5",
    "1.17", "1.17.1",
    "1.18", "1.18.1", "1.18.2",
    "1.19", "1.19.1", "1.19.2", "1.19.3", "1.19.4",
    "1.20", "1.20.1", "1.20.2", "1.20.3", "1.20.4", "1.20.5", "1.20.6",
    "1.21", "1.21.1", "1.21.2", "1.21.3", "1.21.4", "1.21.5", "1.21.6", "1.21.7", "1.21.8", "1.21.9", "1.21.10", "1.21.11",
  ],

  /* SNS（フッターとトップのアイコンに出ます） */
  sns: [
    { key: "youtube", name: "YouTube", handle: "@Rafu_",            url: "https://www.youtube.com/@Rafu_",          color: "#ff0033" },
    { key: "twitch",  name: "Twitch",  handle: "rafu_2",            url: "https://www.twitch.tv/rafu_2",            color: "#9146ff" },
    { key: "tiktok",  name: "TikTok",  handle: "@rafu_gs",          url: "https://www.tiktok.com/@rafu_gs",         color: "#fe2c55" },
    { key: "x",       name: "X",       handle: "@Rafu121",          url: "https://x.com/Rafu121",                   color: "#e7e9ea" },
    { key: "discord", name: "Discord", handle: "RafuDiscordServer", url: "https://discord.com/invite/wyUbqVpvfe",    color: "#5865f2" },
  ],

  discord: "https://discord.com/invite/wyUbqVpvfe",
  youtube: "https://www.youtube.com/@Rafu_",
};
