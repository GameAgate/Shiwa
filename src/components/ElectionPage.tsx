import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  Check,
  CheckCircle2,
  Clock,
  Landmark,
  Maximize2,
  Radio,
  Search,
  Trophy,
  X,
} from 'lucide-react';
import {
  CURRENT_ELECTION,
  ElectionCandidate,
  FIRST_PARLIAMENT_RESULT,
  GOVERNOR_ELECTION,
  GOVERNOR_ELECTION_POLL,
  INTERNAL_POLL,
} from '../data/electionData';
import { FLAG_IMAGE_URL, SEAL_IMAGE_URL } from '../types/portal';
import { ImageLightbox } from './ImageLightbox';
import { LiveVoteTallyPanel, useGovernorLiveTally } from './LiveVoteTally';

interface ElectionPageProps {
  onBackHome: () => void;
}

type ElectionTabKey = 'governor-2' | 'parliament-1';

function PortraitImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-indigo-950 via-[#080D22] to-slate-950 font-display text-4xl font-bold text-indigo-200/80 ${className}`}
        aria-label={alt}
      >
        {alt.slice(0, 1)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover object-[50%_18%] ${className}`}
    />
  );
}

function partyLabelClass(party?: string) {
  if (party === '自主黨') {
    return 'border-sky-300/40 bg-sky-950/55 text-sky-200';
  }
  return 'border-purple-300/35 bg-purple-950/55 text-purple-200';
}

export function ElectionPage({ onBackHome }: ElectionPageProps) {
  const [activeElectionTab, setActiveElectionTab] =
    useState<ElectionTabKey>('governor-2');
  const [selectedGovernorBallot, setSelectedGovernorBallot] = useState<number>(
    GOVERNOR_ELECTION.candidates[0].ballotNumber
  );
  const [selectedParliamentBallot, setSelectedParliamentBallot] =
    useState<number>(CURRENT_ELECTION.candidates[0].ballotNumber);
  const [achievementQuery, setAchievementQuery] = useState('');
  const [sealBroken, setSealBroken] = useState(false);
  const [flagBroken, setFlagBroken] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<{
    url: string;
    title: string;
  } | null>(null);

  const tally = useGovernorLiveTally();

  const activeElection =
    activeElectionTab === 'governor-2' ? GOVERNOR_ELECTION : CURRENT_ELECTION;

  const governorStatusText =
    tally.phase === 'completed'
      ? '開票完成'
      : tally.phase === 'counting'
        ? '即時開票中'
        : '尚未開票';

  const activeGovernorCandidate: ElectionCandidate =
    GOVERNOR_ELECTION.candidates.find(
      (c) => c.ballotNumber === selectedGovernorBallot
    ) ?? GOVERNOR_ELECTION.candidates[0];

  const activeParliamentCandidate: ElectionCandidate =
    CURRENT_ELECTION.candidates.find(
      (c) => c.ballotNumber === selectedParliamentBallot
    ) ?? CURRENT_ELECTION.candidates[0];

  const indexedAchievements = useMemo(
    () =>
      activeParliamentCandidate.achievements.map((text, index) => ({
        number: index + 1,
        text,
      })),
    [activeParliamentCandidate]
  );

  const filteredAchievements = useMemo(() => {
    const q = achievementQuery.trim().toLowerCase();
    if (!q) return indexedAchievements;
    return indexedAchievements.filter(
      (item) =>
        item.text.toLowerCase().includes(q) || String(item.number).includes(q)
    );
  }, [indexedAchievements, achievementQuery]);

  const handleSelectParliamentCandidate = (ballotNumber: number) => {
    setSelectedParliamentBallot(ballotNumber);
    setAchievementQuery('');
  };

  return (
    <section
      aria-labelledby="election-heading"
      className="mx-auto w-full max-w-[1380px] px-5 py-8 sm:px-8 md:px-10 md:py-12"
    >
      {/* Top Return Navigation */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-indigo-300/20 bg-slate-950/60 px-4 py-2 text-sm font-medium text-indigo-100 transition-colors duration-200 hover:border-amber-300/50 hover:bg-indigo-950/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>返回斯和府主頁</span>
        </button>

        <p className="text-xs tracking-[0.26em] text-amber-200/80">
          SHIWA PREFECTURE · ELECTION HALL
        </p>
      </div>

      {/* Grand Ceremonial Election Shell */}
      <div className="relative overflow-hidden rounded-3xl border border-indigo-300/25 bg-gradient-to-b from-[#0A1026]/92 via-[#060919]/94 to-[#04060F]/96 px-6 py-10 shadow-[0_32px_120px_rgba(2,4,16,0.9)] backdrop-blur-xl sm:px-10 md:px-14 md:py-14">
        {/* Subtle Ceremonial Ambient Radiance */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-amber-200/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -top-32 h-72 w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600/18 via-indigo-500/20 to-purple-600/18 blur-3xl"
        />

        {/* Monumental Centered Header */}
        <header className="relative flex flex-col items-center text-center border-b border-indigo-300/15 pb-10 md:pb-12">
          <div className="mb-6 flex items-center justify-center gap-6 md:gap-10">
            <div
              className="hidden h-[1px] w-24 bg-gradient-to-r from-transparent to-amber-200/45 sm:block md:w-40"
              aria-hidden="true"
            />
            {!sealBroken ? (
              <button
                type="button"
                onClick={() =>
                  setLightboxItem({ url: SEAL_IMAGE_URL, title: '斯和府徽' })
                }
                aria-label="放大檢視斯和府徽"
                className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-amber-200/55 bg-[#EEF2FF]/95 shadow-[0_0_48px_rgba(232,201,122,0.22),0_0_80px_rgba(79,70,229,0.28)] transition-transform duration-200 hover:scale-105 cursor-zoom-in md:h-28 md:w-28"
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
                  className="flex shrink-0 items-center justify-center rounded-xl border border-amber-200/40 bg-[#060917]/85 p-3 shadow-[0_0_32px_rgba(99,102,241,0.28)] cursor-zoom-in"
                >
                  <img
                    src={FLAG_IMAGE_URL}
                    alt="斯和府旗"
                    referrerPolicy="no-referrer"
                    onError={() => setFlagBroken(true)}
                    className="h-20 w-auto object-contain"
                    style={{ imageRendering: 'pixelated' }}
                  />
                </button>
              )
            )}
            <div
              className="hidden h-[1px] w-24 bg-gradient-to-l from-transparent to-amber-200/45 sm:block md:w-40"
              aria-hidden="true"
            />
          </div>

          <p className="text-xs font-medium tracking-[0.28em] text-amber-200/90 md:text-sm">
            斯和府選舉公報 ·{' '}
            {activeElectionTab === 'governor-2'
              ? governorStatusText
              : activeElection.statusLabel}
          </p>

          <h1
            id="election-heading"
            className="font-display mt-4 bg-gradient-to-b from-white via-[#F7EFE0] to-indigo-200/90 bg-clip-text text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold leading-none tracking-[0.24em] text-transparent drop-shadow-[0_10px_40px_rgba(79,70,229,0.28)]"
          >
            選舉專區
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed tracking-wide text-slate-300/90 md:text-base">
            {activeElection.description}
          </p>

          {/* Grand Two-Tab Election Selector */}
          <div
            className="mt-9 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2"
            role="tablist"
            aria-label="切換選舉項目"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeElectionTab === 'governor-2'}
              onClick={() => setActiveElectionTab('governor-2')}
              className={`group relative flex min-h-[84px] items-center justify-between gap-4 overflow-hidden rounded-2xl border px-6 py-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 ${
                activeElectionTab === 'governor-2'
                  ? 'border-amber-200/65 bg-gradient-to-br from-indigo-950/90 via-[#12193B]/90 to-purple-950/80 text-white shadow-[0_14px_40px_rgba(232,201,122,0.12),0_12px_36px_rgba(59,130,246,0.2)]'
                  : 'border-indigo-300/18 bg-[#050816]/75 text-slate-300 hover:border-indigo-300/45 hover:text-white'
              }`}
            >
              <div>
                <div className="text-[11px] tracking-[0.18em] text-amber-200/85 tabular-nums">
                  {tally.phase === 'completed'
                    ? `已結束・有效票 ${tally.totalValidVotes} 票`
                    : tally.phase === 'counting'
                      ? `即時開票中・${tally.totalVotes} / ${tally.totalValidVotes} 票`
                      : `進行中・有效票 ${tally.totalValidVotes} 票`}
                </div>
                <div className="font-display mt-1 text-xl font-bold tracking-[0.12em]">
                  第二屆斯和府知事
                </div>
              </div>
              {tally.phase === 'completed' ? (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300/40 bg-emerald-950/40 px-3 py-1.5 text-xs font-medium text-emerald-200 whitespace-nowrap shrink-0">
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>已開票</span>
                </span>
              ) : tally.phase === 'counting' ? (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-rose-300/50 bg-rose-950/55 px-3 py-1.5 text-xs font-medium text-rose-200 whitespace-nowrap shrink-0">
                  <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>開票中</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-300/40 bg-amber-950/40 px-3 py-1.5 text-xs font-medium text-amber-200 whitespace-nowrap shrink-0">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>尚未開票</span>
                </span>
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeElectionTab === 'parliament-1'}
              onClick={() => setActiveElectionTab('parliament-1')}
              className={`group relative flex min-h-[84px] items-center justify-between gap-4 overflow-hidden rounded-2xl border px-6 py-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 ${
                activeElectionTab === 'parliament-1'
                  ? 'border-amber-200/65 bg-gradient-to-br from-indigo-950/90 via-[#12193B]/90 to-purple-950/80 text-white shadow-[0_14px_40px_rgba(232,201,122,0.12),0_12px_36px_rgba(59,130,246,0.2)]'
                  : 'border-indigo-300/18 bg-[#050816]/75 text-slate-300 hover:border-indigo-300/45 hover:text-white'
              }`}
            >
              <div>
                <div className="text-[11px] tracking-[0.18em] text-emerald-300/90">
                  已結束・兩席皆當選
                </div>
                <div className="font-display mt-1 text-xl font-bold tracking-[0.12em]">
                  第一次中央議員民選
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300/40 bg-emerald-950/40 px-3 py-1.5 text-xs font-medium text-emerald-200 whitespace-nowrap shrink-0">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>已開票</span>
              </span>
            </button>
          </div>
        </header>

        {activeElectionTab === 'governor-2' ? (
          <div className="relative mt-12 space-y-14">
            {/* Section Title */}
            <div className="text-center">
              <p className="text-xs tracking-[0.28em] text-indigo-300/90">
                GOVERNOR ELECTION · 2ND TERM
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-[0.18em] text-white md:text-4xl">
                {GOVERNOR_ELECTION.title}
              </h2>
              <div
                className="mx-auto mt-4 h-[1px] w-24 bg-gradient-to-r from-transparent via-amber-200/55 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Monumental 3-Candidate Portrait Stage */}
            <div
              className="grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8"
              role="tablist"
              aria-label="第二屆斯和府知事候選人名單"
            >
              {GOVERNOR_ELECTION.candidates.map((candidate) => {
                const isActive =
                  candidate.ballotNumber ===
                  activeGovernorCandidate.ballotNumber;
                const pollEntry = GOVERNOR_ELECTION_POLL.results.find(
                  (r) => r.ballotNumber === candidate.ballotNumber
                );
                const pollPct = pollEntry?.percentage ?? 0;
                const liveVotes =
                  tally.votesByBallot[candidate.ballotNumber] ?? 0;
                const livePct =
                  tally.totalVotes > 0
                    ? (liveVotes / tally.totalVotes) * 100
                    : 0;
                const liveDelta =
                  tally.latestDeltas[candidate.ballotNumber] ?? 0;
                const isWinner =
                  tally.winnerBallotNumber === candidate.ballotNumber;

                return (
                  <div
                    key={candidate.ballotNumber}
                    className={`group relative flex flex-col overflow-hidden rounded-2xl border-2 transition-all duration-500 ${
                      isWinner
                        ? 'border-emerald-400 bg-gradient-to-b from-emerald-950/60 via-[#07181E] to-[#040C10] shadow-[0_24px_70px_rgba(16,185,129,0.28),0_0_40px_rgba(52,211,153,0.18)] -translate-y-1'
                        : isActive
                          ? 'border-amber-200/70 bg-gradient-to-b from-[#0E1633] to-[#050816] shadow-[0_24px_70px_rgba(37,99,235,0.28),0_0_40px_rgba(232,201,122,0.14)] -translate-y-1'
                          : 'border-indigo-300/20 bg-[#050816]/85 hover:border-indigo-300/50 hover:-translate-y-0.5'
                    }`}
                  >
                    {/* Tall Heroic Portrait */}
                    <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#03050C]">
                      <PortraitImage
                        src={candidate.avatarUrl}
                        alt={candidate.displayName}
                        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/25 to-transparent"
                      />

                      {/* Ballot Numeral / Winner Check Overlay */}
                      <div className="absolute left-4 top-4 flex items-center gap-2">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl border font-display text-2xl font-bold backdrop-blur-sm tabular-nums ${
                            isWinner
                              ? 'border-emerald-300/90 bg-emerald-500 text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.5)]'
                              : 'border-amber-200/50 bg-[#04060E]/80 text-amber-100'
                          }`}
                        >
                          {isWinner ? (
                            <Check className="h-7 w-7 stroke-[3]" aria-hidden="true" />
                          ) : (
                            candidate.ballotNumber
                          )}
                        </div>
                        {isWinner && (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-300/80 bg-emerald-950/85 px-2.5 py-1.5 text-xs font-bold tracking-wider text-emerald-200 backdrop-blur-sm">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                            <span>勝選</span>
                          </span>
                        )}
                      </div>

                      {/* Zoom Trigger */}
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxItem({
                            url: candidate.avatarUrl,
                            title: `${candidate.ballotNumber}號 ${candidate.displayName}`,
                          })
                        }
                        aria-label={`放大檢視 ${candidate.displayName} 大頭貼`}
                        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#04060E]/75 text-slate-200 backdrop-blur-sm transition-colors hover:border-amber-200/60 hover:text-white cursor-zoom-in"
                      >
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </button>

                      {/* Bottom Floating Identity */}
                      <div className="absolute inset-x-0 bottom-0 px-6 pb-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-medium tracking-[0.2em] text-amber-200/90 tabular-nums">
                            {candidate.ballotNumber}號候選人
                          </span>
                          {candidate.party && (
                            <span
                              className={`rounded border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${partyLabelClass(candidate.party)}`}
                            >
                              {candidate.party}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display mt-1.5 text-2xl font-bold tracking-wider text-white lg:text-[26px]">
                          {candidate.ballotName}
                        </h3>
                      </div>
                    </div>

                    {/* Monumental Poll & Ballot Footer */}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() =>
                        setSelectedGovernorBallot(candidate.ballotNumber)
                      }
                      className="flex flex-1 flex-col justify-between gap-5 px-6 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300/70"
                    >
                      <div className="flex w-full items-end justify-between gap-4 border-b border-indigo-300/12 pb-4">
                        <div>
                          <div className="text-[11px] tracking-[0.16em] text-slate-400">
                            目前得票
                          </div>
                          <div className="mt-1 flex items-baseline gap-2">
                            <span
                              className={`font-mono text-4xl font-bold leading-none tabular-nums ${
                                isWinner
                                  ? 'text-emerald-200'
                                  : liveVotes > 0
                                    ? 'text-white'
                                    : 'text-slate-300'
                              }`}
                            >
                              {liveVotes}
                            </span>
                            <span className="text-xs font-medium text-slate-400">
                              票（{livePct.toFixed(1)}%）
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-[11px] tracking-[0.16em] text-slate-400">
                            民調 {pollPct}%
                          </div>
                          {isWinner ? (
                            <div className="mt-1.5 inline-flex items-center gap-1 rounded-md border border-emerald-300/80 bg-emerald-500/25 px-2.5 py-1 text-xs font-bold text-emerald-100">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                              <span>當選</span>
                            </div>
                          ) : liveDelta > 0 && tally.phase !== 'waiting' ? (
                            <div className="mt-1.5 inline-flex items-center gap-1 rounded-md border border-rose-300/55 bg-rose-500/25 px-2.5 py-1 font-mono text-xs font-bold text-rose-100 tabular-nums">
                              <span>+{liveDelta}</span>
                            </div>
                          ) : tally.phase === 'waiting' ? (
                            <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-md border border-amber-300/35 bg-amber-950/40 px-2.5 py-1 text-xs font-semibold text-amber-200">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>未開票</span>
                            </div>
                          ) : (
                            <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-md border border-indigo-300/30 bg-slate-900/60 px-2.5 py-1 text-xs font-medium text-slate-200">
                              <span>{tally.phase === 'completed' ? '已開票' : '計票中'}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex w-full items-center justify-between text-xs tracking-wider">
                        <span className="text-slate-400 tabular-nums">
                          政見共 {candidate.platforms.length} 項
                        </span>
                        <span
                          className={
                            isActive
                              ? 'font-semibold text-amber-200'
                              : 'text-blue-300 group-hover:text-white'
                          }
                        >
                          {isActive ? '檢視中 ▼' : '檢視政見 →'}
                        </span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Full-Width News Broadcast Live Vote Tally Console */}
            <LiveVoteTallyPanel tally={tally} />

            {/* Poll Results Comparison Reference */}
            <div className="rounded-2xl border border-indigo-300/20 bg-[#060919]/85 p-7 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-300/15 pb-4">
                <div className="flex items-center gap-3">
                  <BarChart3
                    className="h-5 w-5 text-blue-300"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-bold tracking-wider text-white">
                    {GOVERNOR_ELECTION_POLL.title}（選前參考）
                  </h3>
                </div>
                <span className="text-xs tracking-wider text-slate-400">
                  {GOVERNOR_ELECTION_POLL.subtitle}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {GOVERNOR_ELECTION_POLL.results.map((item) => {
                  const barClass =
                    item.ballotNumber === 1
                      ? 'from-purple-500 via-fuchsia-400 to-purple-300'
                      : item.ballotNumber === 2
                        ? 'from-blue-600 via-sky-400 to-cyan-300'
                        : 'from-indigo-500 via-blue-400 to-sky-300';

                  return (
                    <div
                      key={item.name}
                      className="space-y-3 rounded-xl border border-indigo-300/15 bg-[#04060E]/80 p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-indigo-300/35 bg-[#03050C]">
                            <PortraitImage
                              src={item.avatarUrl}
                              alt={item.name}
                              className="h-full w-full"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate font-display text-sm font-bold text-white">
                              {item.ballotNumber}號 {item.name}
                            </div>
                            {item.party && (
                              <span
                                className={`mt-1 inline-block rounded border px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap ${partyLabelClass(item.party)}`}
                              >
                                {item.party}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="font-mono text-2xl font-bold text-blue-100 tabular-nums shrink-0">
                          {item.percentage}%
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-900/90">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${barClass} transition-all duration-500`}
                          style={{ width: `${Math.min(item.percentage, 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {GOVERNOR_ELECTION_POLL.note && (
                <p className="mt-5 border-t border-indigo-300/10 pt-3.5 text-xs text-slate-400">
                  {GOVERNOR_ELECTION_POLL.note}
                </p>
              )}
            </div>

            {/* Grand Active Governor Candidate Platform Showcase */}
            <article
              key={`gov-${activeGovernorCandidate.ballotNumber}`}
              className="overflow-hidden rounded-2xl border border-amber-200/25 bg-gradient-to-br from-[#090F26]/95 via-[#050816]/95 to-[#0D0A22]/95 shadow-[0_24px_80px_rgba(2,4,16,0.75)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr]">
                {/* Left Massive Portrait Column */}
                <div className="relative flex flex-col bg-[#03050C]">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        url: activeGovernorCandidate.avatarUrl,
                        title: `${activeGovernorCandidate.ballotNumber}號 ${activeGovernorCandidate.displayName}`,
                      })
                    }
                    aria-label={`放大檢視 ${activeGovernorCandidate.displayName} 大頭貼`}
                    className="group relative aspect-square w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[460px] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70"
                  >
                    <PortraitImage
                      src={activeGovernorCandidate.avatarUrl}
                      alt={activeGovernorCandidate.displayName}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#090F26]/65"
                    />
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#04060E]/80 px-3 py-1.5 text-xs text-slate-200 backdrop-blur-sm">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>放大檢視</span>
                    </span>
                  </button>
                </div>

                {/* Right Stately Platforms Column */}
                <div className="p-7 md:p-10 lg:p-12">
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-indigo-300/18 pb-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-[0.2em] text-amber-200/90 tabular-nums">
                        <span>{GOVERNOR_ELECTION.title}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeGovernorCandidate.ballotNumber}號候選人</span>
                        {activeGovernorCandidate.party && (
                          <span
                            className={`rounded border px-2 py-0.5 text-[11px] font-medium ${partyLabelClass(activeGovernorCandidate.party)}`}
                          >
                            {activeGovernorCandidate.party}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display mt-3 text-3xl font-bold tracking-[0.1em] text-white md:text-4xl">
                        {activeGovernorCandidate.displayName}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-300 tabular-nums shrink-0">
                      <Landmark
                        className="h-4 w-4 text-amber-200/80"
                        aria-hidden="true"
                      />
                      <span>
                        核心政見 {activeGovernorCandidate.platforms.length} 項
                      </span>
                    </div>
                  </div>

                  <h4 className="font-display mt-7 text-xl font-semibold tracking-[0.14em] text-amber-100">
                    政見綱領
                  </h4>

                  <div className="mt-5 space-y-3.5">
                    {activeGovernorCandidate.platforms.map((item, idx) => (
                      <div
                        key={`${idx}-${item.text}`}
                        className="flex flex-col gap-2 rounded-xl border border-indigo-300/16 bg-[#040713]/80 px-6 py-4 sm:flex-row sm:items-baseline sm:gap-5"
                      >
                        {item.key && (
                          <span className="font-mono text-sm font-bold tracking-wider text-amber-200/95 shrink-0 min-w-[84px] tabular-nums">
                            {item.key}
                          </span>
                        )}
                        <p className="text-base leading-relaxed text-slate-100">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>
        ) : (
          <div className="relative mt-12 space-y-14">
            {/* Section Title */}
            <div className="text-center">
              <p className="text-xs tracking-[0.28em] text-emerald-300/90">
                FIRST CENTRAL LEGISLATOR ELECTION · OFFICIAL RESULT
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-[0.18em] text-white md:text-4xl">
                {CURRENT_ELECTION.title}
              </h2>
              <p className="mt-3 text-sm font-medium tracking-wider text-amber-200">
                開票結果已公告：GameAgate636934 與 Wujimjin 兩位候選人雙雙當選
              </p>
              <div
                className="mx-auto mt-4 h-[1px] w-24 bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Monumental Dual-Winner Portrait Stage */}
            <div
              className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10"
              role="tablist"
              aria-label="第一次中央議員民選候選人名單"
            >
              {CURRENT_ELECTION.candidates.map((candidate) => {
                const isActive =
                  candidate.ballotNumber ===
                  activeParliamentCandidate.ballotNumber;
                const resultEntry = FIRST_PARLIAMENT_RESULT.entries.find(
                  (e) => e.ballotNumber === candidate.ballotNumber
                );
                const votePct = resultEntry?.percentage ?? 0;

                return (
                  <div
                    key={candidate.ballotNumber}
                    className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isActive
                        ? 'border-amber-200/75 bg-gradient-to-b from-[#0E1A35] to-[#050816] shadow-[0_28px_80px_rgba(16,185,129,0.2),0_0_48px_rgba(232,201,122,0.16)] -translate-y-1'
                        : 'border-emerald-300/30 bg-[#050816]/85 hover:border-amber-200/55 hover:-translate-y-0.5'
                    }`}
                  >
                    {/* Tall Monumental Portrait */}
                    <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#03050C] sm:aspect-[16/13]">
                      <PortraitImage
                        src={candidate.avatarUrl}
                        alt={candidate.displayName}
                        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/25 to-transparent"
                      />

                      {/* Ballot Numeral */}
                      <div className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-xl border border-amber-200/55 bg-[#04060E]/85 font-display text-2xl font-bold text-amber-100 backdrop-blur-sm tabular-nums">
                        {candidate.ballotNumber}
                      </div>

                      {/* Elected Honor Badge */}
                      <div className="absolute right-16 top-5 inline-flex items-center gap-1.5 rounded-xl border border-amber-200/60 bg-gradient-to-r from-emerald-900/90 to-teal-900/90 px-4 py-2 text-sm font-bold tracking-[0.18em] text-amber-100 shadow-[0_8px_24px_rgba(16,185,129,0.3)] backdrop-blur-sm">
                        <Award className="h-4 w-4 text-amber-200" aria-hidden="true" />
                        <span>{resultEntry?.statusLabel ?? '當選'}</span>
                      </div>

                      {/* Zoom Button */}
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxItem({
                            url: candidate.avatarUrl,
                            title: `${candidate.ballotNumber}號 ${candidate.displayName}`,
                          })
                        }
                        aria-label={`放大檢視 ${candidate.displayName} 大頭貼`}
                        className="absolute right-4 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#04060E]/75 text-slate-200 backdrop-blur-sm transition-colors hover:border-amber-200/60 hover:text-white cursor-zoom-in"
                      >
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </button>

                      {/* Bottom Floating Identity */}
                      <div className="absolute inset-x-0 bottom-0 px-7 pb-5">
                        <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.2em] text-emerald-200/95 tabular-nums">
                          <span>{candidate.ballotNumber}號候選人</span>
                          <span aria-hidden="true">·</span>
                          <span>選區：{candidate.constituency}</span>
                        </div>
                        <h3 className="font-display mt-1.5 text-3xl font-bold tracking-wider text-white lg:text-4xl">
                          {candidate.ballotName}
                        </h3>
                      </div>
                    </div>

                    {/* Monumental Vote Result Footer */}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() =>
                        handleSelectParliamentCandidate(candidate.ballotNumber)
                      }
                      className="flex flex-1 flex-col justify-between gap-5 px-7 py-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300/70"
                    >
                      <div className="flex w-full items-end justify-between gap-4 border-b border-indigo-300/12 pb-4">
                        <div>
                          <div className="text-xs tracking-[0.16em] text-slate-400">
                            正式得票率
                          </div>
                          <div className="mt-1 font-mono text-5xl font-bold leading-none text-emerald-200 tabular-nums">
                            {votePct}%
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-xs tracking-[0.16em] text-slate-400">
                            選舉結果
                          </div>
                          <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-amber-200/50 bg-emerald-950/55 px-3.5 py-1.5 text-sm font-bold tracking-[0.14em] text-amber-100">
                            <Trophy className="h-4 w-4 text-amber-200" aria-hidden="true" />
                            <span>當選</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex w-full items-center justify-between text-xs tracking-wider">
                        <span className="text-slate-400 tabular-nums">
                          經歷 {candidate.experiences.length} 項 · 政績{' '}
                          {candidate.achievements.length} 項 · 政見{' '}
                          {candidate.platforms.length} 項
                        </span>
                        <span
                          className={
                            isActive
                              ? 'font-semibold text-amber-200'
                              : 'text-emerald-300 group-hover:text-white'
                          }
                        >
                          {isActive ? '檔案檢視中 ▼' : '檢視完整檔案 →'}
                        </span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Grand Comparison Scoreboards: 正式結果 & 內參民調 */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Official Result Bar */}
              <div className="rounded-2xl border border-emerald-400/35 bg-[#060919]/85 p-7 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-300/15 pb-4">
                  <div className="flex items-center gap-3">
                    <Trophy
                      className="h-5 w-5 text-amber-200"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-xl font-bold tracking-wider text-white">
                      {FIRST_PARLIAMENT_RESULT.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-emerald-200 tabular-nums">
                    73.7% vs 26.3%（兩席皆當選）
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  <div
                    className="flex h-4 w-full overflow-hidden rounded-full bg-slate-900/90"
                    role="img"
                    aria-label="第一次中央議員民選結果：GameAgate636934 73.7% 當選，Wujimjin 26.3% 當選"
                  >
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400"
                      style={{ width: '73.7%' }}
                    />
                    <div
                      className="h-full bg-gradient-to-r from-amber-300 to-purple-400"
                      style={{ width: '26.3%' }}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {FIRST_PARLIAMENT_RESULT.entries.map((entry) => (
                      <div
                        key={entry.name}
                        className="flex items-center justify-between gap-3 rounded-xl border border-emerald-400/30 bg-emerald-950/20 px-4 py-3.5"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-amber-200/40 bg-[#03050C]">
                            <PortraitImage
                              src={entry.avatarUrl}
                              alt={entry.name}
                              className="h-full w-full"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate font-display text-sm font-bold text-white">
                              {entry.name}
                            </div>
                            <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-200">
                              <Award className="h-3 w-3" aria-hidden="true" />
                              {entry.statusLabel}
                            </span>
                          </div>
                        </div>
                        <span className="font-mono text-2xl font-bold text-emerald-200 tabular-nums shrink-0">
                          {entry.percentage}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Internal Poll Bar */}
              <div className="rounded-2xl border border-indigo-300/20 bg-[#060919]/85 p-7 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-300/15 pb-4">
                  <div className="flex items-center gap-3">
                    <BarChart3
                      className="h-5 w-5 text-blue-300"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-xl font-bold tracking-wider text-white">
                      {INTERNAL_POLL.title} · {INTERNAL_POLL.subtitle}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-slate-300 tabular-nums">
                    83% vs 17%
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  <div
                    className="flex h-4 w-full overflow-hidden rounded-full bg-slate-900/90"
                    role="img"
                    aria-label="斯和內參民調：GameAgate636934 83% 對 wujimjin 17%"
                  >
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 via-indigo-400 to-blue-300"
                      style={{ width: `${INTERNAL_POLL.results[0].percentage}%` }}
                    />
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-400"
                      style={{ width: `${INTERNAL_POLL.results[1].percentage}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {INTERNAL_POLL.results.map((item, idx) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between gap-3 rounded-xl border border-indigo-300/15 bg-[#04060E]/80 px-4 py-3.5"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-indigo-300/30 bg-[#03050C]">
                            <PortraitImage
                              src={item.avatarUrl}
                              alt={item.name}
                              className="h-full w-full"
                            />
                          </div>
                          <span className="truncate font-display text-sm font-bold text-white">
                            {item.name}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-2xl font-bold tabular-nums shrink-0 ${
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
            </div>

            {/* Grand Active Parliament Candidate Dossier */}
            <article
              key={activeParliamentCandidate.ballotNumber}
              className="overflow-hidden rounded-2xl border border-amber-200/25 bg-gradient-to-br from-[#090F26]/95 via-[#050816]/95 to-[#0D0A22]/95 shadow-[0_24px_80px_rgba(2,4,16,0.75)]"
            >
              {/* Top Hero Split: Giant Portrait + Candidate Identity */}
              <div className="grid grid-cols-1 border-b border-indigo-300/15 lg:grid-cols-[380px_1fr]">
                <div className="relative bg-[#03050C]">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        url: activeParliamentCandidate.avatarUrl,
                        title: `${activeParliamentCandidate.ballotNumber}號 ${activeParliamentCandidate.displayName}`,
                      })
                    }
                    aria-label={`放大檢視 ${activeParliamentCandidate.displayName} 大頭貼`}
                    className="group relative aspect-square w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[360px] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70"
                  >
                    <PortraitImage
                      src={activeParliamentCandidate.avatarUrl}
                      alt={activeParliamentCandidate.displayName}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#090F26]/65"
                    />
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#04060E]/80 px-3 py-1.5 text-xs text-slate-200 backdrop-blur-sm">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>放大檢視</span>
                    </span>
                  </button>
                </div>

                <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-[0.2em] text-amber-200/90 tabular-nums">
                    <span>{CURRENT_ELECTION.title}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeParliamentCandidate.ballotNumber}號議員</span>
                    <span aria-hidden="true">·</span>
                    <span>選區：{activeParliamentCandidate.constituency}</span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <h3 className="font-display text-3xl font-bold tracking-[0.1em] text-white sm:text-4xl lg:text-5xl">
                      {activeParliamentCandidate.displayName}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200/55 bg-emerald-950/60 px-3.5 py-1.5 text-sm font-bold tracking-[0.16em] text-amber-100">
                      <Award className="h-4 w-4 text-amber-200" aria-hidden="true" />
                      <span>當選</span>
                    </span>
                  </div>

                  <div className="mt-7 grid grid-cols-3 gap-4 border-t border-indigo-300/15 pt-6 max-w-lg">
                    <div>
                      <div className="text-xs text-slate-400">
                        {activeParliamentCandidate.ballotNumber === 2
                          ? '資歷'
                          : '經歷'}
                      </div>
                      <div className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
                        {activeParliamentCandidate.experiences.length}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">建設政績</div>
                      <div className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
                        {activeParliamentCandidate.achievements.length}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">核心政見</div>
                      <div className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
                        {activeParliamentCandidate.platforms.length}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lower Dossier Body */}
              <div className="space-y-10 p-7 md:p-10 lg:p-12">
                {/* 經歷 / 資歷 */}
                <div>
                  <h4 className="font-display text-xl font-semibold tracking-[0.14em] text-amber-100">
                    {activeParliamentCandidate.ballotNumber === 2
                      ? '資歷'
                      : '經歷'}
                  </h4>
                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {activeParliamentCandidate.experiences.map((exp) => (
                      <li
                        key={exp}
                        className="flex items-start gap-2.5 rounded-xl border border-indigo-300/14 bg-[#070B19]/80 px-4 py-3.5 text-sm text-slate-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-300/85"
                          aria-hidden="true"
                        />
                        <span>{exp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 政績 */}
                <div className="border-t border-indigo-300/12 pt-9">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="font-display text-xl font-semibold tracking-[0.14em] text-amber-100">
                        政績
                      </h4>
                      <p className="mt-1 text-xs text-slate-400 tabular-nums">
                        共列 {activeParliamentCandidate.achievements.length}{' '}
                        項過往建設與治理紀錄
                      </p>
                    </div>

                    {activeParliamentCandidate.achievements.length > 6 && (
                      <div className="relative w-full sm:w-72">
                        <Search
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          type="text"
                          value={achievementQuery}
                          onChange={(e) => setAchievementQuery(e.target.value)}
                          placeholder="搜尋政績關鍵字或編號…"
                          aria-label="搜尋政績"
                          className="w-full rounded-xl border border-indigo-300/20 bg-[#04060E] py-2.5 pl-10 pr-9 text-xs text-white placeholder:text-slate-500 focus:border-amber-200/55 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
                        />
                        {achievementQuery && (
                          <button
                            type="button"
                            onClick={() => setAchievementQuery('')}
                            aria-label="清除搜尋"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {filteredAchievements.length > 0 ? (
                    <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredAchievements.map((item) => (
                        <li
                          key={`${item.number}-${item.text}`}
                          className="flex items-baseline gap-3 rounded-xl border border-indigo-300/12 bg-[#060919]/80 px-4 py-3 text-sm text-slate-200"
                        >
                          <span className="font-mono text-xs font-semibold text-blue-300/90 tabular-nums shrink-0">
                            {String(item.number).padStart(2, '0')}.
                          </span>
                          <span className="leading-relaxed">{item.text}</span>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="mt-5 text-sm text-slate-400">
                      查無符合「{achievementQuery}」的政績項目。
                    </p>
                  )}
                </div>

                {/* 政見 */}
                <div className="border-t border-indigo-300/12 pt-9">
                  <h4 className="font-display text-xl font-semibold tracking-[0.14em] text-amber-100">
                    政見
                  </h4>
                  <div className="mt-5 space-y-3.5">
                    {activeParliamentCandidate.platforms.map((item, idx) => (
                      <div
                        key={`${idx}-${item.text}`}
                        className="flex flex-col gap-2 rounded-xl border border-indigo-300/18 bg-[#070B19]/85 px-6 py-4 sm:flex-row sm:items-baseline sm:gap-5"
                      >
                        {item.key && (
                          <span className="font-mono text-xs font-bold tracking-wider text-amber-200/95 shrink-0 min-w-[80px] tabular-nums">
                            {item.key}
                          </span>
                        )}
                        <p className="text-base leading-relaxed text-slate-100">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Extra Pledges */}
                {activeParliamentCandidate.extraPledges &&
                  activeParliamentCandidate.extraPledges.length > 0 && (
                    <div className="border-t border-indigo-300/12 pt-9">
                      <h4 className="font-display text-xl font-semibold tracking-[0.14em] text-amber-100">
                        競選倡議與承諾
                      </h4>
                      <ul className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                        {activeParliamentCandidate.extraPledges.map(
                          (pledge, idx) => (
                            <li
                              key={pledge}
                              className="flex items-baseline gap-3 rounded-xl border border-indigo-300/14 bg-[#060919]/80 px-5 py-3.5 text-sm leading-relaxed text-slate-200"
                            >
                              <span className="font-mono text-xs text-blue-300/85 tabular-nums shrink-0">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span>{pledge}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                {/* Campaign Statement / Declaration */}
                {(activeParliamentCandidate.statementLines.length > 0 ||
                  activeParliamentCandidate.closingSignature) && (
                  <div className="border-t border-indigo-300/12 pt-9">
                    <h4 className="font-display text-xl font-semibold tracking-[0.14em] text-amber-100">
                      參選宣言
                    </h4>
                    <div className="mt-5 rounded-2xl border border-amber-200/20 bg-gradient-to-br from-[#0A1026]/95 via-[#050816]/95 to-[#120D28]/95 px-7 py-8 md:px-10">
                      {activeParliamentCandidate.statementLines.length > 0 && (
                        <div className="space-y-2.5 text-base leading-loose text-indigo-100/95 md:text-lg">
                          {activeParliamentCandidate.statementLines.map(
                            (line) => (
                              <p key={line}>{line}</p>
                            )
                          )}
                        </div>
                      )}
                      {activeParliamentCandidate.closingSignature && (
                        <p className="font-display text-xl font-bold tracking-wider text-amber-100">
                          {activeParliamentCandidate.closingSignature}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </article>
          </div>
        )}
      </div>

      <ImageLightbox
        imageUrl={lightboxItem?.url ?? null}
        title={lightboxItem?.title ?? ''}
        onClose={() => setLightboxItem(null)}
      />
    </section>
  );
}
