// Order Up content.
//"shared" puzzles are translated into every language;"local" puzzles are written for each audience.
//"schedule" sets the daily order:"s0" = shared[0],"l1" = that language's local[1]. It loops when it runs out.
// Every item needs a distinct year.
window.TIMELINE = {
  schedule: ["s0","l0","s1","l1","s2","l2","s3"],
  shared: [
    {
      title: { en:"Inventions", ja:"発明", zh:"發明" },
      items: [
        { y: 1608, label: { en:"Telescope", ja:"望遠鏡", zh:"望遠鏡" } },
        { y: 1804, label: { en:"Steam locomotive", ja:"蒸気機関車", zh:"蒸汽火車頭" } },
        { y: 1876, label: { en:"Telephone", ja:"電話", zh:"電話" } },
        { y: 1903, label: { en:"First airplane flight", ja:"飛行機の初飛行", zh:"飛機首次飛行" } },
        { y: 1991, label: { en:"First website", ja:"世界初のウェブサイト", zh:"世界第一個網站" } },
        { y: 2007, label: { en:"First iPhone", ja:"初代iPhone", zh:"第一代 iPhone" } }
      ]
    },
    {
      title: { en:"Games & Tech", ja:"ゲーム＆テック", zh:"遊戲與科技" },
      items: [
        { y: 1972, label: { en:"Pong", ja:"ポン（PONG）", zh:"《Pong》" } },
        { y: 1989, label: { en:"Game Boy", ja:"ゲームボーイ", zh:"Game Boy" } },
        { y: 1994, label: { en:"PlayStation", ja:"初代プレイステーション", zh:"初代 PlayStation" } },
        { y: 1996, label: { en:"Pokémon Red & Green", ja:"ポケモン 赤・緑", zh:"寶可夢 紅／綠" } },
        { y: 2005, label: { en:"YouTube founded", ja:"YouTube 誕生", zh:"YouTube 成立" } },
        { y: 2017, label: { en:"Nintendo Switch", ja:"Nintendo Switch", zh:"Nintendo Switch" } }
      ]
    },
    {
      title: { en:"Space Race", ja:"宇宙開発", zh:"太空探索" },
      items: [
        { y: 1957, label: { en:"Sputnik 1 launched", ja:"スプートニク1号打ち上げ", zh:"史普尼克 1 號升空" } },
        { y: 1961, label: { en:"First human in space", ja:"人類初の宇宙飛行", zh:"人類首次上太空" } },
        { y: 1969, label: { en:"Moon landing", ja:"月面着陸", zh:"登陸月球" } },
        { y: 1990, label: { en:"Hubble Telescope launched", ja:"ハッブル宇宙望遠鏡打ち上げ", zh:"哈伯太空望遠鏡升空" } },
        { y: 1998, label: { en:"First ISS module launched", ja:"ISS最初のモジュール打ち上げ", zh:"國際太空站第一個艙段升空" } },
        { y: 2006, label: { en:"Pluto becomes a dwarf planet", ja:"冥王星が準惑星に", zh:"冥王星被改列為矮行星" } }
      ]
    },
    {
      title: { en:"Famous Buildings", ja:"有名な建物", zh:"知名建築" },
      items: [
        { y: 1889, label: { en:"Eiffel Tower", ja:"エッフェル塔", zh:"艾菲爾鐵塔" } },
        { y: 1931, label: { en:"Empire State Building", ja:"エンパイア・ステート・ビル", zh:"帝國大廈" } },
        { y: 1973, label: { en:"Sydney Opera House", ja:"シドニー・オペラハウス", zh:"雪梨歌劇院" } },
        { y: 2004, label: { en:"Taipei 101", ja:"台北101", zh:"台北 101" } },
        { y: 2010, label: { en:"Burj Khalifa", ja:"ブルジュ・ハリファ", zh:"杜拜塔（哈里發塔）" } },
        { y: 2012, label: { en:"Tokyo Skytree", ja:"東京スカイツリー", zh:"東京晴空塔" } }
      ]
    }
  ],
  local: {
    en: [
      {
        title:"Blockbuster Movies",
        items: [
          { y: 1977, label:"Star Wars" },
          { y: 1993, label:"Jurassic Park" },
          { y: 1997, label:"Titanic" },
          { y: 2001, label:"Harry Potter (first film)" },
          { y: 2009, label:"Avatar" },
          { y: 2013, label:"Frozen" }
        ]
      },
      {
        title:"Social Apps",
        items: [
          { y: 2003, label:"MySpace" },
          { y: 2004, label:"Facebook" },
          { y: 2006, label:"Twitter" },
          { y: 2010, label:"Instagram" },
          { y: 2011, label:"Snapchat" },
          { y: 2017, label:"TikTok (global launch)" }
        ]
      },
      {
        title:"Disney Animation",
        items: [
          { y: 1937, label:"Snow White" },
          { y: 1950, label:"Cinderella" },
          { y: 1989, label:"The Little Mermaid" },
          { y: 1994, label:"The Lion King" },
          { y: 2016, label:"Moana" },
          { y: 2021, label:"Encanto" }
        ]
      }
    ],
    ja: [
      {
        title:"アニメ放送開始",
        items: [
          { y: 1986, label:"ドラゴンボール" },
          { y: 1992, label:"美少女戦士セーラームーン" },
          { y: 1999, label:"ONE PIECE" },
          { y: 2002, label:"NARUTO -ナルト-" },
          { y: 2013, label:"進撃の巨人" },
          { y: 2019, label:"鬼滅の刃" }
        ]
      },
      {
        title:"日本の出来事",
        items: [
          { y: 1964, label:"東海道新幹線 開業" },
          { y: 1970, label:"大阪万博（1回目）" },
          { y: 1983, label:"東京ディズニーランド 開園" },
          { y: 1989, label:"平成スタート" },
          { y: 2012, label:"東京スカイツリー 開業" },
          { y: 2019, label:"令和スタート" }
        ]
      },
      {
        title:"宮崎駿監督の映画",
        items: [
          { y: 1984, label:"風の谷のナウシカ" },
          { y: 1988, label:"となりのトトロ" },
          { y: 1989, label:"魔女の宅急便" },
          { y: 1997, label:"もののけ姫" },
          { y: 2001, label:"千と千尋の神隠し" },
          { y: 2023, label:"君たちはどう生きるか" }
        ]
      }
    ],
    zh: [
      {
        title:"台灣大事記",
        items: [
          { y: 1962, label:"第一屆金馬獎" },
          { y: 1995, label:"全民健保開辦" },
          { y: 1996, label:"台北捷運木柵線通車" },
          { y: 1999, label:"九二一大地震" },
          { y: 2002, label:"悠遊卡開始使用" },
          { y: 2007, label:"台灣高鐵通車" }
        ]
      },
      {
        title:"華語流行經典",
        items: [
          { y: 1999, label:"五月天首張專輯" },
          { y: 2000, label:"周杰倫首張專輯《Jay》" },
          { y: 2003, label:"蔡依林《看我72變》" },
          { y: 2008, label:"電影《海角七號》" },
          { y: 2011, label:"電影《那些年，我們一起追的女孩》" },
          { y: 2015, label:"電影《我的少女時代》" }
        ]
      },
      {
        title:"手機與 App",
        items: [
          { y: 2000, label:"Nokia 3310" },
          { y: 2007, label:"第一代 iPhone" },
          { y: 2010, label:"Instagram" },
          { y: 2011, label:"LINE" },
          { y: 2016, label:"Pokémon GO" },
          { y: 2023, label:"Threads" }
        ]
      }
    ]
  }
};

// Returns today's puzzle for a language: { title, items: [{y, label}] } with plain strings.
window.getTimelinePuzzle = function (idx, lang) {
  const slot = DD.pick(TIMELINE.schedule, idx);
  const kind = slot[0];
  const k = Number(slot.slice(1));
  const raw = kind ==="s" ? TIMELINE.shared[k] : TIMELINE.local[lang][k];
  const str = (v) => (typeof v ==="object" ? v[lang] ?? v.en : v);
  return { title: str(raw.title), items: raw.items.map((it) => ({ y: it.y, label: str(it.label) })) };
};
