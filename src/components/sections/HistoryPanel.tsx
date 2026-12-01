import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { OFFICIALS_HISTORY } from '../../data/prefectureData';
import { HISTORICAL_ELECTIONS, HISTORY_TIMELINE } from '../../data/recordsData';
import { PromiseTrackerPanel } from './PromiseTrackerPanel';

interface HistoryPanelProps {
  activeSubId: string;
}

const MONTH_FILTERS = ['全部', '4月', '5月', '6月', '7月', '8月', '9月', '10月'];

export function HistoryPanel({ activeSubId }: HistoryPanelProps) {
  const [selectedMonth, setSelectedMonth] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredTimeline = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HISTORY_TIMELINE.filter((entry) => {
      if (selectedMonth !== '全部' && entry.month !== selectedMonth) {
        return false;
      }
      if (!q) return true;
      return (
        entry.date.toLowerCase().includes(q) ||
        entry.events.some((ev) => ev.toLowerCase().includes(q))
      );
    });
  }, [selectedMonth, searchQuery]);

  if (activeSubId === 'prefecture-history') {
    return (
      <div className="mt-8 space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg border border-indigo-300/15 bg-slate-950/65 p-1"
            role="group"
            aria-label="依月份篩選縣府歷史"
          >
            {MONTH_FILTERS.map((month) => {
              const active = selectedMonth === month;
              return (
                <button
                  key={month}
                  type="button"
                  onClick={() => setSelectedMonth(month)}
                  className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-blue-600/80 to-purple-600/80 text-white'
                      : 'text-slate-300/75 hover:text-white'
                  }`}
                >
                  {month}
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
              placeholder="搜尋日期、事件或人物"
              aria-label="搜尋縣府歷史事件"
              className="w-full rounded-lg border border-indigo-300/20 bg-[#050816]/85 py-2 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
            />
          </div>
        </div>

        {filteredTimeline.length === 0 ? (
          <div className="rounded-xl border border-indigo-300/15 bg-[#060919]/75 px-6 py-10 text-center text-sm text-slate-400">
            查無符合條件的歷史紀錄
          </div>
        ) : (
          <div className="rounded-xl border border-indigo-300/18 bg-[#060919]/80 p-5 md:p-7">
            <ol className="divide-y divide-indigo-300/10">
              {filteredTimeline.map((entry) => (
                <li
                  key={entry.date}
                  className="grid grid-cols-1 gap-2 py-4 first:pt-1 last:pb-1 sm:grid-cols-[120px_1fr] sm:gap-6"
                >
                  <div className="font-mono text-sm font-semibold text-blue-300 tabular-nums">
                    {entry.date}
                  </div>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-slate-200/95">
                    {entry.events.map((ev, idx) => (
                      <li key={idx}>{ev}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <div className="mt-5 border-t border-indigo-300/12 pt-4 text-xs text-slate-400">
              (其他正記載中)
            </div>
          </div>
        )}
      </div>
    );
  }

  if (activeSubId === 'historical-elections') {
    return (
      <div className="mt-8 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-indigo-300/15 pb-3">
          <h3 className="font-display text-xl font-semibold tracking-wider text-white">
            一級首長選舉紀錄 · 斯和縣長
          </h3>
          <span className="text-xs text-slate-400">
            第 2 任至第 6 任得票統計
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {HISTORICAL_ELECTIONS.map((election) => (
            <div
              key={`${election.office}-${election.term}`}
              className="flex flex-col rounded-xl border border-indigo-300/18 bg-[#060919]/80 p-6"
            >
              <div className="flex items-center justify-between border-b border-indigo-300/12 pb-3">
                <span className="font-display text-lg font-semibold tracking-wider text-white">
                  {election.term}
                </span>
                <span className="text-xs font-medium tracking-wider text-purple-300/90">
                  {election.office}
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {election.candidates.map((candidate) => (
                  <div key={candidate.name} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`truncate font-medium ${
                            candidate.isWinner ? 'text-white' : 'text-slate-300'
                          }`}
                        >
                          {candidate.name}
                        </span>
                        {candidate.isWinner && (
                          <span className="text-[11px] font-medium text-blue-300 shrink-0">
                            當選
                          </span>
                        )}
                      </div>
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums shrink-0 ${
                          candidate.isWinner ? 'text-blue-200' : 'text-slate-400'
                        }`}
                      >
                        {candidate.percentageLabel}
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-900/90">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          candidate.isWinner
                            ? 'bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500'
                            : 'bg-slate-600/70'
                        }`}
                        style={{ width: `${candidate.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeSubId === 'promise-tracker') {
    return <PromiseTrackerPanel />;
  }

  return (
    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {OFFICIALS_HISTORY.map((group) => (
        <div
          key={group.id}
          className="flex flex-col rounded-xl border border-indigo-300/18 bg-[#060919]/80 p-6"
        >
          <h3 className="font-display border-b border-indigo-300/15 pb-3 text-lg font-semibold tracking-wider text-white">
            {group.officeTitle}
          </h3>

          <div className="mt-4 space-y-5">
            {group.phases.map((phase, idx) => (
              <div key={phase.phaseLabel ?? idx}>
                {phase.phaseLabel && (
                  <p className="mb-2.5 text-xs font-medium tracking-wider text-purple-300/90">
                    {phase.phaseLabel}
                  </p>
                )}
                <ol className="space-y-2">
                  {phase.terms.map((item, termIdx) => (
                    <li
                      key={`${item.term}-${termIdx}`}
                      className="flex items-center justify-between gap-3 border-b border-indigo-300/8 pb-1.5 text-sm last:border-b-0 last:pb-0"
                    >
                      <span className="font-mono text-xs text-blue-300/80 tabular-nums shrink-0">
                        {item.term}
                      </span>
                      <span className="font-medium text-slate-100 truncate">
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
