import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  Navigation,
  Repeat,
  Route,
  Search,
  TrainFront,
  X,
} from 'lucide-react';
import {
  findMetroRoutes,
  getAllUniqueStations,
  METRO_NETWORK,
  PlannedRoute,
  RoutePreference,
} from '../data/metroData';

export function MetroRoutePlanner() {
  const allStations = useMemo(() => getAllUniqueStations(), []);
  const [startStation, setStartStation] = useState<string>('斯和');
  const [endStation, setEndStation] = useState<string>('天守');
  const [startFilter, setStartFilter] = useState<string>('');
  const [endFilter, setEndFilter] = useState<string>('');
  const [preference, setPreference] =
    useState<RoutePreference>('fewest-transfers');
  const [expandedSegments, setExpandedSegments] = useState<
    Record<string, boolean>
  >({});

  const filteredStartLines = useMemo(() => {
    const q = startFilter.trim().toLowerCase();
    return METRO_NETWORK.lines
      .map((line) => ({
        ...line,
        stations: q
          ? line.stations.filter((st) => st.toLowerCase().includes(q))
          : line.stations,
      }))
      .filter((line) => line.stations.length > 0);
  }, [startFilter]);

  const filteredEndLines = useMemo(() => {
    const q = endFilter.trim().toLowerCase();
    return METRO_NETWORK.lines
      .map((line) => ({
        ...line,
        stations: q
          ? line.stations.filter((st) => st.toLowerCase().includes(q))
          : line.stations,
      }))
      .filter((line) => line.stations.length > 0);
  }, [endFilter]);

  const routes: PlannedRoute[] = useMemo(() => {
    if (!startStation || !endStation || startStation === endStation) return [];
    return findMetroRoutes(startStation, endStation, preference);
  }, [startStation, endStation, preference]);

  const handleSwap = () => {
    setStartStation(endStation);
    setEndStation(startStation);
    const prevStartFilter = startFilter;
    setStartFilter(endFilter);
    setEndFilter(prevStartFilter);
  };

  const toggleSegmentExpand = (key: string) => {
    setExpandedSegments((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleStartFilterChange = (value: string) => {
    setStartFilter(value);
    const q = value.trim().toLowerCase();
    if (!q) return;
    const match = allStations.find((st) => st.toLowerCase().includes(q));
    if (match && !startStation.toLowerCase().includes(q)) {
      setStartStation(match);
    }
  };

  const handleEndFilterChange = (value: string) => {
    setEndFilter(value);
    const q = value.trim().toLowerCase();
    if (!q) return;
    const match = allStations.find((st) => st.toLowerCase().includes(q));
    if (match && !endStation.toLowerCase().includes(q)) {
      setEndStation(match);
    }
  };

  return (
    <div
      id="metro-route-planner"
      className="mt-10 border-t border-indigo-300/15 pt-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-indigo-300/15 pb-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-wider text-white">
            斯和地鐵路線規劃系統
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            支援依路線分類選單、關鍵字篩選站名、環狀線雙向路徑搜尋與預估乘車時間計算（每站約 2.5 分鐘，每次轉乘加 4 分鐘）。
          </p>
        </div>

        <a
          href="./shiwa-metro-planner.html"
          download="斯和地鐵路線規劃系統.html"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-indigo-300/25 bg-indigo-950/60 px-4 py-2 text-xs font-medium text-indigo-100 transition-colors hover:border-blue-400/55 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap shrink-0"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>下載單一 HTML 版</span>
        </a>
      </div>

      {/* Query Control Panel */}
      <div className="rounded-xl border border-indigo-300/18 bg-[#050816]/85 p-5 md:p-6">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-[1fr_auto_1fr]">
          {/* Origin Station */}
          <div className="space-y-2.5">
            <label
              htmlFor="metro-origin-select"
              className="block text-sm font-medium text-indigo-100"
            >
              起點站
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={startFilter}
                onChange={(e) => handleStartFilterChange(e.target.value)}
                placeholder="輸入關鍵字篩選起點站名…"
                aria-label="輸入關鍵字篩選起點站名"
                className="w-full rounded-lg border border-indigo-300/20 bg-[#04060E] py-2 pl-9 pr-8 text-xs text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
              />
              {startFilter && (
                <button
                  type="button"
                  onClick={() => setStartFilter('')}
                  aria-label="清除起點篩選"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
            <select
              id="metro-origin-select"
              value={startStation}
              onChange={(e) => setStartStation(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-indigo-300/25 bg-[#04060E] px-3.5 py-2 text-sm text-white focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
            >
              {filteredStartLines.length === 0 ? (
                <option value={startStation}>查無符合關鍵字之站名</option>
              ) : (
                filteredStartLines.map((line) => (
                  <optgroup key={`start-${line.uid}`} label={line.name}>
                    {line.stations.map((station) => (
                      <option
                        key={`start-${line.uid}-${station}`}
                        value={station}
                      >
                        {station}
                      </option>
                    ))}
                  </optgroup>
                ))
              )}
            </select>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center lg:pb-1">
            <button
              type="button"
              onClick={handleSwap}
              aria-label="起訖站互換"
              title="起訖站互換"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-indigo-300/30 bg-indigo-950/65 px-4 py-2 text-sm font-semibold text-indigo-100 transition-colors hover:border-blue-400/60 hover:bg-indigo-900/75 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
            >
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              <span className="lg:sr-only">起訖站互換 (⇄)</span>
            </button>
          </div>

          {/* Destination Station */}
          <div className="space-y-2.5">
            <label
              htmlFor="metro-dest-select"
              className="block text-sm font-medium text-indigo-100"
            >
              終點站
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={endFilter}
                onChange={(e) => handleEndFilterChange(e.target.value)}
                placeholder="輸入關鍵字篩選終點站名…"
                aria-label="輸入關鍵字篩選終點站名"
                className="w-full rounded-lg border border-indigo-300/20 bg-[#04060E] py-2 pl-9 pr-8 text-xs text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
              />
              {endFilter && (
                <button
                  type="button"
                  onClick={() => setEndFilter('')}
                  aria-label="清除終點篩選"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
            <select
              id="metro-dest-select"
              value={endStation}
              onChange={(e) => setEndStation(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-indigo-300/25 bg-[#04060E] px-3.5 py-2 text-sm text-white focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
            >
              {filteredEndLines.length === 0 ? (
                <option value={endStation}>查無符合關鍵字之站名</option>
              ) : (
                filteredEndLines.map((line) => (
                  <optgroup key={`end-${line.uid}`} label={line.name}>
                    {line.stations.map((station) => (
                      <option
                        key={`end-${line.uid}-${station}`}
                        value={station}
                      >
                        {station}
                      </option>
                    ))}
                  </optgroup>
                ))
              )}
            </select>
          </div>
        </div>

        {/* Preference Toggle */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-indigo-300/12 pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-slate-300">
              路線偏好設定：
            </span>
            <div
              className="inline-flex rounded-lg border border-indigo-300/20 bg-[#04060E]/90 p-1"
              role="group"
              aria-label="路徑規劃偏好設定"
            >
              <button
                type="button"
                onClick={() => setPreference('fewest-transfers')}
                aria-pressed={preference === 'fewest-transfers'}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  preference === 'fewest-transfers'
                    ? 'bg-indigo-600/80 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                最少轉乘次數
              </button>
              <button
                type="button"
                onClick={() => setPreference('shortest-stops')}
                aria-pressed={preference === 'shortest-stops'}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  preference === 'shortest-stops'
                    ? 'bg-indigo-600/80 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                最短搭乘站數
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-400">
            預估時間計算：每站約 2.5 分鐘，每次轉乘加 4 分鐘
          </p>
        </div>
      </div>

      {/* Results Area */}
      <div className="mt-6 space-y-5" aria-live="polite">
        {startStation === endStation ? (
          <div className="rounded-xl border border-indigo-300/18 bg-[#060919]/80 px-6 py-8 text-center">
            <TrainFront
              className="mx-auto h-7 w-7 text-blue-300/70"
              aria-hidden="true"
            />
            <p className="mt-3 text-sm font-medium text-slate-200">
              起點站與終點站皆為「{startStation}」，無需乘車。
            </p>
            <p className="mt-1 text-xs text-slate-400">
              請選擇不同的起點與終點站以查詢路線。
            </p>
          </div>
        ) : routes.length === 0 ? (
          <div className="rounded-xl border border-rose-400/30 bg-[#060919]/80 px-6 py-8 text-center">
            <p className="text-sm font-medium text-rose-200">
              找不到從「{startStation}」前往「{endStation}」的可行地鐵路線，請確認站名。
            </p>
          </div>
        ) : (
          routes.map((route, routeIdx) => {
            const isPrimary = routeIdx === 0;
            return (
              <div
                key={route.id}
                className={`rounded-xl border p-5 md:p-6 ${
                  isPrimary
                    ? 'border-blue-400/50 bg-[#070B1E]/95 shadow-[0_12px_40px_rgba(37,99,235,0.16)]'
                    : 'border-indigo-300/18 bg-[#050816]/85'
                }`}
              >
                {/* Route Summary Header */}
                <div className="flex flex-col gap-4 border-b border-indigo-300/15 pb-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span
                        className={`font-semibold tracking-wider ${
                          isPrimary ? 'text-blue-300' : 'text-indigo-300'
                        }`}
                      >
                        {route.label}
                      </span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="text-slate-300">
                        {startStation} → {endStation}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-200">
                      {route.segments.map((seg, segIdx) => (
                        <span
                          key={`${seg.lineUid}-${segIdx}`}
                          className="inline-flex items-center gap-1.5"
                        >
                          <span
                            className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: seg.lineColor }}
                            aria-hidden="true"
                          />
                          <span className="font-medium">{seg.lineName}</span>
                          {segIdx < route.segments.length - 1 && (
                            <span className="text-slate-500 mx-1">→</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Metrics (No Fare System) */}
                  <div className="grid grid-cols-3 gap-3 md:flex md:items-center md:gap-4">
                    <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/75 px-3.5 py-2">
                      <div className="flex items-center gap-1 text-[11px] text-slate-400">
                        <Route className="h-3 w-3" aria-hidden="true" />
                        <span>總經過站數</span>
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-bold text-white tabular-nums">
                        {route.totalStops} 站
                      </div>
                    </div>

                    <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/75 px-3.5 py-2">
                      <div className="flex items-center gap-1 text-[11px] text-slate-400">
                        <Repeat className="h-3 w-3" aria-hidden="true" />
                        <span>轉乘次數</span>
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-bold text-white tabular-nums">
                        {route.transferCount} 次
                      </div>
                    </div>

                    <div className="rounded-lg border border-indigo-300/12 bg-[#04060E]/75 px-3.5 py-2">
                      <div className="flex items-center gap-1 text-[11px] text-slate-400">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        <span>預估乘車時間</span>
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-bold text-blue-200 tabular-nums">
                        約 {route.estimatedMinutes} 分鐘
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detailed Boarding Steps */}
                <div className="mt-5 space-y-4">
                  {route.segments.map((seg, segIdx) => {
                    const segKey = `${route.id}-${segIdx}`;
                    const isExpanded = Boolean(expandedSegments[segKey]);
                    const isLastSegment = segIdx === route.segments.length - 1;

                    return (
                      <div
                        key={segKey}
                        className="rounded-lg border border-indigo-300/14 bg-[#04060E]/65 p-4"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-3">
                            <span
                              className="mt-1.5 inline-block h-3.5 w-3.5 rounded-full shrink-0 ring-2 ring-white/20"
                              style={{ backgroundColor: seg.lineColor }}
                              aria-hidden="true"
                            />
                            <div className="text-sm leading-relaxed text-slate-100">
                              <span>
                                從{' '}
                                <strong className="font-semibold text-white">
                                  【{seg.fromStation}】
                                </strong>{' '}
                                搭乘{' '}
                                <strong className="font-semibold text-white">
                                  【{seg.lineName}】
                                </strong>{' '}
                                往{' '}
                                <span className="text-blue-200 font-medium">
                                  【{seg.directionTerminus}】
                                </span>
                              </span>
                              <span className="mx-1.5 text-slate-400">→</span>
                              <span className="font-mono text-xs text-indigo-200 tabular-nums">
                                經過 {seg.stopsCount} 站
                              </span>
                              <span className="mx-1.5 text-slate-400">→</span>
                              {seg.transferAfter ? (
                                <span>
                                  於{' '}
                                  <strong className="font-semibold text-white">
                                    【{seg.transferAfter.atStation}】
                                  </strong>{' '}
                                  轉乘
                                  {seg.transferAfter.transferType ===
                                  'out_of_station' ? (
                                    <span className="text-amber-300">
                                      （站外轉乘
                                      {seg.transferAfter.toStation
                                        ? `步行至 ${seg.transferAfter.toStation}`
                                        : ''}
                                      ）
                                    </span>
                                  ) : (
                                    <span className="text-slate-300">
                                      （站內轉乘
                                      {seg.transferAfter.toStation
                                        ? `至 ${seg.transferAfter.toStation}`
                                        : ''}
                                      ）
                                    </span>
                                  )}{' '}
                                  <span className="inline-flex items-center gap-1 font-semibold text-white">
                                    <span
                                      className="inline-block h-2.5 w-2.5 rounded-full"
                                      style={{
                                        backgroundColor:
                                          seg.transferAfter.toLineColor,
                                      }}
                                      aria-hidden="true"
                                    />
                                    【{seg.transferAfter.toLineName}】
                                  </span>
                                </span>
                              ) : (
                                isLastSegment && (
                                  <span>
                                    抵達{' '}
                                    <strong className="font-semibold text-emerald-300">
                                      【{seg.toStation}】
                                    </strong>
                                  </span>
                                )
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleSegmentExpand(segKey)}
                            aria-expanded={isExpanded}
                            className="inline-flex min-h-[34px] items-center gap-1.5 self-start rounded-md border border-indigo-300/20 bg-indigo-950/45 px-3 py-1.5 text-xs font-medium text-indigo-200 transition-colors hover:border-blue-400/50 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <Navigation className="h-3 w-3" aria-hidden="true" />
                            <span>
                              {isExpanded
                                ? '收合沿途站名'
                                : `展開沿途站名 (${seg.stations.length} 站)`}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <ChevronDown
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </div>

                        {isExpanded && (
                          <div className="mt-3.5 border-t border-indigo-300/12 pt-3">
                            <div className="flex flex-wrap items-center gap-y-2 text-xs text-slate-300">
                              {seg.stations.map((st, idx) => (
                                <span
                                  key={`${segKey}-${st}-${idx}`}
                                  className="inline-flex items-center"
                                >
                                  <span
                                    className={
                                      idx === 0 || idx === seg.stations.length - 1
                                        ? 'font-semibold text-white'
                                        : 'text-slate-300'
                                    }
                                  >
                                    {st}
                                  </span>
                                  {idx < seg.stations.length - 1 && (
                                    <span
                                      className="mx-2 text-slate-500"
                                      aria-hidden="true"
                                    >
                                      →
                                    </span>
                                  )}
                                </span>
                              ))}
                            </div>
                            {seg.transferAfter?.note && (
                              <p className="mt-2 text-[11px] text-slate-400">
                                轉乘備註：{seg.transferAfter.note}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
