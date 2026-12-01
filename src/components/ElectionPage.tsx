import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  Landmark,
  Search,
  Vote,
  X,
} from 'lucide-react';
import {
  CURRENT_ELECTION,
  ElectionCandidate,
  INTERNAL_POLL,
} from '../data/electionData';
import { FLAG_IMAGE_URL, SEAL_IMAGE_URL } from '../types/portal';
import { ImageLightbox } from './ImageLightbox';

interface ElectionPageProps {
  onBackHome: () => void;
}

export function ElectionPage({ onBackHome }: ElectionPageProps) {
  const [selectedBallot, setSelectedBallot] = useState<number>(
    CURRENT_ELECTION.candidates[0].ballotNumber
  );
  const [achievementQuery, setAchievementQuery] = useState('');
  const [sealBroken, setSealBroken] = useState(false);
  const [flagBroken, setFlagBroken] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<{
    url: string;
    title: string;
  } | null>(null);

  const activeCandidate: ElectionCandidate =
    CURRENT_ELECTION.candidates.find((c) => c.ballotNumber === selectedBallot) ??
    CURRENT_ELECTION.candidates[0];

  const indexedAchievements = useMemo(
    () =>
      activeCandidate.achievements.map((text, index) => ({
        number: index + 1,
        text,
      })),
    [activeCandidate]
  );

  const filteredAchievements = useMemo(() => {
    const q = achievementQuery.trim().toLowerCase();
    if (!q) return indexedAchievements;
    return indexedAchievements.filter(
      (item) =>
        item.text.toLowerCase().includes(q) || String(item.number).includes(q)
    );
  }, [indexedAchievements, achievementQuery]);

  const handleSelectCandidate = (ballotNumber: number) => {
    setSelectedBallot(ballotNumber);
    setAchievementQuery('');
  };

  return (
    <section
      aria-labelledby="election-heading"
      className="mx-auto w-full max-w-[1160px] px-6 py-10 md:px-10 md:py-14"
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-indigo-300/20 bg-slate-950/60 px-4 py-2 text-sm font-medium text-indigo-100 transition-colors duration-200 hover:border-blue-400/50 hover:bg-indigo-950/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>返回斯和府主頁</span>
        </button>
      </div>

      <div className="aurora-glass-card rounded-2xl border border-indigo-300/20 p-6 md:p-10 shadow-[0_24px_80px_rgba(2,4,16,0.75)]">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-indigo-300/15 pb-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            {!sealBroken ? (
              <button
                type="button"
                onClick={() =>
                  setLightboxItem({ url: SEAL_IMAGE_URL, title: '斯和府徽' })
                }
                aria-label="放大檢視斯和府徽"
                className="hidden sm:flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-indigo-200/45 bg-[#EEF2FF]/95 shadow-[0_0_24px_rgba(99,102,241,0.28)] transition-colors hover:border-blue-300 cursor-zoom-in"
              >
                <img
                  src={SEAL_IMAGE_URL}
                  alt="斯和府徽"
                  referrerPolicy="no-referrer"
                  onError={() => setSealBroken(true)}
                  className="h-full w-full scale-[3] object-contain"
                />
              </button>
            ) : (
              !flagBroken && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({ url: FLAG_IMAGE_URL, title: '斯和府旗' })
                  }
                  aria-label="放大檢視斯和府旗"
                  className="hidden sm:flex shrink-0 items-center justify-center rounded-lg border border-indigo-300/20 bg-[#060917]/85 p-2 shadow-[0_0_24px_rgba(99,102,241,0.22)] cursor-zoom-in"
                >
                  <img
                    src={FLAG_IMAGE_URL}
                    alt="斯和府旗"
                    referrerPolicy="no-referrer"
                    onError={() => setFlagBroken(true)}
                    className="h-16 w-auto object-contain"
                    style={{ imageRendering: 'pixelated' }}
                  />
                </button>
              )
            )}

            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.18em] text-blue-300/90">
                <span>斯和府選舉公報</span>
                <span aria-hidden="true">·</span>
                <span>{CURRENT_ELECTION.statusLabel}</span>
              </div>
              <h1
                id="election-heading"
                className="font-display mt-2 text-3xl font-bold tracking-[0.12em] text-white md:text-5xl"
              >
                選舉專區
              </h1>
            </div>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-950/60 text-blue-300 shrink-0">
            <Vote className="h-6 w-6" aria-hidden="true" />
          </div>
        </div>

        {/* Active Election Banner */}
        <div className="mt-7 rounded-xl border border-indigo-300/18 bg-[#060919]/85 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs tracking-[0.16em] text-indigo-300">
                {CURRENT_ELECTION.statusLabel}
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-[0.12em] text-white md:text-3xl">
                {CURRENT_ELECTION.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300/90">
                {CURRENT_ELECTION.description}
              </p>
            </div>

            <div className="shrink-0 border-t border-indigo-300/15 pt-3 md:border-t-0 md:border-l md:pl-6 md:pt-0">
              <p className="text-xs text-slate-400">登記號次名單</p>
              <ul className="mt-2 space-y-1.5 text-sm font-medium text-indigo-100 tabular-nums">
                {CURRENT_ELECTION.candidates.map((c) => (
                  <li key={c.ballotNumber}>
                    {c.ballotNumber}號 {c.ballotName}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Internal Poll Results */}
        <div className="mt-6 rounded-xl border border-indigo-300/18 bg-[#060919]/85 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-300/12 pb-4">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="h-4 w-4 text-blue-300" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold tracking-wider text-white">
                {INTERNAL_POLL.title}
              </h3>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="text-sm font-medium text-blue-200">
                {INTERNAL_POLL.subtitle}
              </span>
            </div>
            <span className="font-mono text-xs text-slate-300 tabular-nums">
              {INTERNAL_POLL.results[0].name} {INTERNAL_POLL.results[0].percentage}% vs{' '}
              {INTERNAL_POLL.results[1].name} {INTERNAL_POLL.results[1].percentage}%
            </span>
          </div>

          <div className="mt-5 space-y-4">
            <div
              className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-900/90"
              role="img"
              aria-label={`${INTERNAL_POLL.subtitle}：${INTERNAL_POLL.results[0].name} ${INTERNAL_POLL.results[0].percentage}% 對 ${INTERNAL_POLL.results[1].name} ${INTERNAL_POLL.results[1].percentage}%`}
            >
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-400 transition-all duration-300"
                style={{ width: `${INTERNAL_POLL.results[0].percentage}%` }}
              />
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-500 transition-all duration-300"
                style={{ width: `${INTERNAL_POLL.results[1].percentage}%` }}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {INTERNAL_POLL.results.map((item, idx) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-lg border border-indigo-300/15 bg-[#04060E]/75 px-4 py-3"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                        idx === 0 ? 'bg-blue-400' : 'bg-purple-400'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-display text-sm font-semibold tracking-wide text-white">
                      {item.name}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-lg font-bold tabular-nums ${
                      idx === 0 ? 'text-blue-200' : 'text-purple-200'
                    }`}
                  >
                    {item.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Candidate Selector Tabs */}
        <div
          className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2"
          role="tablist"
          aria-label="參選人名單"
        >
          {CURRENT_ELECTION.candidates.map((candidate) => {
            const isActive = candidate.ballotNumber === activeCandidate.ballotNumber;
            return (
              <button
                key={candidate.ballotNumber}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCandidate(candidate.ballotNumber)}
                className={`group flex min-h-[84px] items-center justify-between gap-4 rounded-xl border px-6 py-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  isActive
                    ? 'border-blue-400/65 bg-gradient-to-br from-blue-950/85 via-indigo-950/80 to-purple-950/75 text-white shadow-[0_8px_28px_rgba(59,130,246,0.22)]'
                    : 'border-indigo-300/18 bg-slate-950/50 text-slate-300 hover:border-indigo-300/45 hover:text-white'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-blue-300/85 tabular-nums">
                    <span>{candidate.ballotNumber}號候選人</span>
                    <span aria-hidden="true">·</span>
                    <span>選區：{candidate.constituency}</span>
                  </div>
                  <div className="font-display mt-1 text-xl font-bold tracking-wider">
                    {candidate.ballotName}
                  </div>
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border font-mono text-base font-bold tabular-nums ${
                    isActive
                      ? 'border-blue-300/55 bg-blue-900/50 text-white'
                      : 'border-indigo-300/20 bg-[#04060E]/80 text-slate-400 group-hover:text-indigo-200'
                  }`}
                >
                  {candidate.ballotNumber}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Candidate Profile */}
        <article
          key={activeCandidate.ballotNumber}
          className="mt-8 space-y-8 rounded-xl border border-indigo-300/18 bg-[#050816]/85 p-6 md:p-8"
        >
          {/* Candidate Header Metadata */}
          <div className="flex flex-col gap-4 border-b border-indigo-300/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-blue-300/90 tabular-nums">
                <span>{CURRENT_ELECTION.title}</span>
                <span aria-hidden="true">·</span>
                <span>{activeCandidate.ballotNumber}號參選人</span>
                <span aria-hidden="true">·</span>
                <span>參選選區：{activeCandidate.constituency}</span>
              </div>
              <h3 className="font-display mt-2 text-3xl font-bold tracking-wider text-white">
                {activeCandidate.displayName}
              </h3>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-300 tabular-nums">
              <Landmark className="h-4 w-4 text-indigo-300" aria-hidden="true" />
              <span>
                經歷 {activeCandidate.experiences.length} 項 · 政績{' '}
                {activeCandidate.achievements.length} 項 · 政見{' '}
                {activeCandidate.platforms.length} 項
              </span>
            </div>
          </div>

          {/* 經歷 / 資歷 */}
          <div>
            <h4 className="font-display text-lg font-semibold tracking-wider text-indigo-100">
              {activeCandidate.ballotNumber === 2 ? '資歷' : '經歷'}
            </h4>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {activeCandidate.experiences.map((exp) => (
                <li
                  key={exp}
                  className="flex items-start gap-2.5 rounded-lg border border-indigo-300/14 bg-[#070B19]/75 px-4 py-3 text-sm text-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-300/80"
                    aria-hidden="true"
                  />
                  <span>{exp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 政績 */}
          <div className="border-t border-indigo-300/12 pt-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="font-display text-lg font-semibold tracking-wider text-indigo-100">
                  政績
                </h4>
                <p className="mt-1 text-xs text-slate-400 tabular-nums">
                  共列 {activeCandidate.achievements.length} 項過往建設與治理紀錄
                </p>
              </div>

              {activeCandidate.achievements.length > 6 && (
                <div className="relative w-full sm:w-64">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={achievementQuery}
                    onChange={(e) => setAchievementQuery(e.target.value)}
                    placeholder="搜尋政績關鍵字或編號…"
                    aria-label="搜尋政績"
                    className="w-full rounded-lg border border-indigo-300/20 bg-[#04060E] py-2 pl-9 pr-8 text-xs text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
                  />
                  {achievementQuery && (
                    <button
                      type="button"
                      onClick={() => setAchievementQuery('')}
                      aria-label="清除搜尋"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {filteredAchievements.length > 0 ? (
              <ol className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredAchievements.map((item) => (
                  <li
                    key={`${item.number}-${item.text}`}
                    className="flex items-baseline gap-3 rounded-lg border border-indigo-300/12 bg-[#060919]/80 px-4 py-2.5 text-sm text-slate-200"
                  >
                    <span className="font-mono text-xs font-semibold text-blue-300/90 tabular-nums shrink-0">
                      {String(item.number).padStart(2, '0')}.
                    </span>
                    <span className="leading-relaxed">{item.text}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-4 text-sm text-slate-400">
                查無符合「{achievementQuery}」的政績項目。
              </p>
            )}
          </div>

          {/* 政見 */}
          <div className="border-t border-indigo-300/12 pt-7">
            <h4 className="font-display text-lg font-semibold tracking-wider text-indigo-100">
              政見
            </h4>
            <div className="mt-4 space-y-3">
              {activeCandidate.platforms.map((item, idx) => (
                <div
                  key={`${idx}-${item.text}`}
                  className="flex flex-col gap-1.5 rounded-lg border border-indigo-300/18 bg-[#070B19]/85 px-5 py-3.5 sm:flex-row sm:items-baseline sm:gap-4"
                >
                  {item.key && (
                    <span className="font-mono text-xs font-semibold tracking-wider text-purple-300 shrink-0 min-w-[76px] tabular-nums">
                      {item.key}
                    </span>
                  )}
                  <p className="text-sm leading-relaxed text-slate-100">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Extra Pledges (Candidate 2) */}
          {activeCandidate.extraPledges && activeCandidate.extraPledges.length > 0 && (
            <div className="border-t border-indigo-300/12 pt-7">
              <h4 className="font-display text-lg font-semibold tracking-wider text-indigo-100">
                競選倡議與承諾
              </h4>
              <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {activeCandidate.extraPledges.map((pledge, idx) => (
                  <li
                    key={pledge}
                    className="flex items-baseline gap-3 rounded-lg border border-indigo-300/14 bg-[#060919]/80 px-4 py-3 text-sm leading-relaxed text-slate-200"
                  >
                    <span className="font-mono text-xs text-blue-300/80 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{pledge}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Campaign Statement / Declaration */}
          {(activeCandidate.statementLines.length > 0 ||
            activeCandidate.closingSignature) && (
            <div className="border-t border-indigo-300/12 pt-7">
              <h4 className="font-display text-lg font-semibold tracking-wider text-indigo-100">
                參選宣言
              </h4>
              <div className="mt-4 rounded-xl border border-indigo-300/18 bg-gradient-to-br from-[#070C1F]/90 via-[#050816]/90 to-[#0B0820]/90 px-6 py-6 md:px-8">
                {activeCandidate.statementLines.length > 0 && (
                  <div className="space-y-2 text-sm leading-loose text-indigo-100/95 md:text-base">
                    {activeCandidate.statementLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                )}
                {activeCandidate.closingSignature && (
                  <p className="font-display text-lg font-semibold tracking-wider text-blue-200">
                    {activeCandidate.closingSignature}
                  </p>
                )}
              </div>
            </div>
          )}
        </article>
      </div>

      <ImageLightbox
        imageUrl={lightboxItem?.url ?? null}
        title={lightboxItem?.title ?? ''}
        onClose={() => setLightboxItem(null)}
      />
    </section>
  );
}
