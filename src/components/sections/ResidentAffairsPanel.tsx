import { FormEvent, useMemo, useState } from 'react';
import { AlertTriangle, Check, Copy, Lock, Search } from 'lucide-react';
import {
  ADDRESS_REGULATIONS,
  CURRENT_OFFICES,
  HOUSEHOLD_REGISTRATIONS,
  POPULATION_METRICS,
  SEAT_ALLOCATIONS,
  SIX_MINISTRIES,
  UNREGISTERED_RESIDENTS,
} from '../../data/prefectureData';

interface ResidentAffairsPanelProps {
  activeSubId: string;
}

const GRANT_UNITS = [
  '府聽總款',
  '斯和市特別款',
  '守矢市特別款',
  '八千代市特別款',
  '坂本市特別款',
  '三河市特別款',
] as const;

const GRANT_ITEMS = ['道路建設', '建築建設', '鐵路建設', '其他'] as const;

interface MansionReceipt {
  gameId: string;
  units: string[];
  items: string[];
  summary: string;
  amount: number;
  isResident: boolean;
  pledgeNoEmbezzle: boolean;
  submittedAt: string;
}

export function ResidentAffairsPanel({ activeSubId }: ResidentAffairsPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // 公館申請 form state
  const [gameId, setGameId] = useState('');
  const [selectedUnits, setSelectedUnits] = useState<string[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [summaryText, setSummaryText] = useState('');
  const [amountInput, setAmountInput] = useState('');
  const [isResident, setIsResident] = useState(false);
  const [pledgeNoEmbezzle, setPledgeNoEmbezzle] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<MansionReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const toggleSelection = (list: string[], setList: (next: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const handleMansionSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsedAmount = Number(amountInput);
    if (!gameId.trim()) {
      setFormError('請填寫遊戲 ID。');
      return;
    }
    if (selectedUnits.length === 0) {
      setFormError('請至少勾選一項申請單位。');
      return;
    }
    if (selectedItems.length === 0) {
      setFormError('請至少勾選一項申請項目。');
      return;
    }
    if (!summaryText.trim()) {
      setFormError('請填寫簡述內容。');
      return;
    }
    if (!amountInput.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0 || parsedAmount > 100000) {
      setFormError('請填寫有效金額（1 至 100,000 維幣，單次最高 10 萬維幣）。');
      return;
    }
    if (!pledgeNoEmbezzle) {
      setFormError('請勾選「我答應拿到相應之金額後不會私吞」承諾。');
      return;
    }

    setFormError(null);
    setCopied(false);
    setReceipt({
      gameId: gameId.trim(),
      units: selectedUnits,
      items: selectedItems,
      summary: summaryText.trim(),
      amount: parsedAmount,
      isResident,
      pledgeNoEmbezzle,
      submittedAt: new Date().toLocaleString('zh-TW', { hour12: false }),
    });
  };

  const buildMansionCopyText = (data: MansionReceipt) =>
    [
      '【斯和府 公款申請清單】',
      `遊戲 ID：${data.gameId}`,
      `申請單位：${data.units.join('、')}`,
      `申請項目：${data.items.join('、')}`,
      `簡述內容：${data.summary}`,
      `申請金額：${data.amount.toLocaleString('zh-TW')} 維幣`,
      `是否為斯和府民：${data.isResident ? '是' : '否'}`,
      `不私吞承諾：${data.pledgeNoEmbezzle ? '已勾選同意（我答應拿到相應之金額後不會私吞）' : '未勾選'}`,
      `填表時間：${data.submittedAt}`,
      '※ 警語：須等待審核完畢才能給予，請將清單複製給府知事。',
    ].join('\n');

  const handleCopyReceipt = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(buildMansionCopyText(receipt));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const filteredDistricts = useMemo(() => {
    if (!normalizedQuery) return HOUSEHOLD_REGISTRATIONS;
    return HOUSEHOLD_REGISTRATIONS.map((group) => {
      const districtMatch = group.district.toLowerCase().includes(normalizedQuery);
      const matchedMembers = districtMatch
        ? group.members
        : group.members.filter((m) => m.toLowerCase().includes(normalizedQuery));
      return {
        ...group,
        members: matchedMembers,
      };
    }).filter(
      (group) =>
        group.district.toLowerCase().includes(normalizedQuery) || group.members.length > 0
    );
  }, [normalizedQuery]);

  const filteredUnregistered = useMemo(() => {
    if (!normalizedQuery) return UNREGISTERED_RESIDENTS;
    return UNREGISTERED_RESIDENTS.filter((m) => m.toLowerCase().includes(normalizedQuery));
  }, [normalizedQuery]);

  if (activeSubId === 'residence-lookup') {
    return (
      <div className="mt-8 space-y-6">
        <div className="flex flex-col items-center justify-center rounded-xl border border-indigo-300/18 bg-[#060919]/80 px-6 py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-300/20 bg-indigo-950/60 text-indigo-300">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="font-display mt-4 text-2xl font-semibold tracking-wider text-white">
            居民住處查詢
          </h2>
          <p className="mt-2 text-sm text-slate-300/85">未開放</p>
        </div>

        <div className="rounded-xl border border-indigo-300/18 bg-[#060919]/85 p-6 md:p-8">
          <h3 className="font-display border-b border-indigo-300/15 pb-3 text-lg font-semibold tracking-wider text-white">
            守則十二、住址規準
          </h3>
          <ol className="mt-5 space-y-4 text-sm leading-relaxed text-slate-200/90 md:text-base">
            {ADDRESS_REGULATIONS.map((rule, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="font-mono text-xs text-blue-300/85 tabular-nums pt-1 shrink-0">
                  {index + 1}.
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }

  if (activeSubId === 'mansion-application') {
    return (
      <div className="mt-8 space-y-6">
        <form
          onSubmit={handleMansionSubmit}
          className="rounded-xl border border-indigo-300/18 bg-[#060919]/85 p-6 md:p-8 space-y-6"
          noValidate
        >
          <div className="border-b border-indigo-300/15 pb-4">
            <h2 className="font-display text-2xl font-semibold tracking-wider text-white">
              公款申請表單
            </h2>
            <p className="mt-1.5 text-xs text-slate-400">
              填寫款項單位、建設項目與申請金額，送出後將產生申請清單供複製提交予府知事審核。
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label
                htmlFor="mansion-game-id"
                className="block text-sm font-medium text-indigo-100"
              >
                遊戲 ID
              </label>
              <input
                id="mansion-game-id"
                type="text"
                required
                value={gameId}
                onChange={(e) => setGameId(e.target.value)}
                placeholder="請輸入您的 Minecraft 遊戲 ID"
                className="mt-2 w-full rounded-lg border border-indigo-300/20 bg-[#04060E] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
              />
            </div>

            <div>
              <label
                htmlFor="mansion-amount"
                className="block text-sm font-medium text-indigo-100"
              >
                金額（單次最高 10 萬維幣）
              </label>
              <input
                id="mansion-amount"
                type="number"
                min={1}
                max={100000}
                step={1}
                required
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                placeholder="1 ~ 100000"
                className="mt-2 w-full rounded-lg border border-indigo-300/20 bg-[#04060E] px-4 py-2.5 font-mono text-sm text-white placeholder:font-sans placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 tabular-nums"
              />
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-indigo-100">
              申請單位（可複選）
            </span>
            <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GRANT_UNITS.map((unit) => {
                const checked = selectedUnits.includes(unit);
                return (
                  <label
                    key={unit}
                    className={`flex min-h-[46px] cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 transition-colors ${
                      checked
                        ? 'border-blue-400/55 bg-blue-950/35 text-white'
                        : 'border-indigo-300/18 bg-[#04060E]/75 text-slate-200 hover:border-blue-400/45'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSelection(selectedUnits, setSelectedUnits, unit)}
                      className="h-4 w-4 rounded border-indigo-300/40 bg-[#04060E] text-blue-500 focus:ring-indigo-400"
                    />
                    <span className="text-sm">{unit}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-indigo-100">
              申請項目（可複選）
            </span>
            <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {GRANT_ITEMS.map((item) => {
                const checked = selectedItems.includes(item);
                return (
                  <label
                    key={item}
                    className={`flex min-h-[46px] cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 transition-colors ${
                      checked
                        ? 'border-purple-400/55 bg-purple-950/35 text-white'
                        : 'border-indigo-300/18 bg-[#04060E]/75 text-slate-200 hover:border-purple-400/45'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSelection(selectedItems, setSelectedItems, item)}
                      className="h-4 w-4 rounded border-indigo-300/40 bg-[#04060E] text-purple-500 focus:ring-indigo-400"
                    />
                    <span className="text-sm">{item}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="mansion-summary"
              className="block text-sm font-medium text-indigo-100"
            >
              簡述內容
            </label>
            <textarea
              id="mansion-summary"
              required
              rows={3}
              value={summaryText}
              onChange={(e) => setSummaryText(e.target.value)}
              placeholder="請簡述建設地點、用途與預計施工項目"
              className="mt-2 w-full rounded-lg border border-indigo-300/20 bg-[#04060E] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-lg border border-indigo-300/18 bg-[#04060E]/75 px-4 py-3 transition-colors hover:border-blue-400/45">
              <input
                type="checkbox"
                checked={isResident}
                onChange={(e) => setIsResident(e.target.checked)}
                className="h-4 w-4 rounded border-indigo-300/40 bg-[#04060E] text-blue-500 focus:ring-indigo-400"
              />
              <span className="text-sm text-slate-200">是否為斯和府民</span>
            </label>

            <label className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-lg border border-indigo-300/18 bg-[#04060E]/75 px-4 py-3 transition-colors hover:border-purple-400/45">
              <input
                type="checkbox"
                checked={pledgeNoEmbezzle}
                onChange={(e) => setPledgeNoEmbezzle(e.target.checked)}
                className="h-4 w-4 rounded border-indigo-300/40 bg-[#04060E] text-purple-500 focus:ring-indigo-400"
              />
              <span className="text-sm text-slate-200">我答應拿到相應之金額後不會私吞</span>
            </label>
          </div>

          {formError && (
            <p className="text-sm text-rose-300" role="alert">
              {formError}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="submit"
              className="min-h-[44px] rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-semibold tracking-wider text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer whitespace-nowrap"
            >
              送出申請
            </button>
          </div>
        </form>

        {receipt && (
          <div
            className="rounded-xl border border-blue-400/45 bg-[#070B1D]/95 p-6 md:p-8 shadow-[0_16px_48px_rgba(37,99,235,0.20)]"
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-indigo-300/18 pb-4">
              <div>
                <p className="text-xs tracking-widest text-blue-300">公款申請清單統整</p>
                <h3 className="font-display mt-1 text-xl font-semibold tracking-wider text-white">
                  申請人：{receipt.gameId}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleCopyReceipt}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-indigo-300/30 bg-indigo-950/70 px-4 py-2 text-xs font-medium text-indigo-100 transition-colors hover:border-blue-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                    <span>已複製清單</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>複製清單給府知事</span>
                  </>
                )}
              </button>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3">
                <dt className="text-xs text-slate-400">遊戲 ID</dt>
                <dd className="mt-1 font-medium text-white">{receipt.gameId}</dd>
              </div>
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3">
                <dt className="text-xs text-slate-400">申請金額</dt>
                <dd className="mt-1 font-mono font-semibold text-blue-200 tabular-nums">
                  {receipt.amount.toLocaleString('zh-TW')} 維幣
                </dd>
              </div>
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3">
                <dt className="text-xs text-slate-400">申請單位</dt>
                <dd className="mt-1 font-medium text-white">{receipt.units.join('、')}</dd>
              </div>
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3">
                <dt className="text-xs text-slate-400">申請項目</dt>
                <dd className="mt-1 font-medium text-white">{receipt.items.join('、')}</dd>
              </div>
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3">
                <dt className="text-xs text-slate-400">是否為斯和府民</dt>
                <dd className="mt-1 font-medium text-white">
                  {receipt.isResident ? '是' : '否'}
                </dd>
              </div>
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3">
                <dt className="text-xs text-slate-400">不私吞承諾</dt>
                <dd className="mt-1 font-medium text-white">
                  {receipt.pledgeNoEmbezzle ? '是（承諾不會私吞）' : '否'}
                </dd>
              </div>
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3 sm:col-span-2">
                <dt className="text-xs text-slate-400">簡述內容</dt>
                <dd className="mt-1 whitespace-pre-wrap text-slate-100">{receipt.summary}</dd>
              </div>
            </dl>

            <div className="mt-5 flex items-start gap-3 rounded-lg border border-amber-400/35 bg-amber-950/35 px-4 py-3.5 text-sm text-amber-100">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <p className="font-medium leading-relaxed">
                警語：須等待審核完畢才能給予，請將清單複製給府知事
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-8">
      {/* Population Metrics Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {POPULATION_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-indigo-300/18 bg-[#060919]/80 px-4 py-4"
          >
            <div className="text-xs text-slate-400">{metric.label}</div>
            <div className="font-display mt-1.5 text-2xl font-bold text-white tabular-nums">
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜尋居民名稱或行政區（例如：斯和市、Snowy_sakura）"
          aria-label="搜尋居民名稱或行政區"
          className="w-full rounded-xl border border-indigo-300/20 bg-[#050816]/85 py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
        />
      </div>

      {/* Household Registration by District */}
      <div>
        <div className="mb-4 flex items-center justify-between border-b border-indigo-300/15 pb-3">
          <h3 className="font-display text-xl font-semibold tracking-wider text-white">
            斯和府戶籍登記
          </h3>
          <span className="text-xs text-slate-400 tabular-nums">
            共 {HOUSEHOLD_REGISTRATIONS.length} 個行政區
          </span>
        </div>

        {filteredDistricts.length === 0 ? (
          <div className="rounded-xl border border-indigo-300/15 bg-[#060919]/70 px-6 py-8 text-center text-sm text-slate-400">
            查無符合「{searchQuery}」的戶籍成員紀錄
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredDistricts.map((group) => (
              <div
                key={group.district}
                className="flex flex-col rounded-xl border border-indigo-300/16 bg-[#060919]/80 p-5"
              >
                <div className="flex items-center justify-between border-b border-indigo-300/12 pb-2.5">
                  <h4 className="font-display text-base font-semibold tracking-wider text-blue-200">
                    {group.district}
                  </h4>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {group.members.length} 人
                  </span>
                </div>

                {group.members.length === 0 ? (
                  <p className="mt-3 text-sm text-slate-500">—</p>
                ) : (
                  <ul className="mt-3 grid grid-cols-1 gap-1.5 text-sm text-slate-200">
                    {group.members.map((member) => (
                      <li key={member} className="truncate">
                        {member}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Unregistered Residents & Current Offices */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-indigo-300/16 bg-[#060919]/80 p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-indigo-300/12 pb-3">
            <h3 className="font-display text-lg font-semibold tracking-wider text-white">
              斯和府居住登記（無戶籍）
            </h3>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {filteredUnregistered.length} 人
            </span>
          </div>
          {filteredUnregistered.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">無符合項目</p>
          ) : (
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {filteredUnregistered.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-indigo-300/16 bg-[#060919]/80 p-6 lg:col-span-7">
          <h3 className="font-display border-b border-indigo-300/12 pb-3 text-lg font-semibold tracking-wider text-white">
            現任職務與席位配置
          </h3>

          <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {CURRENT_OFFICES.map((item) => (
              <div
                key={item.role}
                className="flex items-center justify-between gap-3 border-b border-indigo-300/8 pb-2 text-sm"
              >
                <dt className="text-slate-400">{item.role}</dt>
                <dd
                  className={`font-medium ${
                    item.holder === '空缺' ? 'text-slate-500' : 'text-indigo-100'
                  }`}
                >
                  {item.holder}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-indigo-300/15 pt-4 text-xs text-slate-300">
            {SEAT_ALLOCATIONS.map((seat) => (
              <div key={seat.label} className="flex items-center gap-2">
                <span className="text-slate-400">{seat.label}</span>
                <span className="font-mono font-semibold text-blue-300 tabular-nums">
                  {seat.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Six Ministries (Snowy_sakura Administration) */}
      <div className="rounded-xl border border-indigo-300/16 bg-[#060919]/80 p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-indigo-300/12 pb-3">
          <h3 className="font-display text-lg font-semibold tracking-wider text-white">
            六部（Snowy_sakura 上任後新制）
          </h3>
          <span className="text-xs text-slate-400">共 {SIX_MINISTRIES.length} 項職務</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SIX_MINISTRIES.map((ministry) => {
            const hasResponsibility = Boolean(ministry.responsibility);
            return (
              <div
                key={ministry.id}
                className="flex flex-col justify-between rounded-lg border border-indigo-300/14 bg-[#050816]/75 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-indigo-300/10 pb-2.5">
                    <h4 className="font-display text-base font-semibold tracking-wider text-blue-200">
                      {ministry.name}
                    </h4>
                    <span className="text-sm font-medium text-indigo-100">
                      {ministry.minister}
                    </span>
                  </div>
                  {hasResponsibility && (
                    <p className="mt-3 text-xs leading-relaxed text-slate-300/90">
                      {ministry.responsibility}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
