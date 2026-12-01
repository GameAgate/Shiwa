export type PromiseStatus =
  | 'done'
  | 'failed'
  | 'in_progress'
  | 'half_done'
  | 'uncertain';

export interface LeaderPromiseItem {
  id: string;
  order: number;
  title: string;
  status: PromiseStatus;
  category?: string;
}

export interface LeaderPromiseGroup {
  id: string;
  leaderName: string;
  roleLabel: string;
  items: LeaderPromiseItem[];
}

export const PROMISE_STATUS_META: Record<
  PromiseStatus,
  {
    label: string;
    shortMarker: string;
    textClass: string;
    borderClass: string;
    bgClass: string;
    barClass: string;
  }
> = {
  done: {
    label: '已達成',
    shortMarker: 'v',
    textClass: 'text-emerald-300',
    borderClass: 'border-emerald-400/30',
    bgClass: 'bg-emerald-950/35',
    barClass: 'bg-emerald-400',
  },
  in_progress: {
    label: '進行中',
    shortMarker: '進行中',
    textClass: 'text-sky-300',
    borderClass: 'border-sky-400/30',
    bgClass: 'bg-sky-950/35',
    barClass: 'bg-sky-400',
  },
  half_done: {
    label: '蓋到一半',
    shortMarker: '蓋到一半',
    textClass: 'text-amber-300',
    borderClass: 'border-amber-400/30',
    bgClass: 'bg-amber-950/35',
    barClass: 'bg-amber-400',
  },
  failed: {
    label: '未達成',
    shortMarker: 'x',
    textClass: 'text-rose-300',
    borderClass: 'border-rose-400/30',
    bgClass: 'bg-rose-950/35',
    barClass: 'bg-rose-400',
  },
  uncertain: {
    label: '無法確定',
    shortMarker: '無法確定',
    textClass: 'text-slate-300',
    borderClass: 'border-slate-400/25',
    bgClass: 'bg-slate-900/55',
    barClass: 'bg-slate-500',
  },
};

export const LEADER_PROMISES: LeaderPromiseGroup[] = [
  {
    id: 'subv3rt',
    leaderName: 'Subv3rt',
    roleLabel: '第 1～2 任斯和縣長・第 1 任斯和市長',
    items: [
      { id: 'sub-1', order: 1, title: '縣聽', status: 'done' },
      { id: 'sub-2', order: 2, title: '港口', status: 'uncertain' },
      { id: 'sub-3', order: 3, title: '酒館', status: 'done' },
      { id: 'sub-4', order: 4, title: '瞭望塔', status: 'done' },
      { id: 'sub-5', order: 5, title: '城門', status: 'failed' },
      { id: 'sub-6', order: 6, title: '競技場', status: 'in_progress' },
      { id: 'sub-7', order: 7, title: '道路更新', status: 'done' },
      { id: 'sub-8', order: 8, title: '斯和都市計畫', status: 'done' },
      { id: 'sub-9', order: 9, title: '傳送聽', status: 'done' },
      { id: 'sub-10', order: 10, title: '高速熔爐改建', status: 'done' },
      { id: 'sub-11', order: 11, title: '女巫塔建造', status: 'done' },
      { id: 'sub-12', order: 12, title: '系統商店開幕', status: 'done' },
      { id: 'sub-13', order: 13, title: '新鐵巨人塔', status: 'done' },
      { id: 'sub-14', order: 14, title: '火藥塔', status: 'done' },
      { id: 'sub-15', order: 15, title: '發展第二都市', status: 'done' },
      { id: 'sub-16', order: 16, title: '發展南斯和村', status: 'uncertain' },
    ],
  },
  {
    id: 'gameagate636934',
    leaderName: 'GameAgate636934',
    roleLabel: '第 3～5 任斯和縣長・數任斯和市長',
    items: [
      { id: 'game-1', order: 1, title: '斯和大橋', status: 'done' },
      { id: 'game-2', order: 2, title: '斯和第一座商業大樓', status: 'done' },
      { id: 'game-3', order: 3, title: '斯和市大部分道路鋪設', status: 'half_done' },
      { id: 'game-4', order: 4, title: '斯和市小市集建設', status: 'done' },
      { id: 'game-5', order: 5, title: '斯和市碼頭建設', status: 'done' },
      { id: 'game-6', order: 6, title: '斯和市斯和車站（服鐵）建築設計', status: 'done' },
      { id: 'game-7', order: 7, title: '斯和本線規劃', status: 'done' },
      { id: 'game-8', order: 8, title: '服鐵岡佐站車站設計', status: 'done' },
      { id: 'game-9', order: 9, title: '斯鐵橘線', status: 'uncertain' },
      { id: 'game-10', order: 10, title: '斯鐵淺藍線', status: 'uncertain' },
      { id: 'game-11', order: 11, title: '斯鐵紅線', status: 'uncertain' },
      { id: 'game-12', order: 12, title: '快樂島開發', status: 'done' },
      { id: 'game-13', order: 13, title: '生態園區建設', status: 'done' },
      { id: 'game-14', order: 14, title: '招了20多個縣民', status: 'done' },
      { id: 'game-15', order: 15, title: '斯和市都市設計輔佐', status: 'done' },
      { id: 'game-16', order: 16, title: '斯蘭公路設計', status: 'done' },
      { id: 'game-17', order: 17, title: '斯蘭公路建設', status: 'done' },
      { id: 'game-18', order: 18, title: '高速公路建設E3 E5', status: 'in_progress' },
      { id: 'game-19', order: 19, title: '西縱貫公路南延建設', status: 'done' },
      { id: 'game-20', order: 20, title: '南斯和高架建設', status: 'done' },
      { id: 'game-21', order: 21, title: '創立斯和住址系統', status: 'done' },
      { id: 'game-22', order: 22, title: '減少斯和市區卡頓(增加20fps)', status: 'done' },
      { id: 'game-23', order: 23, title: '設立留言板', status: 'done' },
      { id: 'game-24', order: 24, title: '製作縣歌', status: 'done' },
      { id: 'game-25', order: 25, title: '斯費公路規劃', status: 'done' },
      { id: 'game-26', order: 26, title: '建設八千代分倉庫', status: 'uncertain' },
      { id: 'game-27', order: 27, title: '建設斯和美術館', status: 'done' },
      { id: 'game-28', order: 28, title: '創立斯和福利中心', status: 'done' },
      { id: 'game-29', order: 29, title: '創立斯和居民公會', status: 'done' },
      { id: 'game-30', order: 30, title: '改裝恥辱公園', status: 'done' },
      { id: 'game-31', order: 31, title: '首次測試二級市長選舉', status: 'done' },
      { id: 'game-32', order: 32, title: '斯和市斯和車站轉乘大廳設計', status: 'done' },
      { id: 'game-33', order: 33, title: '推動往八鹿的公路 E11', status: 'uncertain' },
      { id: 'game-34', order: 34, title: '建設斯和斜塔 （第一座地標）', status: 'done' },
      { id: 'game-35', order: 35, title: '推動守矢市開發案', status: 'in_progress' },
      { id: 'game-36', order: 36, title: '建設守矢大橋', status: 'done' },
      { id: 'game-37', order: 37, title: '推動西部道路大開發', status: 'done' },
      { id: 'game-38', order: 38, title: '地名分區實體化', status: 'done' },
      { id: 'game-39', order: 39, title: '讓斯和成為第一大縣', status: 'done' },
      { id: 'game-40', order: 40, title: '提出縣聽盔甲座想法', status: 'done' },
      { id: 'game-41', order: 41, title: '製作斯和新手導覽', status: 'done' },
      { id: 'game-42', order: 42, title: '確立斯和政治體制', status: 'done' },
      { id: 'game-43', order: 43, title: '建設群玉閣', status: 'done' },
      { id: 'game-44', order: 44, title: '招商建議（補助費）', status: 'done' },
      { id: 'game-45', order: 45, title: '改建斯和高地成公園', status: 'done' },
      { id: 'game-46', order: 46, title: '斯和加油站', status: 'done' },
      { id: 'game-47', order: 47, title: '斯和增加田園政策', status: 'uncertain' },
      { id: 'game-48', order: 48, title: '守則修改輔佐/主導', status: 'done' },
      { id: 'game-49', order: 49, title: '寧和本線（後改為玉垣本線）規劃', status: 'done' },
      { id: 'game-50', order: 50, title: '新木市都市計畫', status: 'done' },
      { id: 'game-51', order: 51, title: '南平市都市計畫', status: 'done' },
      { id: 'game-52', order: 52, title: '清康市都市計畫', status: 'done' },
      { id: 'game-53', order: 53, title: '芋宮市都市計畫', status: 'done' },
      { id: 'game-54', order: 54, title: '柳川市都市計畫', status: 'done' },
      { id: 'game-55', order: 55, title: '寧和市都市計畫', status: 'done' },
      { id: 'game-56', order: 56, title: '金蘭市都市計畫', status: 'done' },
      { id: 'game-57', order: 57, title: '協助道路法制定', status: 'done' },
      { id: 'game-58', order: 58, title: '督促管層公布管理員選舉辦法', status: 'done' },
      { id: 'game-59', order: 59, title: '服鐵新斯和車站設計', status: 'done' },
      { id: 'game-60', order: 60, title: '服鐵南斯和車站設計', status: 'done' },
      { id: 'game-61', order: 61, title: '設立斯和公款特別款制度', status: 'done' },
      { id: 'game-62', order: 62, title: '定期發放斯和抽獎/禮物等有趣的活動', status: 'done' },
      { id: 'game-63', order: 63, title: '主導斯和升格成府歡慶會計畫與執行', status: 'done' },
      { id: 'game-64', order: 64, title: '製作斯和府官方網站', status: 'done' },
      { id: 'game-65', order: 65, title: '任內通過表決提出成府案', status: 'done' },
      { id: 'game-66', order: 66, title: '服鐵宇津、紀見站車站設計', status: 'done' },
      { id: 'game-67', order: 67, title: '在斯和府，我們67', status: 'done' },
    ],
  },
  {
    id: 'snowy_sakura',
    leaderName: 'Snowy_sakura',
    roleLabel: '第 6 任斯和縣長・第 1 任斯和府長',
    items: [
      {
        id: 'snowy-1',
        order: 1,
        category: '金融',
        title: '落實公款制度，讓縣內公共建設盡量由公款支付。',
        status: 'in_progress',
      },
      {
        id: 'snowy-2',
        order: 2,
        category: '金融',
        title: '開發穩定財源，將資金投入縣內經濟。',
        status: 'uncertain',
      },
      {
        id: 'snowy-3',
        order: 3,
        category: '金融',
        title: '讓縣內經濟循環活躍，提供機會讓自己人賺錢。',
        status: 'done',
      },
      {
        id: 'snowy-4',
        order: 4,
        category: '金融',
        title: '公告進行中的縣內建設，讓有意願的縣民參與幫忙並賺取公款。',
        status: 'uncertain',
      },
      {
        id: 'snowy-5',
        order: 5,
        category: '交通',
        title: '將交通視為首要問題，集中火力優先解決。',
        status: 'in_progress',
      },
      {
        id: 'snowy-6',
        order: 6,
        category: '交通',
        title: '繼續完成尚未完工的鐵路建設。',
        status: 'in_progress',
      },
      {
        id: 'snowy-7',
        order: 7,
        category: '交通',
        title: '針對現有搭乘體驗不佳、設計不佳的地鐵進行優化與翻修。',
        status: 'in_progress',
      },
      {
        id: 'snowy-8',
        order: 8,
        category: '交通',
        title: '規劃與改善跨縣市的聯外道路（如往晴砂、金蘭、都留、青野方向）。',
        status: 'in_progress',
      },
      {
        id: 'snowy-9',
        order: 9,
        category: '交通',
        title: '組建給薪的「技術官僚」班底來落實建設，避免單靠個人意願推動。',
        status: 'in_progress',
      },
      {
        id: 'snowy-10',
        order: 10,
        category: '人才',
        title: '因地方首長業務繁忙，會優先招募自願參與的縣民，無人選時才找外部人員。',
        status: 'uncertain',
      },
    ],
  },
];
