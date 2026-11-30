import { FormEvent, useMemo, useState } from 'react';
import { AlertTriangle, Check, Copy, MapPin, Search } from 'lucide-react';
import { SHOPS_DIRECTORY } from '../../data/prefectureData';

interface CommercialPanelProps {
  activeSubId: string;
}

interface ApplicationReceipt {
  companyName: string;
  applicantId: string;
  isLegalCompany: boolean;
  coordinates: string;
  products: string;
  applySubsidy: boolean;
  submittedAt: string;
}

export function CommercialPanel({ activeSubId }: CommercialPanelProps) {
  const [shopFilter, setShopFilter] = useState<'all' | 'player' | 'system'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Business Application Form State
  const [companyName, setCompanyName] = useState('');
  const [applicantId, setApplicantId] = useState('');
  const [isLegalCompany, setIsLegalCompany] = useState(false);
  const [coordinates, setCoordinates] = useState('');
  const [products, setProducts] = useState('');
  const [applySubsidy, setApplySubsidy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ApplicationReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const filteredShops = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SHOPS_DIRECTORY.filter((shop) => {
      const matchesType = shopFilter === 'all' || shop.type === shopFilter;
      if (!matchesType) return false;
      if (!q) return true;
      const haystack = [
        shop.name,
        shop.category ?? '',
        shop.manager ?? '',
        shop.description,
        ...shop.locations.map((l) => `${l.label ?? ''} ${l.coords}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [shopFilter, searchQuery]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !applicantId.trim() || !coordinates.trim() || !products.trim()) {
      setFormError('請完整填寫公司名稱、申請人遊戲 ID、設店座標與販賣內容。');
      return;
    }
    setFormError(null);
    setCopied(false);
    setReceipt({
      companyName: companyName.trim(),
      applicantId: applicantId.trim(),
      isLegalCompany,
      coordinates: coordinates.trim(),
      products: products.trim(),
      applySubsidy,
      submittedAt: new Date().toLocaleString('zh-TW', { hour12: false }),
    });
  };

  const buildCopyText = (data: ApplicationReceipt) =>
    [
      '【斯和府 商業登記開業申請清單】',
      `公司名稱：${data.companyName}`,
      `申請人遊戲 ID：${data.applicantId}`,
      `是否為合法申請之公司：${data.isLegalCompany ? '是' : '否'}`,
      `設店座標：${data.coordinates}`,
      `販賣內容：${data.products}`,
      `是否申請府開業補助10萬維幣：${data.applySubsidy ? '是（申請補助10萬維幣）' : '否'}`,
      `填表時間：${data.submittedAt}`,
      '※ 警語：須等待審核完畢才能進駐，請將清單複製給府知事。',
    ].join('\n');

  const handleCopyReceipt = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(buildCopyText(receipt));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (activeSubId === 'business-application') {
    return (
      <div className="mt-8 space-y-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-indigo-300/18 bg-[#060919]/85 p-6 md:p-8 space-y-6"
          noValidate
        >
          <div className="border-b border-indigo-300/15 pb-4">
            <h2 className="font-display text-2xl font-semibold tracking-wider text-white">
              申請開業表單
            </h2>
            <p className="mt-1.5 text-xs text-slate-400">
              填寫商號設立資料，送出後將產生申請明細清單供複製提交予府知事審核。
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <label
                htmlFor="company-name"
                className="block text-sm font-medium text-indigo-100"
              >
                公司名稱
              </label>
              <input
                id="company-name"
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="例如：星穹商行"
                className="mt-2 w-full rounded-lg border border-indigo-300/20 bg-[#04060E] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
              />
            </div>

            <div>
              <label
                htmlFor="applicant-id"
                className="block text-sm font-medium text-indigo-100"
              >
                申請人遊戲 ID
              </label>
              <input
                id="applicant-id"
                type="text"
                required
                value={applicantId}
                onChange={(e) => setApplicantId(e.target.value)}
                placeholder="例如：Gameagate636934"
                className="mt-2 w-full rounded-lg border border-indigo-300/20 bg-[#04060E] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
              />
            </div>

            <div>
              <label
                htmlFor="shop-coords"
                className="block text-sm font-medium text-indigo-100"
              >
                設店座標
              </label>
              <input
                id="shop-coords"
                type="text"
                required
                value={coordinates}
                onChange={(e) => setCoordinates(e.target.value)}
                placeholder="例如：-2100 70 2730"
                className="mt-2 w-full rounded-lg border border-indigo-300/20 bg-[#04060E] px-4 py-2.5 font-mono text-sm text-white placeholder:font-sans placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="shop-products"
              className="block text-sm font-medium text-indigo-100"
            >
              販賣內容
            </label>
            <textarea
              id="shop-products"
              required
              rows={3}
              value={products}
              onChange={(e) => setProducts(e.target.value)}
              placeholder="請簡述主要販售商品、服務項目或特殊材料"
              className="mt-2 w-full rounded-lg border border-indigo-300/20 bg-[#04060E] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-lg border border-indigo-300/18 bg-[#04060E]/75 px-4 py-3 transition-colors hover:border-blue-400/45">
              <input
                type="checkbox"
                checked={isLegalCompany}
                onChange={(e) => setIsLegalCompany(e.target.checked)}
                className="h-4 w-4 rounded border-indigo-300/40 bg-[#04060E] text-blue-500 focus:ring-indigo-400"
              />
              <span className="text-sm text-slate-200">是否為合法申請之公司</span>
            </label>

            <label className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-lg border border-indigo-300/18 bg-[#04060E]/75 px-4 py-3 transition-colors hover:border-purple-400/45">
              <input
                type="checkbox"
                checked={applySubsidy}
                onChange={(e) => setApplySubsidy(e.target.checked)}
                className="h-4 w-4 rounded border-indigo-300/40 bg-[#04060E] text-purple-500 focus:ring-indigo-400"
              />
              <span className="text-sm text-slate-200">是否申請府開業補助 10 萬維幣</span>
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

        {/* Submitted Receipt Summary Panel */}
        {receipt && (
          <div
            className="rounded-xl border border-blue-400/45 bg-[#070B1D]/95 p-6 md:p-8 shadow-[0_16px_48px_rgba(37,99,235,0.20)]"
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-indigo-300/18 pb-4">
              <div>
                <p className="text-xs tracking-widest text-blue-300">申請清單統整</p>
                <h3 className="font-display mt-1 text-xl font-semibold tracking-wider text-white">
                  {receipt.companyName}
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
                <dt className="text-xs text-slate-400">公司名稱</dt>
                <dd className="mt-1 font-medium text-white">{receipt.companyName}</dd>
              </div>
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3">
                <dt className="text-xs text-slate-400">申請人遊戲 ID</dt>
                <dd className="mt-1 font-medium text-white">{receipt.applicantId}</dd>
              </div>
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3">
                <dt className="text-xs text-slate-400">是否為合法申請之公司</dt>
                <dd className="mt-1 font-medium text-white">
                  {receipt.isLegalCompany ? '是' : '否'}
                </dd>
              </div>
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3">
                <dt className="text-xs text-slate-400">設店座標</dt>
                <dd className="mt-1 font-mono font-medium text-blue-200 tabular-nums">
                  {receipt.coordinates}
                </dd>
              </div>
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3 sm:col-span-2">
                <dt className="text-xs text-slate-400">是否申請府開業補助 10 萬維幣</dt>
                <dd className="mt-1 font-medium text-white">
                  {receipt.applySubsidy ? '是（申請補助 10 萬維幣）' : '否'}
                </dd>
              </div>
              <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/65 px-4 py-3 sm:col-span-2">
                <dt className="text-xs text-slate-400">販賣內容</dt>
                <dd className="mt-1 whitespace-pre-wrap text-slate-100">{receipt.products}</dd>
              </div>
            </dl>

            <div className="mt-5 flex items-start gap-3 rounded-lg border border-amber-400/35 bg-amber-950/35 px-4 py-3.5 text-sm text-amber-100">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <p className="font-medium leading-relaxed">
                警語：須等待審核完畢才能進駐，請將清單複製給府知事
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // shop-directory
  return (
    <div className="mt-8 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="inline-flex items-center gap-1 rounded-lg border border-indigo-300/15 bg-slate-950/65 p-1 self-start"
          role="group"
          aria-label="商店類型篩選"
        >
          {[
            { id: 'all', label: '全部商店' },
            { id: 'player', label: '民間商店' },
            { id: 'system', label: '系統商店' },
          ].map((tab) => {
            const active = shopFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setShopFilter(tab.id as 'all' | 'player' | 'system')}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-blue-600/80 to-purple-600/80 text-white'
                    : 'text-slate-300/75 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋商店、店長或商品"
            aria-label="搜尋商店、店長或商品"
            className="w-full rounded-lg border border-indigo-300/20 bg-[#050816]/85 py-2 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
          />
        </div>
      </div>

      {filteredShops.length === 0 ? (
        <div className="rounded-xl border border-indigo-300/15 bg-[#060919]/75 px-6 py-10 text-center text-sm text-slate-400">
          查無符合條件的商店資料
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredShops.map((shop) => (
            <article
              key={shop.id}
              className="flex flex-col justify-between rounded-xl border border-indigo-300/18 bg-[#060919]/80 p-5 md:p-6"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-indigo-300/12 pb-3">
                  <h3 className="font-display text-lg font-semibold tracking-wider text-white">
                    {shop.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-blue-300/85">
                    <span>{shop.type === 'system' ? '系統商店' : '民間商店'}</span>
                    {shop.category && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-indigo-200">{shop.category}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="mt-3.5 space-y-1.5 text-xs text-slate-300">
                  {shop.locations.map((loc, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-300/80" aria-hidden="true" />
                      {loc.label && <span className="text-slate-300">{loc.label}：</span>}
                      <span className="font-mono text-indigo-100 tabular-nums">{loc.coords}</span>
                    </div>
                  ))}
                  {shop.manager && (
                    <div className="pt-1 text-slate-300">
                      <span className="text-slate-400">店長：</span>
                      <span className="text-slate-100">{shop.manager}</span>
                    </div>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300/90">
                  {shop.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
