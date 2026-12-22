export interface CandidatePlatformItem {
  key?: string;
  text: string;
}

export interface ElectionCandidate {
  ballotNumber: number;
  ballotName: string;
  displayName: string;
  constituency: string;
  party?: string;
  avatarUrl: string;
  experiences: string[];
  achievements: string[];
  platforms: CandidatePlatformItem[];
  extraPledges?: string[];
  statementLines: string[];
  closingSignature?: string;
}

export interface CurrentElectionInfo {
  title: string;
  statusLabel: string;
  description: string;
  candidates: ElectionCandidate[];
}

export interface PollCandidateShare {
  name: string;
  percentage: number;
  avatarUrl: string;
  ballotNumber?: number;
  party?: string;
  isWinner?: boolean;
}

export interface InternalPollInfo {
  title: string;
  subtitle: string;
  note?: string;
  results: PollCandidateShare[];
}

export interface ElectionResultEntry {
  ballotNumber: number;
  name: string;
  party?: string;
  avatarUrl: string;
  percentage?: number;
  statusLabel: string;
  isWinner?: boolean;
}

export interface ElectionOutcomeInfo {
  title: string;
  subtitle: string;
  isTallied: boolean;
  entries: ElectionResultEntry[];
}

export const CANDIDATE_AVATARS = {
  gameagate: './assets/aistudio/Gameagate636934_66fa2114.jpg',
  snowySakura: './assets/aistudio/snowy_sakura_c96862a1.jpg',
  velo: './assets/aistudio/Velo_8b75f70d.png',
  wujimjin: './assets/aistudio/Wujimjin_3f6578b4.png',
} as const;

export const INTERNAL_POLL: InternalPollInfo = {
  title: '民調結果',
  subtitle: '斯和內參民調',
  results: [
    {
      name: 'GameAgate636934',
      percentage: 83,
      avatarUrl: CANDIDATE_AVATARS.gameagate,
      ballotNumber: 1,
    },
    {
      name: 'wujimjin',
      percentage: 17,
      avatarUrl: CANDIDATE_AVATARS.wujimjin,
      ballotNumber: 2,
    },
  ],
};

export const FIRST_PARLIAMENT_RESULT: ElectionOutcomeInfo = {
  title: '選舉結果',
  subtitle: '第一次中央議員民選',
  isTallied: true,
  entries: [
    {
      ballotNumber: 1,
      name: 'GameAgate636934',
      avatarUrl: CANDIDATE_AVATARS.gameagate,
      percentage: 73.7,
      statusLabel: '當選',
      isWinner: true,
    },
    {
      ballotNumber: 2,
      name: 'Wujimjin',
      avatarUrl: CANDIDATE_AVATARS.wujimjin,
      percentage: 26.3,
      statusLabel: '當選',
      isWinner: true,
    },
  ],
};

export const CURRENT_ELECTION: CurrentElectionInfo = {
  title: '第一次中央議員民選',
  statusLabel: '已結束・已開票',
  description:
    '斯和府首次中央民意代表直選，彙整各號次參選人之經歷、過往建設政績、核心政見與參選宣言，並公告正式選舉開票結果。',
  candidates: [
    {
      ballotNumber: 1,
      ballotName: 'Gameagate636934',
      displayName: 'Gameagate636934',
      constituency: '斯和',
      avatarUrl: CANDIDATE_AVATARS.gameagate,
      experiences: [
        '第三、四、五任斯和縣長',
        '數任斯和市長',
        '斯和地鐵負責人',
        '夜遊雜貨負責人',
        '高速公路管理處負責人',
        '上一屆議員',
        '亞太疾風 斯和傳奇 Game明皇',
        '斯和奇跡締造者',
        '神宮寺反抗蕾娜組織主謀',
        '蕾娜政府內閣戶部',
        'Lew的老公',
      ],
      achievements: [
        '斯和大橋',
        '斯和第一座商業大樓',
        '斯和市大部分道路鋪設',
        '斯和市小市集建設',
        '斯和市碼頭建設',
        '斯和市斯和車站（服鐵）建築設計',
        '斯和本線規劃',
        '服鐵岡佐站車站設計',
        '斯鐵橘線',
        '斯鐵淺藍線',
        '斯鐵紅線',
        '快樂島開發',
        '生態園區建設',
        '招了20多個縣民',
        '斯和市都市設計輔佐',
        '斯蘭公路設計',
        '斯蘭公路建設',
        '高速公路建設E3 E5',
        '西縱貫公路南延建設',
        '南斯和高架建設',
        '創立斯和住址系統',
        '減少斯和市區卡頓(增加20fps)',
        '設立留言板',
        '製作縣歌',
        '斯費公路規劃',
        '建設八千代分倉庫',
        '建設斯和美術館',
        '創立斯和福利中心',
        '創立斯和居民公會',
        '改裝恥辱公園',
        '首次測試二級市長選舉',
        '斯和市斯和車站轉乘大廳設計',
        '推動往八鹿的公路 E11',
        '建設斯和斜塔 （第一座地標）',
        '推動守矢市開發案',
        '建設守矢大橋',
        '推動西部道路大開發',
        '地名分區實體化',
        '讓斯和成為第一大縣',
        '提出縣聽盔甲座想法',
        '製作斯和新手導覽',
        '確立斯和政治體制',
        '建設群玉閣',
        '招商建議（補助費）',
        '改建斯和高地成公園',
        '斯和加油站',
        '斯和增加田園政策',
        '守則修改輔佐/主導',
        '寧和本線（後改為玉垣本線）規劃',
        '新木市都市計畫',
        '南平市都市計畫',
        '清康市都市計畫',
        '芋宮市都市計畫',
        '柳川市都市計畫',
        '寧和市都市計畫',
        '金蘭市都市計畫',
        '協助道路法制定',
        '督促管層公布管理員選舉辦法',
        '服鐵新斯和車站設計',
        '服鐵南斯和車站設計',
        '設立斯和公款特別款制度',
        '定期發放斯和抽獎/禮物等有趣的活動',
        '主導斯和升格成府歡慶會計畫與執行',
        '製作斯和府官方網站',
        '任內通過表決提出成府案',
        '服鐵宇津、紀見站車站設計',
        '在斯和府，我們67',
      ],
      platforms: [
        { key: 'Speed', text: '審查道路法更利民，兼顧道路品質提升' },
        { key: 'Harmony', text: '與民眾直接對話' },
        { key: 'Iabor', text: '推動禁止強制勞動判決' },
        { key: 'Wealth', text: '重新審視金融法收稅問題與機器公共化，尋求更好的解決方案' },
        { key: 'Activity', text: '繼續活耀，不會人間蒸發' },
      ],
      statementLines: [
        '我不是種了一個夢想然後坐著等待收穫',
        '別只看到成就卻忽略了那些經過',
        '夠堅定夠努力大門自然會有人敲',
        '我想做的還有更多趁我還算年輕',
        '這就是我為什麼現在還在拼的原因',
        '我不想固步自封做個井底之蛙',
        '所以每個選擇都慎重精確到毫釐之差',
        '任重而道遠 我不是一人獨行',
        '有更多剛上路的還在打造夢的雛形',
      ],
    },
    {
      ballotNumber: 2,
      ballotName: 'Wujimjin',
      displayName: 'wujimjin',
      constituency: '斯和府',
      avatarUrl: CANDIDATE_AVATARS.wujimjin,
      experiences: ['三河市長'],
      achievements: ['獨自設計及建造三河的所有建築'],
      platforms: [
        { key: '1', text: '加速推動政黨法完善及施行' },
        { key: '2', text: '加速交通建設申請程序' },
        { key: '3', text: '推動公職人員不潛水運動' },
        { key: '4', text: '監督現有機器公共化使用' },
        { key: '5', text: '推動斯和府及其周邊縣的建設' },
      ],
      extraPledges: [
        '斯和府不能沒有我！',
        '全斯和府每人發放一個石頭，因為人人都有石頭，世界才會有希望。',
        '推動星期八制度，讓人民每週多一天放假。',
        '全面禁止方塊歧視，草方塊也是方塊，泥土也是泥土，憑什麼鑽石比較貴？',
        '成立斯和府國家級睡覺委員會，睡不著的人由政府負責叫醒。',
        '推動全民吃飯政策，讓每個人每天都能吃到飯，沒有飯的可以吃麵。',
        '將所有道路拓寬至無限大，讓人民永遠不會塞車，除非塞在別的地方。',
        '每年舉辦一次全府大型轉圈圈比賽，第一名可以獲得第二名的獎品。',
        '讓太陽每天準時升起，如有延誤，將要求太陽提出書面報告。',
        '成立斯和府失物招領中心，專門尋找那些不知道自己在找什麼的人。',
        '本人當選後，每天親自檢查自己的工作，確保自己有在工作。',
      ],
      statementLines: [],
      closingSignature: '我是議員參選人 wujimjin',
    },
  ],
};

export const GOVERNOR_ELECTION_POLL: InternalPollInfo = {
  title: '民調結果',
  subtitle: '第二屆斯和府知事',
  results: [
    {
      ballotNumber: 1,
      name: '蕾娜（Snowy_sakura）',
      party: '無黨籍',
      percentage: 20,
      avatarUrl: CANDIDATE_AVATARS.snowySakura,
    },
    {
      ballotNumber: 2,
      name: '源菌（wujimjin)',
      party: '自主黨',
      percentage: 60,
      avatarUrl: CANDIDATE_AVATARS.wujimjin,
    },
    {
      ballotNumber: 3,
      name: 'Velo',
      party: '自主黨',
      percentage: 20,
      avatarUrl: CANDIDATE_AVATARS.velo,
    },
  ],
};

export const GOVERNOR_ELECTION_RESULT: ElectionOutcomeInfo = {
  title: '開票結果',
  subtitle: '第二屆斯和府知事',
  isTallied: false,
  entries: [
    {
      ballotNumber: 1,
      name: '蕾娜（Snowy_sakura）',
      party: '無黨籍',
      avatarUrl: CANDIDATE_AVATARS.snowySakura,
      statusLabel: '未開票',
    },
    {
      ballotNumber: 2,
      name: '源菌（wujimjin)',
      party: '自主黨',
      avatarUrl: CANDIDATE_AVATARS.wujimjin,
      statusLabel: '未開票',
    },
    {
      ballotNumber: 3,
      name: 'Velo',
      party: '自主黨',
      avatarUrl: CANDIDATE_AVATARS.velo,
      statusLabel: '未開票',
    },
  ],
};

export interface VoteBatchStage {
  id: number;
  timeLabel: string;
  timestampMs: number;
  /** Keyed by candidate ballotNumber (1 = 蕾娜, 2 = 源菌, 3 = Velo) */
  deltas: Record<number, number>;
}

/** Total valid ballots for the 2nd Shiwa Governor election. */
export const GOVERNOR_TOTAL_VALID_VOTES = 12;

/**
 * Real-world UTC+8 staged news-broadcast vote counting schedule (2026-12-22).
 * Before each stage's timestampMs passes, votes remain locked and unrevealed.
 */
export const GOVERNOR_VOTE_STAGES: VoteBatchStage[] = [
  {
    id: 1,
    timeLabel: '23:01',
    timestampMs: Date.parse('2026-12-22T23:01:00+08:00'),
    deltas: { 1: 1, 3: 1 },
  },
  {
    id: 2,
    timeLabel: '23:02',
    timestampMs: Date.parse('2026-12-22T23:02:00+08:00'),
    deltas: { 1: 1, 2: 1 },
  },
  {
    id: 3,
    timeLabel: '23:03',
    timestampMs: Date.parse('2026-12-22T23:03:00+08:00'),
    deltas: { 1: 3 },
  },
  {
    id: 4,
    timeLabel: '23:04',
    timestampMs: Date.parse('2026-12-22T23:04:00+08:00'),
    deltas: { 1: 2 },
  },
  {
    id: 5,
    timeLabel: '23:05',
    timestampMs: Date.parse('2026-12-22T23:05:00+08:00'),
    deltas: { 1: 3 },
  },
];

export const GOVERNOR_ELECTION: CurrentElectionInfo = {
  title: '第二屆斯和府知事',
  statusLabel: '階段性開票',
  description:
    '斯和府第二屆知事選舉，彙整三位候選人之號次、黨籍、民調支持度、開票狀態與完整政見內容，供府民查閱比較。',
  candidates: [
    {
      ballotNumber: 1,
      ballotName: '蕾娜（Snowy_sakura）',
      displayName: '蕾娜（Snowy_sakura）',
      constituency: '斯和府',
      party: '無黨籍',
      avatarUrl: CANDIDATE_AVATARS.snowySakura,
      experiences: [],
      achievements: [],
      platforms: [
        { key: '金融', text: '公款制度、穩定財源、經濟循環、建設參與。' },
        {
          key: '交通',
          text: '優先改善交通、完成鐵路、地鐵翻修、跨縣市道路、技術官僚團隊。',
        },
        { key: '人才', text: '優先招募自願參與的縣民，必要時聘用外部人員。' },
        { key: '地方治理', text: '傾聽地方聲音、舉辦活動、活化既有建築。' },
      ],
      statementLines: [],
    },
    {
      ballotNumber: 2,
      ballotName: '源菌（wujimjin)',
      displayName: '源菌（wujimjin）',
      constituency: '斯和府',
      party: '自主黨',
      avatarUrl: CANDIDATE_AVATARS.wujimjin,
      experiences: [],
      achievements: [],
      platforms: [
        {
          key: '01',
          text: '升級生電工業，重新規劃設施選址，縮小斯和東西南北的發展差距。',
        },
        {
          key: '02',
          text: '舉辦地方活動、出版斯和介紹書籍，吸引更多人口與遊客。',
        },
        {
          key: '03',
          text: '在各地建設驛站，改善交通建設缺乏實際用途的問題。',
        },
        {
          key: '04',
          text: '協助各二級行政區首長制定地方發展政策，改善人口外流。',
        },
        {
          key: '05',
          text: '推動都市更新計畫，重新整理既有都市，改善過度快速發展所衍生的問題。',
        },
        {
          key: '06',
          text: '持續提出以大斯和及人民為核心的實務政策，為後續執政者奠定發展基礎。',
        },
      ],
      statementLines: [],
    },
    {
      ballotNumber: 3,
      ballotName: 'Velo',
      displayName: 'Velo',
      constituency: '斯和府',
      party: '自主黨',
      avatarUrl: CANDIDATE_AVATARS.velo,
      experiences: [],
      achievements: [],
      platforms: [
        {
          key: '01',
          text: '建立中央管理組織，由各省級首長共同參與決策、政策協調及資源分配。',
        },
        {
          key: '02',
          text: '在其他府市建設發電設施及相關工業，吸引人口與資源，縮小區域發展差距。',
        },
        {
          key: '03',
          text: '推動跨府市交流，透過聯合活動、合作建設及跨區域計畫促進地方合作。',
        },
        {
          key: '04',
          text: '調整財政預算分配，將部分大型建設計畫的資金轉移至地方，優先改善各省市的基礎建設。',
        },
      ],
      statementLines: [],
    },
  ],
};
