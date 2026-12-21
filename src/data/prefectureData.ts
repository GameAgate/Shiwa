export interface MapRegionItem {
  id: string;
  label: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  alt: string;
}

export const HIGHWAY_MAP: MapRegionItem = {
  id: 'highway',
  label: '維爾多 高速公路路網圖',
  subtitle: '2026.10.17 路網示意圖',
  imageUrl: './assets/aistudio/_____________7__4d0a1cdb.png',
  alt: '維爾多 高速公路路網圖',
};

export const ADMINISTRATIVE_REGIONS: MapRegionItem[] = [
  {
    id: 'sihe',
    label: '斯和府',
    imageUrl: './assets/aistudio/____c38b7f35.png',
    alt: '斯和府行政區劃圖',
  },
  {
    id: 'tsuru',
    label: '都留縣',
    imageUrl: './assets/aistudio/____2ae0a555.png',
    alt: '都留縣行政區劃圖',
  },
  {
    id: 'nanping',
    label: '南平縣',
    imageUrl: './assets/aistudio/____af2a97f4.png',
    alt: '南平縣行政區劃圖',
  },
  {
    id: 'southern-region',
    label: '南部地方',
    imageUrl: './assets/aistudio/_____293d68a5.png',
    alt: '南部地區行政區劃圖',
  },
];

export const ZONING_CITIES: MapRegionItem[] = [
  {
    id: 'sihe-city',
    label: '斯和市',
    subtitle: '第一大城',
    description: '歷史風情大城市',
    imageUrl: './assets/aistudio/____3ab2c78c.png',
    alt: '斯和市分區都市計畫圖',
  },
  {
    id: 'yachiyo-city',
    label: '八千代市',
    subtitle: '第二大城',
    description: '日式都市',
    imageUrl: './assets/aistudio/_____21502941.png',
    alt: '八千代市分區都市計畫圖',
  },
  {
    id: 'moriya-city',
    label: '守矢市',
    subtitle: '第五大城',
    description: '金融重鎮',
    imageUrl: './assets/aistudio/____e5ea5e88.png',
    alt: '守矢市分區都市計畫圖',
  },
  {
    id: 'mikawa-city',
    label: '三河市',
    subtitle: '第四大城',
    description: '江戶風都市',
    imageUrl: './assets/aistudio/____1a30ae56.png',
    alt: '三河市分區都市計畫圖',
  },
  {
    id: 'sakamoto-city',
    label: '坂本市',
    subtitle: '第三大城',
    description: '日式現代城市',
    imageUrl: './assets/aistudio/____e2f1fbb2.png',
    alt: '坂本市（坂本北）分區都市計畫圖',
  },
];

export interface OfficialTerm {
  term: string;
  name: string;
  note?: string;
}

export interface OfficialOfficeGroup {
  id: string;
  officeTitle: string;
  phases: {
    phaseLabel?: string;
    terms: OfficialTerm[];
  }[];
}

export const OFFICIALS_HISTORY: OfficialOfficeGroup[] = [
  {
    id: 'governor',
    officeTitle: '斯和縣知事 / 斯和府長',
    phases: [
      {
        phaseLabel: '斯和縣知事',
        terms: [
          { term: '第 1 任', name: 'Subv3rt' },
          { term: '第 2 任', name: 'Subv3rt' },
          { term: '第 3 任', name: 'Gameagate636934' },
          { term: '第 4 任', name: 'Gameagate636934' },
          { term: '第 5 任', name: 'Gameagate636934' },
          { term: '第 6 任', name: 'Snowy_sakura' },
        ],
      },
      {
        phaseLabel: '改制為斯和府',
        terms: [{ term: '第 1 任', name: 'Snowy_sakura' }],
      },
    ],
  },
  {
    id: 'sihe-mayor',
    officeTitle: '斯和市長',
    phases: [
      {
        terms: [
          { term: '第 1 任', name: 'Subv3rt' },
          { term: '第 2 任', name: 'Gameagate636934' },
          { term: '第 3 任', name: 'Gameagate636934' },
          { term: '第 4 任', name: 'KudoCloun' },
          { term: '第 5 任', name: 'Gameagate636934' },
          { term: '第 6 任', name: 'Gameagate636934' },
          { term: '第 7 任', name: 'Gameagate636934' },
        ],
      },
    ],
  },
  {
    id: 'yachiyo-mayor',
    officeTitle: '八千代市長',
    phases: [
      {
        terms: [
          { term: '第 1 任', name: 'memememememan' },
          { term: '第 2 任', name: '_phantomXX_' },
          { term: '第 3 任', name: '_phantomXX_' },
          { term: '第 4 任', name: '_phantomXX_' },
          { term: '第 5 任', name: '_phantomXX_' },
        ],
      },
    ],
  },
  {
    id: 'moriya-mayor',
    officeTitle: '守矢市長',
    phases: [
      {
        terms: [
          { term: '第 1 任', name: 'KudoCloun' },
          { term: '第 2 任', name: 'KudoCloun' },
          { term: '第 3 任', name: 'KudoCloun' },
        ],
      },
    ],
  },
  {
    id: 'mikawa-mayor',
    officeTitle: '三河市長',
    phases: [
      {
        terms: [
          { term: '第 1 任', name: 'Wujimjin' },
          { term: '第 2 任', name: 'Wujimjin' },
          { term: '第 3 任', name: 'Wujimjin' },
        ],
      },
    ],
  },
  {
    id: 'sakamoto-mayor',
    officeTitle: '坂本市長',
    phases: [
      {
        terms: [
          { term: '第 1 任', name: 'MMeteorM' },
          { term: '第 2 任', name: 'MMeteorM' },
        ],
      },
    ],
  },
];

export const POPULATION_METRICS = [
  { label: '總居民數', value: '46' },
  { label: '已登記府民數', value: '38' },
  { label: '流動人口(居民)', value: '3' },
  { label: '不活躍 (2026.09.18)', value: '14' },
  { label: '中央統計活躍人口', value: '8' },
];

export interface DistrictRoster {
  district: string;
  members: string[];
}

export const HOUSEHOLD_REGISTRATIONS: DistrictRoster[] = [
  {
    district: '斯和市',
    members: [
      'LinMo829 (暫時離開)',
      '.Soldheart638617',
      '.qiye2143',
      '.SomeHealer12063',
      'YTfoxytw',
      'memememememan',
      'LiaoHuri',
      'Dream34_gd',
      'QAQ0426',
      '.DaPao1231',
      'hjmypy',
      'WB920',
      'WistinMC',
      'REX_ROY',
      'KudoCloun',
      'Subv3rt',
      '.MoldyTick4130',
      'TengWilliam',
      'Yamre',
      'VELO1212',
      'derek9641',
      'George46542',
      'Peter422',
      'Astrid_Su',
    ],
  },
  {
    district: '三河市',
    members: ['wujimjin', '.Zfy716'],
  },
  {
    district: '守矢市',
    members: ['truyiyg'],
  },
  {
    district: '坂本市',
    members: ['MMeteorM', 'zzz_goerge'],
  },
  {
    district: '秋宮町',
    members: [],
  },
  {
    district: '南斯和村',
    members: [],
  },
  {
    district: '八千代市',
    members: ['_phantomXX_', 'Killernoob', 'Snowy_sakura', '.Phantomqq447'],
  },
  {
    district: '神宮寺町',
    members: ['.Yan080714'],
  },
  {
    district: '新川町',
    members: ['hihihhh668', 'shawn30819', '127jason2'],
  },
];

export const UNREGISTERED_RESIDENTS: string[] = [
  'Morriss',
  '.jackidstay',
  '知事球',
  'lew',
  '餅乾',
  '英國佬',
  'YUTIAN',
  'GameAgate636934',
  '.Gameagate5668(副帳)',
];

export const CENTRAL_OFFICIALS = [
  { role: '實習管理員', holders: ['_phantomXX_'] },
  { role: '玩家議員', holders: ['GameAgate636934', 'Wujimjin'] },
];

export const LOCAL_GOVERNOR = {
  role: '府知事',
  holder: 'Snowy_sakura',
};

export const LOCAL_MAYORS = [
  { role: '斯和市長', holder: 'Gameagate636934' },
  { role: '八千代市長', holder: '_phantomXX_' },
  { role: '守矢市長', holder: 'KudoCloun' },
  { role: '坂本市長', holder: 'MMeteorM' },
  { role: '三河市長', holder: 'Wujimjin' },
  { role: '新川町長', holder: 'hihihhh668' },
  { role: '神宮寺町長', holder: '.Yan080714' },
];

export const HONORARY_TITLES = [
  { role: '元老', holder: 'Subv3rt' },
  { role: '榮譽市民', holder: 'LinMo829' },
];

export const ADDRESS_REGULATIONS: string[] = [
  '目前執行範圍為府內所有「市」。',
  '規劃方式：根據主要道路劃分街區。將街區用數字進行編號。依照街區內建築物，從十二點鐘方向開始為 1，以順時針方式進行排列數字。若遇新建物，則從最後一個數字開始接下去。如遇大量建物產生，市長得以重新劃分。',
  '禁止自行添加門牌，違者政府（一級/二級）有權拆除。',
  '非「市」的二級行政區可自行訂定住址規則。',
];

export interface ShopEntry {
  id: string;
  name: string;
  category?: string;
  type: 'player' | 'system';
  locations: { label?: string; coords: string }[];
  manager?: string;
  description: string;
}

export const SHOPS_DIRECTORY: ShopEntry[] = [
  {
    id: 'night-travel',
    name: '夜遊雜貨',
    type: 'player',
    locations: [
      { label: '夜遊雜貨', coords: '-1919 68 2869' },
      { label: '夜遊雜貨 | 旗艦', coords: '-2195 80 2730' },
    ],
    manager: 'Game & 七夜',
    description:
      '是斯和府第二個成立的公司，以便宜的附魔書為名。有賣特殊建材、特殊物品與農產品，也有 67 旗幟。',
  },
  {
    id: 'thomas-shop',
    name: '湯瑪斯商店',
    category: '建材',
    type: 'system',
    locations: [{ coords: '-1926 75 2965' }],
    description: '系統商店。提供賣出、買入常見建材，位於斯和塔一樓。',
  },
  {
    id: 'bank',
    name: '銀行',
    category: '礦物',
    type: 'system',
    locations: [{ coords: '-1926 82 2965' }],
    description: '系統商店。提供賣出、買入常見礦物，位於斯和塔二樓。',
  },
  {
    id: 'mini-market',
    name: '小市集',
    type: 'player',
    locations: [{ coords: '-1964 65 2743' }],
    description:
      '斯和府都更時第二個建築（第一個為倉庫），物品隨機不定，目前賣頭顱或生怪蛋。',
  },
  {
    id: 'fries-shop',
    name: '薯條商店',
    category: '染料 / 模板',
    type: 'system',
    locations: [{ coords: '-2070 65 3737' }],
    description: '系統商店。提供染料/模板，位於交易所後方。',
  },
  {
    id: 'lawson-corp',
    name: '羅森公司',
    category: '生物與怪物掉落',
    type: 'system',
    locations: [{ coords: '-1926 75 2965' }],
    description: '系統商店。提供生物與怪物掉落，位於斯和塔 3/4 樓。',
  },
  {
    id: 'seven-folk',
    name: '七位民間商店',
    type: 'player',
    locations: [{ coords: '-2108 71 2737' }],
    manager: '阿莊',
    description: '販賣工具、裝備，和一些特殊物品如湯瑪斯的不明液體。',
  },
  {
    id: 'jade-chamber',
    name: '蒼月瀚海丹青閣(群玉閣)',
    type: 'player',
    locations: [{ coords: '-2467 195 2495' }],
    manager: '楓葉',
    description: '以原神的群玉閣為參考。',
  },
  {
    id: 'jiuhu-books',
    name: '久互書行',
    type: 'player',
    locations: [{ coords: '-2083 65 2722' }],
    manager: '大部分都沒有',
    description: '提供稀有、特殊的附魔書，CP 值高。',
  },
  {
    id: 'unhappy-shop',
    name: '不快活商店',
    type: 'player',
    locations: [{ coords: '-2104 70 2720' }],
    manager: '0807',
    description: '以 67 金蘋果聞名。有販售許多食物(和絲襪)。',
  },
  {
    id: 'cookie-stall',
    name: '餅乾的路邊小販',
    type: 'player',
    locations: [{ coords: '-2275 72 2744' }],
    manager: 'Game & 餅乾',
    description: '販售一些雜貨(如價值 1 億的府旗)。',
  },
  {
    id: 'tianxi-yalu',
    name: '天玺八鹿雜貨店',
    type: 'player',
    locations: [{ coords: '待定' }],
    manager: '狗羊',
    description: '販售許多稀有材料如蜂蠟等…。',
  },
  {
    id: 'turquoise-glow',
    name: '綠松石之輝',
    type: 'player',
    locations: [{ coords: '待定' }],
    manager: 'Sub',
    description: '提供極速馬、跳很高的馬。',
  },
  {
    id: 'axolotl-shop',
    name: '六角恐龍',
    type: 'player',
    locations: [{ coords: '-2195 80 2730' }],
    manager: 'QAQ0426',
    description: '提供數個品種的六角恐龍。',
  },
];

export interface MinistryItem {
  id: string;
  name: string;
  minister: string;
  responsibility: string;
}

export const SIX_MINISTRIES: MinistryItem[] = [
  {
    id: 'hubu',
    name: '戶部尚書',
    minister: 'Gameagate636934',
    responsibility: '負責清查與調查戶口、稅務財政',
  },
  {
    id: 'libu-rites',
    name: '禮部尚書',
    minister: 'wujimjin',
    responsibility: '負責對外事務、辦理活動',
  },
  {
    id: 'mishujian',
    name: '秘書監',
    minister: 'MMeteorM',
    responsibility: '',
  },
  {
    id: 'libu-civil',
    name: '吏部尚書',
    minister: 'Snowy_sakura',
    responsibility: '負責官員間的協調、協助處理糾紛',
  },
  {
    id: 'bingbu',
    name: '兵部尚書',
    minister: 'Snowy_sakura',
    responsibility: '',
  },
  {
    id: 'xingbu',
    name: '刑部尚書',
    minister: 'Snowy_sakura',
    responsibility: '',
  },
  {
    id: 'gongbu',
    name: '工部尚書',
    minister: 'Snowy_sakura',
    responsibility: '負責府內重要工程、公共建設',
  },
];

export const TRANSPORT_MAPS: MapRegionItem[] = [
  {
    id: 'shiwa-metro',
    label: '斯和地鐵圖',
    subtitle: '地鐵路網',
    imageUrl: './assets/aistudio/_____5b3778ea.png',
    alt: '斯和地鐵路網圖',
    description: '收錄斯和地鐵各條路線、轉乘站點與纜車支線配置。',
  },
  {
    id: 'station-list',
    label: '車站列表圖',
    subtitle: '各線車站總表',
    imageUrl: './assets/aistudio/_____abf40f34.png',
    alt: '斯和地鐵車站列表圖',
    description: '詳列斯岡線、三河線、斯和線與橫貫線各站屬性與所屬行政區。',
  },
  {
    id: 'server-railway',
    label: '服鐵圖',
    subtitle: 'credit: 製圖者 湯瑪斯',
    imageUrl: './assets/aistudio/____33b0454c.png',
    alt: '伺服器鐵道路網圖（製圖者：湯瑪斯）',
    description: 'credit: 製圖者 湯瑪斯。彙整跨區鐵路幹線、支線與聯外轉乘車站。',
  },
];

export interface ShowcaseImageItem {
  id: string;
  title: string;
  src: string;
}

export const SHOWCASE_GALLERY: ShowcaseImageItem[] = [
  {
    id: 'showcase-library',
    title: '斯和府聽',
    src: './assets/aistudio/14f2dbb7-6c7f-4e73-9510-f7aa28cbe100_415ed722.jpg',
  },
  {
    id: 'showcase-bridge-manor',
    title: '坂本黃金町',
    src: './assets/aistudio/2026-11-04_23.02.36_8db1cef7.png',
  },
  {
    id: 'showcase-shiwa-aerial',
    title: '斯和市全景',
    src: './assets/aistudio/image__1__cac090f8.png',
  },
  {
    id: 'showcase-modern-block',
    title: '坂本現代建築',
    src: './assets/aistudio/2026-11-16_00.55.51_8976a891.png',
  },
  {
    id: 'showcase-coin-plaza',
    title: '金融廣場',
    src: './assets/aistudio/2026-11-17_16.20.29_74d00500.png',
  },
  {
    id: 'showcase-skyline',
    title: '斯和市',
    src: './assets/aistudio/2026-09-06_21.41.20_82a08d89.png',
  },
  {
    id: 'showcase-intersection',
    title: '八千代十字路口',
    src: './assets/aistudio/2026-11-16_00.39.52_ab119467.png',
  },
  {
    id: 'showcase-brick-manor',
    title: 'OMG的家',
    src: './assets/aistudio/2026-11-16_00.50.14_ed32ebcb.png',
  },
  {
    id: 'showcase-mikawa-keep',
    title: '三河天守閣',
    src: './assets/aistudio/2026-11-16_00.37.58_5ce4a18e.png',
  },
  {
    id: 'showcase-central-square',
    title: '斯和港',
    src: './assets/aistudio/2026-09-01_00.25.41_d92607a4.png',
  },
  {
    id: 'showcase-fleet-harbor',
    title: '羅馬號',
    src: './assets/aistudio/2026-11-16_22.38.59_d1d8c95e.png',
  },
];
