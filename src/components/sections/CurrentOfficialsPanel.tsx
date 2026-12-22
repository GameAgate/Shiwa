import {
  Award,
  Building2,
  Crown,
  Landmark,
  ScrollText,
  Shield,
  Sparkles,
} from 'lucide-react';
import {
  CENTRAL_OFFICIALS,
  HONORARY_TITLES,
  LOCAL_GOVERNOR,
  LOCAL_MAYORS,
  SIX_MINISTRIES,
} from '../../data/prefectureData';

const LEGEND_ITEMS = [
  { label: '管理員', colorClass: 'bg-amber-400', textClass: 'text-amber-200' },
  { label: '玩家議員', colorClass: 'bg-emerald-700', textClass: 'text-emerald-200' },
  { label: '府知事', colorClass: 'bg-red-500', textClass: 'text-red-200' },
  { label: '附屬六部', colorClass: 'bg-red-300', textClass: 'text-red-100' },
  { label: '各市鎮首長', colorClass: 'bg-red-900', textClass: 'text-red-200' },
  { label: '榮譽職', colorClass: 'bg-pink-400', textClass: 'text-pink-200' },
];

export function CurrentOfficialsPanel() {
  const adminEntry = CENTRAL_OFFICIALS[0];
  const legislatorEntry = CENTRAL_OFFICIALS[1];

  return (
    <div className="mt-8 space-y-10">
      {/* Grand Ceremonial Header & Color Legend */}
      <div className="relative overflow-hidden rounded-2xl border border-indigo-300/22 bg-gradient-to-br from-[#0B1128]/95 via-[#060919]/95 to-[#120A20]/95 px-6 py-9 text-center shadow-[0_24px_80px_rgba(2,4,16,0.8)] md:px-10 md:py-11">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-300/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -top-24 h-48 w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500/12 via-red-500/12 to-pink-500/12 blur-3xl"
        />

        <p className="relative text-xs font-medium tracking-[0.28em] text-amber-200/85">
          SHIWA PREFECTURE · OFFICIAL DIRECTORY
        </p>
        <h2 className="relative font-display mt-3 text-3xl font-bold tracking-[0.2em] text-white md:text-4xl">
          本屆官員名錄
        </h2>
        <div
          className="relative mx-auto mt-4 h-[1px] w-24 bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent"
          aria-hidden="true"
        />

        {/* Color Coding Legend */}
        <div className="relative mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-xs">
          {LEGEND_ITEMS.map((item) => (
            <div key={item.label} className="inline-flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ring-1 ring-white/25 ${item.colorClass}`}
                aria-hidden="true"
              />
              <span className={`font-medium tracking-wider ${item.textClass}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 中央層級 */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4 border-b border-indigo-300/18 pb-3">
          <div className="flex items-center gap-3">
            <span className="h-5 w-1.5 rounded-full bg-gradient-to-b from-amber-400 to-emerald-700" aria-hidden="true" />
            <h3 className="font-display text-2xl font-bold tracking-[0.16em] text-white">
              中央
            </h3>
          </div>
          <span className="text-xs tracking-wider text-slate-400">
            中央管理與民意代表
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* 管理員：金黃色 */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-amber-400/65 bg-gradient-to-br from-amber-700/35 via-yellow-950/55 to-[#161004]/95 p-7 shadow-[0_18px_56px_rgba(245,158,11,0.20)] md:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-300 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-amber-400/15 blur-2xl"
            />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-amber-300">
                  CENTRAL · {adminEntry.role}
                </p>
                <h4 className="font-display mt-1 text-lg font-bold tracking-wider text-amber-200">
                  {adminEntry.role}
                </h4>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-300/50 bg-amber-500/20 text-amber-200 shadow-[0_0_24px_rgba(245,158,11,0.28)]">
                <Shield className="h-6 w-6" aria-hidden="true" />
              </div>
            </div>

            <div className="relative mt-6 space-y-3 border-t border-amber-400/25 pt-5">
              {adminEntry.holders.map((holder) => (
                <div
                  key={holder}
                  className="font-display text-3xl font-bold tracking-wider text-amber-50 drop-shadow-[0_4px_18px_rgba(245,158,11,0.35)] md:text-4xl"
                >
                  {holder}
                </div>
              ))}
            </div>
          </div>

          {/* 玩家議員：深綠色 */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-emerald-700/85 bg-gradient-to-br from-[#073320]/95 via-[#052417]/95 to-[#03130C]/98 p-7 shadow-[0_18px_56px_rgba(6,78,59,0.35)] md:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/90 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-emerald-700/25 blur-2xl"
            />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-emerald-300/90">
                  CENTRAL · {legislatorEntry.role}
                </p>
                <h4 className="font-display mt-1 text-lg font-bold tracking-wider text-emerald-200">
                  {legislatorEntry.role}
                </h4>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-600/60 bg-emerald-800/45 text-emerald-200 shadow-[0_0_24px_rgba(5,150,105,0.22)]">
                <Landmark className="h-6 w-6" aria-hidden="true" />
              </div>
            </div>

            <div className="relative mt-6 grid grid-cols-1 gap-3 border-t border-emerald-700/40 pt-5 sm:grid-cols-2">
              {legislatorEntry.holders.map((holder) => (
                <div
                  key={holder}
                  className="rounded-xl border border-emerald-600/45 bg-[#03180F]/85 px-4 py-3.5 text-center font-display text-xl font-bold tracking-wide text-emerald-50 shadow-inner"
                >
                  {holder}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 地方層級 */}
      <section className="space-y-9">
        <div className="flex items-center justify-between gap-4 border-b border-indigo-300/18 pb-3">
          <div className="flex items-center gap-3">
            <span className="h-5 w-1.5 rounded-full bg-gradient-to-b from-red-500 via-red-300 to-pink-400" aria-hidden="true" />
            <h3 className="font-display text-2xl font-bold tracking-[0.16em] text-white">
              地方
            </h3>
          </div>
          <span className="text-xs tracking-wider text-slate-400">
            斯和府行政首長、六部與榮譽體系
          </span>
        </div>

        {/* 府知事：紅色 */}
        <div className="relative overflow-hidden rounded-2xl border-2 border-red-500/75 bg-gradient-to-br from-red-700/50 via-red-950/75 to-[#1D0508]/95 px-7 py-9 text-center shadow-[0_24px_72px_rgba(220,38,38,0.28)] md:px-12 md:py-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-red-400 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -top-20 h-44 w-96 -translate-x-1/2 rounded-full bg-red-500/22 blur-3xl"
          />

          <div className="relative flex flex-col items-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-red-400/60 bg-red-600/25 text-red-100 shadow-[0_0_32px_rgba(239,68,68,0.35)]">
              <Crown className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mt-4 text-xs font-semibold tracking-[0.26em] text-red-200">
              LOCAL EXECUTIVE · {LOCAL_GOVERNOR.role}
            </p>
            <div className="font-display mt-2 text-4xl font-bold tracking-[0.16em] text-white drop-shadow-[0_6px_28px_rgba(239,68,68,0.4)] md:text-5xl">
              {LOCAL_GOVERNOR.holder}
            </div>
          </div>
        </div>

        {/* 附屬六部：淺紅色 */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-red-300/25 pb-2.5">
            <div className="flex items-center gap-2.5">
              <ScrollText className="h-5 w-5 text-red-200" aria-hidden="true" />
              <h4 className="font-display text-xl font-bold tracking-[0.14em] text-red-100">
                附屬六部
              </h4>
            </div>
            <span className="text-xs text-red-200/80 tabular-nums">
              六部官員 · 共 {SIX_MINISTRIES.length} 項職務
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SIX_MINISTRIES.map((ministry) => {
              const hasResponsibility = Boolean(ministry.responsibility);
              return (
                <div
                  key={ministry.id}
                  className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-red-300/45 bg-gradient-to-br from-red-300/20 via-rose-800/30 to-[#220E12]/90 p-5 shadow-[0_10px_28px_rgba(252,165,165,0.10)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-red-200/65"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-red-200/70 to-transparent"
                  />
                  <div>
                    <div className="flex items-baseline justify-between gap-3 border-b border-red-200/20 pb-3">
                      <h5 className="font-display text-base font-bold tracking-wider text-red-100">
                        {ministry.name}
                      </h5>
                      {ministry.minister ? (
                        <span className="text-sm font-semibold text-white">
                          {ministry.minister}
                        </span>
                      ) : (
                        <span className="text-xs text-rose-200/60">
                          —
                        </span>
                      )}
                    </div>
                    {hasResponsibility && (
                      <p className="mt-3 text-xs leading-relaxed text-rose-100/85">
                        {ministry.responsibility}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 各市鎮首長：深紅色 */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-red-800/65 pb-2.5">
            <div className="flex items-center gap-2.5">
              <Building2 className="h-5 w-5 text-red-400" aria-hidden="true" />
              <h4 className="font-display text-xl font-bold tracking-[0.14em] text-red-100">
                各市鎮首長
              </h4>
            </div>
            <span className="text-xs text-red-300/80 tabular-nums">
              共 {LOCAL_MAYORS.length} 位首長
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {LOCAL_MAYORS.map((item) => (
              <div
                key={item.role}
                className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-red-900/90 bg-gradient-to-br from-[#470B13]/92 via-[#2E070C]/94 to-[#160306]/98 px-5 py-5 shadow-[0_12px_32px_rgba(127,29,29,0.28)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-red-700/90"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-red-700/90 to-transparent"
                />
                <div className="text-xs font-medium tracking-wider text-red-300/90">
                  {item.role}
                </div>
                <div className="font-display mt-2.5 text-xl font-bold tracking-wide text-red-50">
                  {item.holder}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 榮譽職：粉紅色 */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pink-400/35 pb-2.5">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-pink-300" aria-hidden="true" />
              <h4 className="font-display text-xl font-bold tracking-[0.14em] text-pink-100">
                榮譽職
              </h4>
            </div>
            <span className="text-xs text-pink-200/80 tabular-nums">
              共 {HONORARY_TITLES.length} 位
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {HONORARY_TITLES.map((item) => (
              <div
                key={item.role}
                className="relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-pink-400/55 bg-gradient-to-br from-pink-600/30 via-pink-950/60 to-[#1A0712]/95 px-6 py-6 shadow-[0_14px_40px_rgba(236,72,153,0.20)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-pink-300/75"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-pink-300/85 to-transparent"
                />
                <div>
                  <div className="text-xs font-semibold tracking-[0.2em] text-pink-300">
                    {item.role}
                  </div>
                  <div className="font-display mt-1.5 text-2xl font-bold tracking-wider text-pink-50 md:text-3xl">
                    {item.holder}
                  </div>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-pink-300/45 bg-pink-500/20 text-pink-200">
                  <Sparkles className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
