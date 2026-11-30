import { Lock } from 'lucide-react';
import { OFFICIALS_HISTORY } from '../../data/prefectureData';

interface HistoryPanelProps {
  activeSubId: string;
}

export function HistoryPanel({ activeSubId }: HistoryPanelProps) {
  if (activeSubId === 'prefecture-history') {
    return (
      <div className="mt-8 flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-indigo-300/18 bg-[#060919]/80 px-6 py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-300/20 bg-indigo-950/60 text-indigo-300">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="font-display mt-4 text-2xl font-semibold tracking-wider text-white">
          縣府歷史
        </h2>
        <p className="mt-2 text-sm text-slate-300/85">未開放</p>
      </div>
    );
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
