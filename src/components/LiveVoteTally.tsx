import { useEffect, useMemo, useState } from 'react';
import { Check, CheckCircle2, Clock, Radio, Trophy } from 'lucide-react';
import {
  GOVERNOR_ELECTION,
  GOVERNOR_TOTAL_VALID_VOTES,
  GOVERNOR_VOTE_STAGES,
  VoteBatchStage,
} from '../data/electionData';

export type TallyPhase = 'waiting' | 'counting' | 'completed';

export interface GovernorLiveTallyState {
  nowMs: number;
  unlockedCount: number;
  phase: TallyPhase;
  votesByBallot: Record<number, number>;
  latestDeltas: Record<number, number>;
  latestStage: VoteBatchStage | null;
  totalVotes: number;
  totalValidVotes: number;
  progressPct: number;
  winnerBallotNumber: number | null;
  stages: VoteBatchStage[];
}

const SHORT_NAMES: Record<number, string> = {
  1: '蕾娜',
  2: 'wujimjin',
  3: 'Velo',
};

const BAR_GRADIENTS: Record<number, string> = {
  1: 'from-purple-500 via-fuchsia-400 to-amber-200',
  2: 'from-blue-600 via-sky-400 to-cyan-300',
  3: 'from-indigo-500 via-blue-400 to-emerald-300',
};

const ACCENT_RING: Record<number, string> = {
  1: 'border-purple-300/45',
  2: 'border-sky-300/45',
  3: 'border-indigo-300/45',
};

function partyBadgeClass(party?: string) {
  if (party === '自主黨') {
    return 'border-sky-300/40 bg-sky-950/55 text-sky-200';
  }
  return 'border-purple-300/35 bg-purple-950/55 text-purple-200';
}

export function formatUtc8Clock(ms: number): string {
  const formatter = new Intl.DateTimeFormat('zh-TW', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  return `${formatter.format(new Date(ms))} UTC+8`;
}

export function useGovernorLiveTally(): GovernorLiveTallyState {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return useMemo(() => {
    const stages = GOVERNOR_VOTE_STAGES;
    const unlockedStages = stages.filter((s) => nowMs >= s.timestampMs);
    const unlockedCount = unlockedStages.length;

    const votesByBallot: Record<number, number> = {};
    for (const c of GOVERNOR_ELECTION.candidates) {
      votesByBallot[c.ballotNumber] = 0;
    }

    for (const stage of unlockedStages) {
      for (const [ballotKey, delta] of Object.entries(stage.deltas)) {
        const ballotNum = Number(ballotKey);
        votesByBallot[ballotNum] = (votesByBallot[ballotNum] ?? 0) + delta;
      }
    }

    const totalVotes = Object.values(votesByBallot).reduce(
      (sum, v) => sum + v,
      0
    );
    const totalValidVotes = GOVERNOR_TOTAL_VALID_VOTES;
    const progressPct =
      totalValidVotes > 0
        ? Math.min((totalVotes / totalValidVotes) * 100, 100)
        : 0;

    const latestStage =
      unlockedCount > 0 ? unlockedStages[unlockedCount - 1] : null;
    const latestDeltas: Record<number, number> = latestStage
      ? latestStage.deltas
      : {};

    let phase: TallyPhase = 'waiting';
    if (unlockedCount >= stages.length) {
      phase = 'completed';
    } else if (unlockedCount > 0) {
      phase = 'counting';
    }

    let winnerBallotNumber: number | null = null;
    if (phase === 'completed' && totalVotes > 0) {
      const sorted = [...GOVERNOR_ELECTION.candidates].sort(
        (a, b) =>
          (votesByBallot[b.ballotNumber] ?? 0) -
          (votesByBallot[a.ballotNumber] ?? 0)
      );
      if (
        sorted.length >= 2 &&
        (votesByBallot[sorted[0].ballotNumber] ?? 0) >
          (votesByBallot[sorted[1].ballotNumber] ?? 0)
      ) {
        winnerBallotNumber = sorted[0].ballotNumber;
      }
    }

    return {
      nowMs,
      unlockedCount,
      phase,
      votesByBallot,
      latestDeltas,
      latestStage,
      totalVotes,
      totalValidVotes,
      progressPct,
      winnerBallotNumber,
      stages,
    };
  }, [nowMs]);
}

function formatDeltaSummary(deltas: Record<number, number>): string {
  return Object.entries(deltas)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([ballotKey, delta]) => {
      const name = SHORT_NAMES[Number(ballotKey)] ?? `${ballotKey}號`;
      return `${name} +${delta}`;
    })
    .join('、');
}

interface LiveVoteTallyPanelProps {
  tally: GovernorLiveTallyState;
}

export function LiveVoteTallyPanel({ tally }: LiveVoteTallyPanelProps) {
  const rankedCandidates = useMemo(() => {
    return [...GOVERNOR_ELECTION.candidates].sort((a, b) => {
      const diff =
        (tally.votesByBallot[b.ballotNumber] ?? 0) -
        (tally.votesByBallot[a.ballotNumber] ?? 0);
      if (diff !== 0) return diff;
      return a.ballotNumber - b.ballotNumber;
    });
  }, [tally.votesByBallot]);

  const phaseBadge =
    tally.phase === 'completed'
      ? {
          label: '開票完成',
          icon: <Trophy className="h-3.5 w-3.5" aria-hidden="true" />,
          className:
            'border-emerald-300/50 bg-emerald-950/60 text-emerald-200',
        }
      : tally.phase === 'counting'
        ? {
            label: '即時開票中',
            icon: <Radio className="h-3.5 w-3.5" aria-hidden="true" />,
            className: 'border-rose-400/60 bg-rose-950/70 text-rose-200',
          }
        : {
            label: '尚未開票',
            icon: <Clock className="h-3.5 w-3.5" aria-hidden="true" />,
            className: 'border-amber-300/45 bg-amber-950/55 text-amber-200',
          };

  const latestHeadline =
    tally.phase === 'completed'
      ? `開票完成・有效票 ${tally.totalValidVotes} 票已全數開出` +
        (tally.latestStage
          ? `（最終票數異動：${formatDeltaSummary(tally.latestStage.deltas)}）`
          : '')
      : tally.phase === 'counting' && tally.latestStage
        ? `最新開票速報：${formatDeltaSummary(tally.latestStage.deltas)}`
        : `尚未開始開票，三位候選人目前皆為 0 票（有效票共 ${tally.totalValidVotes} 票）`;

  return (
    <section
      aria-label="第二屆斯和府知事即時階段性開票看板"
      className="relative overflow-hidden rounded-2xl border border-amber-200/35 bg-gradient-to-b from-[#0C132E]/95 via-[#070B1E]/95 to-[#040610]/98 shadow-[0_24px_80px_rgba(2,4,16,0.8)]"
    >
      {/* Broadcast Top Accent Line */}
      <div
        aria-hidden="true"
        className={`h-[3px] w-full ${
          tally.phase === 'counting'
            ? 'bg-gradient-to-r from-rose-500 via-amber-300 to-rose-500'
            : tally.phase === 'completed'
              ? 'bg-gradient-to-r from-emerald-400 via-amber-200 to-emerald-400'
              : 'bg-gradient-to-r from-blue-500 via-amber-300 to-purple-500'
        }`}
      />

      {/* News Broadcast Header Bar */}
      <div className="flex flex-col gap-5 border-b border-indigo-300/18 bg-[#050816]/80 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-wrap items-center gap-3.5">
          <span
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-bold tracking-[0.16em] whitespace-nowrap ${phaseBadge.className}`}
          >
            {phaseBadge.icon}
            <span>{phaseBadge.label}</span>
          </span>
          <div>
            <h3 className="font-display text-xl font-bold tracking-[0.14em] text-white md:text-2xl">
              即時階段性開票中心
            </h3>
            <p className="mt-0.5 text-xs tracking-wider text-slate-300/85 tabular-nums">
              第二屆斯和府知事 ・ 有效票 {tally.totalValidVotes} 票
            </p>
          </div>
        </div>

        {/* Clock & Total Valid Votes Console */}
        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
          <div className="rounded-xl border border-indigo-300/20 bg-[#0A1026]/80 px-4 py-2.5">
            <div className="text-[10px] tracking-[0.18em] text-slate-400">
              目前時間（現實）
            </div>
            <div className="mt-0.5 font-mono text-xs font-semibold text-indigo-100 tabular-nums sm:text-sm">
              {formatUtc8Clock(tally.nowMs)}
            </div>
          </div>

          <div className="rounded-xl border border-blue-300/30 bg-blue-950/35 px-4 py-2.5">
            <div className="text-[10px] tracking-[0.18em] text-blue-200/85">
              已開出票數 / 有效票
            </div>
            <div className="mt-0.5 font-mono text-lg font-bold leading-tight text-white tabular-nums">
              {tally.totalVotes}
              <span className="mx-1 text-xs font-normal text-slate-400">/</span>
              <span className="text-base text-blue-200">
                {tally.totalValidVotes}
              </span>
              <span className="ml-1 text-xs font-medium text-blue-200">票</span>
            </div>
          </div>
        </div>
      </div>

      {/* Breaking Tally Banner */}
      <div
        className={`flex flex-wrap items-center gap-3 border-b border-indigo-300/15 px-6 py-3 md:px-8 ${
          tally.phase === 'counting'
            ? 'bg-rose-950/25'
            : tally.phase === 'completed'
              ? 'bg-emerald-950/25'
              : 'bg-indigo-950/30'
        }`}
      >
        <span
          className={`rounded px-2 py-0.5 text-[11px] font-bold tracking-[0.16em] whitespace-nowrap shrink-0 ${
            tally.phase === 'counting'
              ? 'bg-rose-500/85 text-white'
              : tally.phase === 'completed'
                ? 'bg-emerald-500/85 text-slate-950'
                : 'bg-amber-300/85 text-slate-950'
          }`}
        >
          {tally.phase === 'counting'
            ? '速報'
            : tally.phase === 'completed'
              ? '公告'
              : '說明'}
        </span>
        <p className="text-sm font-medium tracking-wide text-slate-100 tabular-nums">
          {latestHeadline}
        </p>
      </div>

      {/* Ranked TV-Broadcast Tally Board */}
      <div className="space-y-4 p-6 md:p-8">
        {rankedCandidates.map((candidate, index) => {
          const votes = tally.votesByBallot[candidate.ballotNumber] ?? 0;
          const pct =
            tally.totalVotes > 0 ? (votes / tally.totalVotes) * 100 : 0;
          const delta = tally.latestDeltas[candidate.ballotNumber] ?? 0;
          const isWinner = tally.winnerBallotNumber === candidate.ballotNumber;
          const isLeading =
            tally.totalVotes > 0 &&
            index === 0 &&
            votes >
              (tally.votesByBallot[rankedCandidates[1]?.ballotNumber] ?? -1);

          return (
            <div
              key={candidate.ballotNumber}
              className={`relative overflow-hidden rounded-xl border p-4 transition-all duration-500 sm:p-5 ${
                isWinner
                  ? 'border-emerald-400/85 bg-gradient-to-r from-emerald-950/55 via-[#081A1F] to-[#051117] shadow-[0_12px_44px_rgba(16,185,129,0.24)] ring-1 ring-inset ring-emerald-300/25'
                  : isLeading
                    ? 'border-purple-300/50 bg-gradient-to-r from-purple-950/30 via-[#091026] to-[#06091A]'
                    : 'border-indigo-300/18 bg-[#050816]/85'
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                {/* Left Identity */}
                <div className="flex min-w-0 items-center gap-4">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border font-mono text-lg font-bold tabular-nums ${
                      isWinner
                        ? 'border-emerald-300/85 bg-emerald-500 text-slate-950 shadow-[0_0_18px_rgba(16,185,129,0.45)]'
                        : isLeading
                          ? 'border-purple-300/60 bg-purple-500/20 text-purple-100'
                          : 'border-indigo-300/25 bg-slate-900/80 text-slate-300'
                    }`}
                    aria-label={
                      isWinner
                        ? '勝選'
                        : undefined
                    }
                  >
                    {isWinner ? (
                      <Check className="h-5 w-5 stroke-[3]" aria-hidden="true" />
                    ) : tally.totalVotes > 0 ? (
                      index + 1
                    ) : (
                      candidate.ballotNumber
                    )}
                  </div>

                  <div
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-[#03050C] sm:h-[72px] sm:w-[72px] ${
                      isWinner
                        ? 'border-emerald-300/90'
                        : ACCENT_RING[candidate.ballotNumber] ??
                          'border-indigo-300/35'
                    }`}
                  >
                    <img
                      src={candidate.avatarUrl}
                      alt={candidate.displayName}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {candidate.ballotNumber}號
                      </span>
                      {candidate.party && (
                        <span
                          className={`rounded border px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap ${partyBadgeClass(candidate.party)}`}
                        >
                          {candidate.party}
                        </span>
                      )}
                      {isWinner && (
                        <span className="inline-flex items-center gap-1 rounded border border-emerald-300/80 bg-emerald-500/25 px-2.5 py-0.5 text-[11px] font-bold text-emerald-100 whitespace-nowrap">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                          <span>當選</span>
                        </span>
                      )}
                      {!isWinner && isLeading && (
                        <span className="rounded border border-purple-300/50 bg-purple-500/20 px-2 py-0.5 text-[11px] font-bold text-purple-100 whitespace-nowrap">
                          領先
                        </span>
                      )}
                      {delta > 0 && tally.phase !== 'waiting' && (
                        <span className="rounded border border-rose-300/55 bg-rose-500/25 px-2 py-0.5 font-mono text-xs font-bold text-rose-100 tabular-nums whitespace-nowrap">
                          +{delta}
                        </span>
                      )}
                    </div>
                    <h4 className="font-display mt-1 truncate text-lg font-bold tracking-wider text-white sm:text-xl">
                      {candidate.ballotName}
                    </h4>
                  </div>
                </div>

                {/* Right Giant Numbers */}
                <div className="flex items-baseline justify-between gap-5 border-t border-indigo-300/12 pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <div className="text-[10px] tracking-[0.18em] text-slate-400">
                      得票率
                    </div>
                    <div
                      className={`font-mono text-xl font-semibold tabular-nums sm:text-2xl ${
                        isWinner ? 'text-emerald-200' : 'text-blue-200'
                      }`}
                    >
                      {pct.toFixed(1)}%
                    </div>
                  </div>
                  <div className="min-w-[84px] text-right">
                    <div className="text-[10px] tracking-[0.18em] text-slate-400">
                      累計票數
                    </div>
                    <div
                      className={`font-mono text-4xl font-bold leading-none tabular-nums sm:text-5xl ${
                        isWinner
                          ? 'text-emerald-200'
                          : votes > 0
                            ? 'text-white'
                            : 'text-slate-400'
                      }`}
                    >
                      {votes}
                      <span className="ml-1 text-sm font-medium text-slate-300">
                        票
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Animated Horizontal Vote Share Bar */}
              <div className="mt-4 h-4 w-full overflow-hidden rounded-full bg-slate-900/95 ring-1 ring-inset ring-indigo-300/10">
                <div
                  className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ease-out ${
                    isWinner
                      ? 'from-emerald-500 via-emerald-400 to-teal-200'
                      : BAR_GRADIENTS[candidate.ballotNumber] ??
                        'from-blue-500 to-cyan-300'
                  }`}
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Overall Valid Ballot Counting Progress (No Stage Times Listed) */}
      <div className="border-t border-indigo-300/15 bg-[#04060F]/85 px-6 py-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-display font-bold tracking-[0.18em] text-amber-100/95">
            開票進度
          </span>
          <span className="font-mono text-slate-300 tabular-nums">
            已開票 {tally.totalVotes} / {tally.totalValidVotes} 票（
            {tally.progressPct.toFixed(1)}%）
          </span>
        </div>
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-900/95 ring-1 ring-inset ring-indigo-300/12">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${
              tally.phase === 'completed'
                ? 'bg-gradient-to-r from-emerald-400 to-amber-200'
                : 'bg-gradient-to-r from-blue-500 via-indigo-400 to-amber-200'
            }`}
            style={{ width: `${tally.progressPct}%` }}
          />
        </div>
      </div>
    </section>
  );
}
