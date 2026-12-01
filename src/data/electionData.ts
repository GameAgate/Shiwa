export interface CandidatePlatformItem {
  key?: string;
  text: string;
}

export interface ElectionCandidate {
  ballotNumber: number;
  ballotName: string;
  displayName: string;
  constituency: string;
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
}

export interface InternalPollInfo {
  title: string;
  subtitle: string;
  results: PollCandidateShare[];
}

export const INTERNAL_POLL: InternalPollInfo = {
  title: '民調結果',
  subtitle: '斯和內參民調',
  results: [
    { name: 'GameAgate636934', percentage: 83 },
    { name: 'wujimjin', percentage: 17 },
  ],
};

export const CURRENT_ELECTION: CurrentElectionInfo = {
  title: '第一次中央議員民選',
  statusLabel: '準備進行的選舉',
  description:
    '斯和府首次中央民意代表直選，彙整各號次參選人之經歷、過往建設政績、核心政見與參選宣言，供府民查閱審視。',
  candidates: [
    {
      ballotNumber: 1,
      ballotName: 'Gameagate636934',
      displayName: 'Gameagate636934',
      constituency: '斯和',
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
