import { Award, Sparkles } from 'lucide-react';
import { HONOR_ROLL_ENTRIES } from '../data/recordsData';

export function HonorRollSection() {
  return (
    <section
      aria-labelledby="honor-roll-heading"
      className="relative mt-8 w-full overflow-hidden rounded-2xl border border-amber-300/35 bg-gradient-to-br from-[#230E14]/88 via-[#0B0E22]/92 to-[#1D1508]/88 px-6 py-7 shadow-[0_20px_64px_rgba(2,4,16,0.75)] md:px-8 md:py-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-300/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-40 w-[560px] -translate-x-1/2 rounded-full bg-gradient-to-r from-red-500/12 via-amber-400/14 to-red-500/12 blur-3xl"
      />

      <div className="relative flex flex-col gap-3 border-b border-amber-200/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-300/45 bg-amber-500/15 text-amber-200 shadow-[0_0_24px_rgba(245,158,11,0.22)]">
            <Award className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-amber-200/80">
              HONOR ROLL
            </p>
            <h2
              id="honor-roll-heading"
              className="font-display text-2xl font-bold tracking-[0.16em] text-white md:text-3xl"
            >
              榮譽榜
            </h2>
          </div>
        </div>

        <span className="text-xs font-medium tracking-wider text-amber-200/85">
          （非府聽正式言論）
        </span>
      </div>

      <ol className="relative mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {HONOR_ROLL_ENTRIES.map((entry) => (
          <li
            key={entry.id}
            className="flex items-start gap-4 rounded-xl border border-amber-200/20 bg-[#050816]/75 px-5 py-4 transition-colors hover:border-amber-300/45"
          >
            <span className="inline-flex min-w-[60px] shrink-0 items-center justify-center rounded-lg border border-amber-300/35 bg-amber-500/12 px-2.5 py-1.5 font-mono text-xs font-bold tracking-wider text-amber-200 tabular-nums">
              {entry.date}
            </span>
            <div className="flex min-w-0 items-start gap-2 pt-0.5">
              <Sparkles
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-300/80"
                aria-hidden="true"
              />
              <p className="text-sm font-medium leading-relaxed text-amber-50 md:text-[15px]">
                {entry.message}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
