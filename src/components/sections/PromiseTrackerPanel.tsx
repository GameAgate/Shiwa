import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Hammer,
  HelpCircle,
  Search,
  XCircle,
} from 'lucide-react';
import {
  LEADER_PROMISES,
  LeaderPromiseItem,
  PROMISE_STATUS_META,
  PromiseStatus,
} from '../../data/promiseData';

type StatusFilterKey =
  | 'all'
  | 'done'
  | 'active'
  | 'failed'
  | 'uncertain';

const STATUS_FILTER_OPTIONS: { key: StatusFilterKey; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'done', label: '已達成 (v)' },
  { key: 'active', label: '進行中 / 蓋到一半' },
  { key: 'failed', label: '未達成 (x)' },
  { key: 'uncertain', label: '無法確定' },
];

function StatusIcon({ status }: { status: PromiseStatus }) {
  switch (status) {
    case 'done':
      return <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'in_progress':
      return <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'half_done':
      return <Hammer className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'failed':
      return <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'uncertain':
      return <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

function getLeaderStats(items: LeaderPromiseItem[]) {
  const total = items.length;
  const done = items.filter((i) => i.status === 'done').length;
  const inProgress = items.filter((i) => i.status === 'in_progress').length;
  const halfDone = items.filter((i) => i.status === 'half_done').length;
  const failed = items.filter((i) => i.status === 'failed').length;
  const uncertain = items.filter((i) => i.status === 'uncertain').length;
  const active = inProgress + halfDone;
  const doneRate = total > 0 ? Math.round((done / total) * 1000) / 10 : 0;

  return {
    total,
    done,
    inProgress,
    halfDone,
    active,
    failed,
    uncertain,
    doneRate,
  };
}

function PromiseRow({ item }: { item: LeaderPromiseItem }) {
  const meta = PROMISE_STATUS_META[item.status];
  const displayStatus =
    item.status === 'done'
      ? '已達成 · v'
      : item.status === 'failed'
        ? '未達成 · x'
        : meta.label;

  return (
    <li className="flex items-start justify-between gap-3 rounded-lg border border-indigo-300/12 bg-[#050816]/75 px-4 py-3 transition-colors hover:border-indigo-300/25">
      <div className="flex min-w-0 items-baseline gap-3">
        <span className="font-mono text-xs font-medium text-blue-300/80 tabular-nums shrink-0">
          {String(item.order).padStart(2, '0')}
        </span>
        <span className="text-sm leading-relaxed text-slate-100 break-words">
          {item.title}
        </span>
      </div>

      <span
        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${meta.borderClass} ${meta.bgClass} ${meta.textClass}`}
      >
        <StatusIcon status={item.status} />
        <span>{displayStatus}</span>
      </span>
    </li>
  );
}

export function PromiseTrackerPanel() {
  const [selectedLeaderId, setSelectedLeaderId] = useState<string>(
    LEADER_PROMISES[0].id
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilterKey>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeLeader = useMemo(
    () =>
      LEADER_PROMISES.find((g) => g.id === selectedLeaderId) ??
      LEADER_PROMISES[0],
    [selectedLeaderId]
  );

  const activeStats = useMemo(
    () => getLeaderStats(activeLeader.items),
    [activeLeader]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeLeader.items.filter((item) => {
      if (statusFilter === 'done' && item.status !== 'done') return false;
      if (
        statusFilter === 'active' &&
        item.status !== 'in_progress' &&
        item.status !== 'half_done'
      ) {
        return false;
      }
      if (statusFilter === 'failed' && item.status !== 'failed') return false;
      if (statusFilter === 'uncertain' && item.status !== 'uncertain') {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.category?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [activeLeader, statusFilter, searchQuery]);

  const categorizedGroups = useMemo(() => {
    const hasCategories = filteredItems.some((item) => Boolean(item.category));
    if (!hasCategories) return null;

    const order: string[] = [];
    const map = new Map<string, LeaderPromiseItem[]>();
    for (const item of filteredItems) {
      const cat = item.category ?? '其他';
      if (!map.has(cat)) {
        map.set(cat, []);
        order.push(cat);
      }
      map.get(cat)!.push(item);
    }
    return order.map((cat) => ({ category: cat, items: map.get(cat)! }));
  }, [filteredItems]);

  const filterCounts: Record<StatusFilterKey, number> = {
    all: activeStats.total,
    done: activeStats.done,
    active: activeStats.active,
    failed: activeStats.failed,
    uncertain: activeStats.uncertain,
  };

  return (
    <div className="mt-8 space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-indigo-300/15 pb-3">
        <h3 className="font-display text-xl font-semibold tracking-wider text-white">
          畫大餅專區 · 首長政見承諾檢核簿
        </h3>
        <span className="text-xs text-slate-400">
          檢視各任首長公開承諾項目之實際執行與完成狀態
        </span>
      </div>

      {/* Leader Selector Cards */}
      <div
        className="grid grid-cols-1 gap-3 md:grid-cols-3"
        role="tablist"
        aria-label="選擇檢核首長"
      >
        {LEADER_PROMISES.map((group) => {
          const stats = getLeaderStats(group.items);
          const isSelected = group.id === activeLeader.id;

          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setSelectedLeaderId(group.id);
                setStatusFilter('all');
                setSearchQuery('');
              }}
              className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                isSelected
                  ? 'border-blue-400/65 bg-gradient-to-br from-blue-950/75 via-indigo-950/70 to-purple-950/65 shadow-[0_8px_24px_rgba(59,130,246,0.18)]'
                  : 'border-indigo-300/18 bg-[#060919]/75 hover:border-indigo-300/35 hover:bg-indigo-950/35'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-lg font-semibold tracking-wide text-white">
                    {group.leaderName}
                  </span>
                  <span className="font-mono text-xs font-semibold text-emerald-300 tabular-nums shrink-0">
                    達成 {stats.done}/{stats.total}（{stats.doneRate}%）
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{group.roleLabel}</p>
              </div>

              <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-900/90 flex">
                {stats.done > 0 && (
                  <div
                    className="h-full bg-emerald-400"
                    style={{ width: `${(stats.done / stats.total) * 100}%` }}
                  />
                )}
                {stats.inProgress > 0 && (
                  <div
                    className="h-full bg-sky-400"
                    style={{
                      width: `${(stats.inProgress / stats.total) * 100}%`,
                    }}
                  />
                )}
                {stats.halfDone > 0 && (
                  <div
                    className="h-full bg-amber-400"
                    style={{
                      width: `${(stats.halfDone / stats.total) * 100}%`,
                    }}
                  />
                )}
                {stats.failed > 0 && (
                  <div
                    className="h-full bg-rose-400"
                    style={{ width: `${(stats.failed / stats.total) * 100}%` }}
                  />
                )}
                {stats.uncertain > 0 && (
                  <div
                    className="h-full bg-slate-500"
                    style={{
                      width: `${(stats.uncertain / stats.total) * 100}%`,
                    }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Leader Summary & Breakdown */}
      <div className="rounded-xl border border-indigo-300/18 bg-[#060919]/80 p-5 md:p-6">
        <div className="flex flex-col gap-2 border-b border-indigo-300/12 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h4 className="font-display text-lg font-semibold tracking-wider text-white">
              {activeLeader.leaderName} 承諾履行統計
            </h4>
            <p className="mt-0.5 text-xs text-slate-400">
              {activeLeader.roleLabel}
            </p>
          </div>
          <div className="font-mono text-sm font-semibold text-blue-200 tabular-nums">
            已確認達成率 {activeStats.doneRate}%
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="rounded-lg border border-indigo-300/12 bg-[#050816]/70 px-3.5 py-2.5">
            <div className="text-[11px] text-slate-400">承諾總數</div>
            <div className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
              {activeStats.total}
            </div>
          </div>

          <div className="rounded-lg border border-emerald-400/20 bg-emerald-950/20 px-3.5 py-2.5">
            <div className="text-[11px] text-emerald-300/85">已達成 (v)</div>
            <div className="mt-1 font-mono text-xl font-semibold text-emerald-300 tabular-nums">
              {activeStats.done}
            </div>
          </div>

          <div className="rounded-lg border border-sky-400/20 bg-sky-950/20 px-3.5 py-2.5">
            <div className="text-[11px] text-sky-300/85">
              進行中 / 蓋到一半
            </div>
            <div className="mt-1 font-mono text-xl font-semibold text-sky-300 tabular-nums">
              {activeStats.active}
            </div>
          </div>

          <div className="rounded-lg border border-rose-400/20 bg-rose-950/20 px-3.5 py-2.5">
            <div className="text-[11px] text-rose-300/85">未達成 (x)</div>
            <div className="mt-1 font-mono text-xl font-semibold text-rose-300 tabular-nums">
              {activeStats.failed}
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 rounded-lg border border-slate-400/20 bg-slate-900/40 px-3.5 py-2.5">
            <div className="text-[11px] text-slate-300/85">無法確定</div>
            <div className="mt-1 font-mono text-xl font-semibold text-slate-200 tabular-nums">
              {activeStats.uncertain}
            </div>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg border border-indigo-300/15 bg-slate-950/65 p-1"
            role="group"
            aria-label="依履行狀態篩選承諾項目"
          >
            {STATUS_FILTER_OPTIONS.map((opt) => {
              const active = statusFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setStatusFilter(opt.key)}
                  className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    active
                      ? 'bg-gradient-to-r from-blue-600/80 to-purple-600/80 text-white'
                      : 'text-slate-300/75 hover:text-white'
                  }`}
                >
                  {opt.label}{' '}
                  <span className="font-mono opacity-80 tabular-nums">
                    ({filterCounts[opt.key]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋政見或建設關鍵字"
              aria-label="搜尋承諾項目"
              className="w-full rounded-lg border border-indigo-300/20 bg-[#050816]/85 py-2 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
            />
          </div>
        </div>

        {/* Promise Items List */}
        {filteredItems.length === 0 ? (
          <div className="mt-6 rounded-xl border border-indigo-300/15 bg-[#050816]/60 px-6 py-10 text-center text-sm text-slate-400">
            查無符合篩選條件的政見紀錄
          </div>
        ) : categorizedGroups ? (
          <div className="mt-6 space-y-6">
            {categorizedGroups.map((catGroup) => (
              <div key={catGroup.category} className="space-y-3">
                <div className="flex items-center justify-between border-b border-indigo-300/12 pb-2">
                  <h5 className="font-display text-sm font-semibold tracking-wider text-purple-200">
                    【{catGroup.category}】
                  </h5>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {catGroup.items.length} 項
                  </span>
                </div>
                <ol className="space-y-2.5">
                  {catGroup.items.map((item) => (
                    <PromiseRow key={item.id} item={item} />
                  ))}
                </ol>
              </div>
            ))}
          </div>
        ) : (
          <ol className="mt-6 grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {filteredItems.map((item) => (
              <PromiseRow key={item.id} item={item} />
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
