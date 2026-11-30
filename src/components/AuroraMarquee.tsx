import { useMemo, useState } from 'react';
import { Radio, RefreshCw } from 'lucide-react';
import { MARQUEE_MESSAGES } from '../data/recordsData';

function shuffleMessages(items: string[]): string[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function AuroraMarquee() {
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const orderedMessages = useMemo(() => {
    void shuffleSeed;
    return shuffleMessages(MARQUEE_MESSAGES);
  }, [shuffleSeed]);

  return (
    <div
      className="w-full overflow-hidden rounded-xl border border-indigo-300/20 bg-[#06091A]/80 shadow-[0_10px_32px_rgba(37,99,235,0.14)] backdrop-blur-md"
      role="region"
      aria-label="斯和府隨機政令跑馬燈"
    >
      <div className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
        <div className="flex items-center gap-2 border-r border-indigo-300/18 pr-3 text-xs font-medium tracking-wider text-blue-300 shrink-0">
          <Radio className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
          <span className="whitespace-nowrap">政令宣導</span>
        </div>

        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
          <div className="animate-aurora-marquee flex w-max items-center gap-12 whitespace-nowrap text-xs text-slate-200/90 sm:text-sm">
            {[...orderedMessages, ...orderedMessages].map((msg, idx) => (
              <span key={`${shuffleSeed}-${idx}`} className="inline-flex items-center gap-4">
                <span>{msg}</span>
                <span className="text-indigo-400/55" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShuffleSeed((s) => s + 1)}
          title="重新隨機排序跑馬燈"
          aria-label="重新隨機排序跑馬燈"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-indigo-300/20 bg-indigo-950/60 text-indigo-200 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 shrink-0 cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
