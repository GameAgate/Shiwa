export type PortalSectionId =
  | 'home'
  | 'urban-planning'
  | 'history'
  | 'resident-affairs'
  | 'commercial-registration'
  | 'resident-rules'
  | 'prefecture-anthem'
  | 'entertainment'
  | 'transport'
  | 'election';

export interface SubSectionItem {
  id: string;
  label: string;
  description: string;
}

export interface CorePortalEntry {
  id: 'urban-planning' | 'history' | 'resident-affairs' | 'commercial-registration';
  title: string;
  englishTitle: string;
  summary: string;
  accentHue: 'blue' | 'indigo' | 'violet' | 'cyan';
  overviewParagraph: string;
  subSections: SubSectionItem[];
}

export const FLAG_IMAGE_URL = './assets/aistudio/image_41adf76b.png';
export const SEAL_IMAGE_URL = './assets/aistudio/_______1_-removebg-preview_09440ce4.png';

export const PORTAL_ENTRIES: CorePortalEntry[] = [
  {
    id: 'urban-planning',
    title: '都市規劃',
    englishTitle: 'Urban Planning',
    summary: '道路圖、高速公路圖、行政區劃、分區都市計畫等',
    accentHue: 'blue',
    overviewParagraph:
      '斯和府空間與交通規劃總覽，涵蓋府內幹道網絡、跨區高速路網、行政疆界劃分及各分區都市開發細則。',
    subSections: [
      {
        id: 'road-map',
        label: '道路圖',
        description: '查閱斯和府城區主要幹道、街廓巷道連接系統與地面交通動線。',
      },
      {
        id: 'highway-map',
        label: '高速公路圖',
        description: '瀏覽跨區高速聯絡道、交流道節點配置與幹線通行路網圖。',
      },
      {
        id: 'administrative-divisions',
        label: '行政區劃',
        description: '檢視斯和府轄下各行政區邊界、管轄範圍與區域配置基準。',
      },
      {
        id: 'zoning-plan',
        label: '分區都市計畫',
        description: '查閱住宅、商業、文教與公共設施用地之分區管制及發展藍圖。',
      },
    ],
  },
  {
    id: 'history',
    title: '府史',
    englishTitle: 'Prefecture History',
    summary: '歷任官員、縣府歷史、歷史選舉、畫大餅專區等',
    accentHue: 'violet',
    overviewParagraph:
      '記錄斯和府自建立以來的治理沿革、行政體制演變、歷任執政官員名錄典藏及首長政見承諾檢核。',
    subSections: [
      {
        id: 'former-officials',
        label: '歷任官員',
        description: '查閱歷屆府長任期名錄。',
      },
      {
        id: 'prefecture-history',
        label: '縣府歷史',
        description: '回顧斯和府建府始末、重大建設歷程與歷史轉折檔案。',
      },
      {
        id: 'historical-elections',
        label: '歷史選舉',
        description: '查閱歷屆斯和縣長一級首長選舉得票比例紀錄。',
      },
      {
        id: 'promise-tracker',
        label: '畫大餅專區',
        description: '盤點各首長任內或參選所承諾項目之實際達成與推進紀錄。',
      },
    ],
  },
  {
    id: 'resident-affairs',
    title: '居民事務',
    englishTitle: 'Resident Affairs',
    summary: '成員查看、本屆官員、居民住處查詢、公款申請等',
    accentHue: 'indigo',
    overviewParagraph:
      '整合斯和府居民名冊查驗、本屆中央與地方官員名錄、居住門牌位置查詢與公款建設申請，協助府內成員核對戶籍與政務資訊。',
    subSections: [
      {
        id: 'member-directory',
        label: '成員查看',
        description: '瀏覽已登錄之斯和府成員名冊與基本資料檢索。',
      },
      {
        id: 'current-officials',
        label: '本屆官員',
        description: '查閱本屆中央與地方各職位官員及附屬六部名錄。',
      },
      {
        id: 'residence-lookup',
        label: '居民住處查詢',
        description: '依成員名稱或分區位置查詢對應住宅座落、門牌與所屬區劃。',
      },
      {
        id: 'mansion-application',
        label: '公款申請',
        description: '填寫款項單位、申請項目與金額資料，產生清單供提交府知事審核。',
      },
    ],
  },
  {
    id: 'commercial-registration',
    title: '商業登記',
    englishTitle: 'Commercial Registration',
    summary: '商店一覽、申請開業等',
    accentHue: 'cyan',
    overviewParagraph:
      '斯和府商號與產業管理窗口，提供已核准商店名錄檢索與新設商號開業登記申請作業。',
    subSections: [
      {
        id: 'shop-directory',
        label: '商店一覽',
        description: '檢視府內已完成登記之合法商號、營業類別與店鋪所在座標。',
      },
      {
        id: 'business-application',
        label: '申請開業',
        description: '填寫商號設立資料並產生申請清單，供提交府長審核。',
      },
    ],
  },
];

export interface BulletinImageItem {
  order: number;
  src: string;
  alt: string;
}

export const BULLETIN_IMAGES: BulletinImageItem[] = [
  { order: 1, src: './assets/aistudio/1_0f078815.jpg', alt: '斯和府公告 第 1 則' },
  { order: 2, src: './assets/aistudio/2_494cccc7.jpg', alt: '斯和府公告 第 2 則' },
  { order: 3, src: './assets/aistudio/3_53b53b05.jpg', alt: '斯和府公告 第 3 則' },
  { order: 4, src: './assets/aistudio/4_47824f0f.jpg', alt: '斯和府公告 第 4 則' },
  { order: 5, src: './assets/aistudio/5_6c5822aa.jpg', alt: '斯和府公告 第 5 則' },
  { order: 6, src: './assets/aistudio/6_5cd963e9.jpg', alt: '斯和府公告 第 6 則' },
  { order: 7, src: './assets/aistudio/7_11aba671.jpg', alt: '斯和府公告 第 7 則' },
  { order: 8, src: './assets/aistudio/8_52c17f03.jpg', alt: '斯和府公告 第 8 則' },
  { order: 9, src: './assets/aistudio/9_d1475154.jpg', alt: '斯和府公告 第 9 則' },
  { order: 10, src: './assets/aistudio/10_ce938719.jpg', alt: '斯和府公告 第 10 則' },
  { order: 11, src: './assets/aistudio/11_55a871d5.jpg', alt: '斯和府公告 第 11 則' },
  { order: 12, src: './assets/aistudio/12_707b1da3.jpg', alt: '斯和府公告 第 12 則' },
  { order: 13, src: './assets/aistudio/13_2bb7339c.jpg', alt: '斯和府公告 第 13 則' },
  { order: 14, src: './assets/aistudio/14_3d061d60.jpg', alt: '斯和府公告 第 14 則' },
  { order: 15, src: './assets/aistudio/15_bc28b79f.jpg', alt: '斯和府公告 第 15 則' },
  { order: 16, src: './assets/aistudio/16_1a9b57f4.jpg', alt: '斯和府公告 第 16 則' },
  { order: 17, src: './assets/aistudio/17_4436e8c2.jpg', alt: '斯和府公告 第 17 則' },
  { order: 18, src: './assets/aistudio/18_6026027e.jpg', alt: '斯和府公告 第 18 則' },
  { order: 19, src: './assets/aistudio/19_c2b976e7.jpg', alt: '斯和府公告 第 19 則' },
  { order: 20, src: './assets/aistudio/20_8fffb1e8.jpg', alt: '斯和府公告 第 20 則' },
];
