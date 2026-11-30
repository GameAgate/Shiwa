import { useMemo, useState } from 'react';
import { Lock, Search } from 'lucide-react';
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

export function ResidentAffairsPanel({ activeSubId }: ResidentAffairsPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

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
          <span className="text-xs text-slate-400">共 {SIX_MINISTRIES.length} 部</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SIX_MINISTRIES.map((ministry) => {
            const isMinisterVacant = ministry.minister === '空缺';
            const isDutyVacant = ministry.responsibility === '空缺';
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
                    <span
                      className={`text-sm font-medium ${
                        isMinisterVacant ? 'text-slate-500' : 'text-indigo-100'
                      }`}
                    >
                      {ministry.minister}
                    </span>
                  </div>
                  <p
                    className={`mt-3 text-xs leading-relaxed ${
                      isDutyVacant ? 'text-slate-500' : 'text-slate-300/90'
                    }`}
                  >
                    {isDutyVacant ? '職掌暫缺' : ministry.responsibility}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
