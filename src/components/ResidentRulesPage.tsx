import { useMemo, useState } from 'react';
import { ArrowLeft, ScrollText, Search } from 'lucide-react';
import {
  RESIDENT_RULES_CHAPTERS,
  RESIDENT_RULES_META,
} from '../data/recordsData';
import { FLAG_IMAGE_URL } from '../types/portal';
import { ImageLightbox } from './ImageLightbox';

interface ResidentRulesPageProps {
  onBackHome: () => void;
}

export function ResidentRulesPage({ onBackHome }: ResidentRulesPageProps) {
  const [flagBroken, setFlagBroken] = useState(false);
  const [flagZoomOpen, setFlagZoomOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return RESIDENT_RULES_CHAPTERS;
    return RESIDENT_RULES_CHAPTERS.filter((ch) => {
      const texts = [
        ch.title,
        ...(ch.items ?? []),
        ...(ch.paragraphs ?? []),
        ...(ch.subsections?.flatMap((s) => [s.heading, ...s.items]) ?? []),
      ];
      return texts.some((t) => t.toLowerCase().includes(q));
    });
  }, [searchQuery]);

  return (
    <section
      aria-labelledby="rules-heading"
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
            {!flagBroken && (
              <button
                type="button"
                onClick={() => setFlagZoomOpen(true)}
                aria-label="放大檢視斯和府旗"
                className="hidden sm:flex shrink-0 items-center justify-center rounded-lg border border-indigo-300/20 bg-[#060917]/85 p-2 shadow-[0_0_24px_rgba(99,102,241,0.22)] transition-colors hover:border-blue-400/50 cursor-zoom-in"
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
            )}

            <div>
              <p className="text-xs tracking-[0.2em] text-blue-300/85">
                斯和府 · Resident Rules
              </p>
              <h1
                id="rules-heading"
                className="font-display mt-2 text-3xl font-bold tracking-[0.12em] text-white md:text-5xl"
              >
                {RESIDENT_RULES_META.title}
              </h1>
            </div>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-950/50 text-purple-200 shrink-0">
            <ScrollText className="h-6 w-6" aria-hidden="true" />
          </div>
        </div>

        {/* Metadata Block */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-indigo-300/15 bg-[#060919]/80 p-5 text-sm text-slate-200 md:grid-cols-2">
          <div className="space-y-1.5">
            <div>
              <span className="text-slate-400">撰寫：</span>
              <span>{RESIDENT_RULES_META.author}</span>
            </div>
            <div>
              <span className="text-slate-400">查核：</span>
              <span>{RESIDENT_RULES_META.reviewers[0]}</span>
            </div>
            <div className="pl-10 text-slate-300">
              {RESIDENT_RULES_META.reviewers[1]}
            </div>
          </div>
          <div className="flex items-center text-xs leading-relaxed text-amber-200/90 md:justify-end">
            <span>{RESIDENT_RULES_META.hierarchyNote}</span>
          </div>
        </div>

        {/* Search & Chapter Quick Navigation */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {RESIDENT_RULES_CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="rounded-md border border-indigo-300/15 bg-slate-950/60 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-blue-400/45 hover:text-white"
              >
                {ch.title.split('、')[0]}
              </a>
            ))}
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
              placeholder="搜尋守則條文關鍵字"
              aria-label="搜尋守則條文關鍵字"
              className="w-full rounded-lg border border-indigo-300/20 bg-[#050816]/85 py-2 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
            />
          </div>
        </div>

        {/* Chapters */}
        <div className="mt-8 space-y-5">
          {filteredChapters.length === 0 ? (
            <div className="rounded-xl border border-indigo-300/15 bg-[#060919]/75 px-6 py-10 text-center text-sm text-slate-400">
              查無符合「{searchQuery}」的守則條文
            </div>
          ) : (
            filteredChapters.map((chapter) => (
              <article
                key={chapter.id}
                id={chapter.id}
                className="rounded-xl border border-indigo-300/18 bg-[#060919]/80 p-6 md:p-7"
              >
                <h2 className="font-display border-b border-indigo-300/12 pb-3 text-xl font-semibold tracking-wider text-blue-100">
                  {chapter.title}
                </h2>

                {chapter.items && (
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-200/95 md:text-base">
                    {chapter.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}

                {chapter.subsections && (
                  <div className="mt-4 space-y-5">
                    {chapter.subsections.map((sub) => (
                      <div key={sub.heading}>
                        <h3 className="text-sm font-semibold tracking-wider text-indigo-200">
                          {sub.heading}
                        </h3>
                        <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-200/95 md:text-base">
                          {sub.items.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {chapter.paragraphs && (
                  <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-200/95 md:text-base">
                    {chapter.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                )}
              </article>
            ))
          )}
        </div>

        {/* Revision History */}
        <div className="mt-8 rounded-xl border border-indigo-300/15 bg-[#050816]/85 p-5 text-xs text-slate-400">
          <div className="mb-2 font-medium text-slate-300">修訂紀錄</div>
          <ul className="space-y-1 font-mono tabular-nums">
            {RESIDENT_RULES_META.revisions.map((rev, idx) => (
              <li key={idx}>{rev}</li>
            ))}
          </ul>
        </div>
      </div>

      <ImageLightbox
        imageUrl={flagZoomOpen ? FLAG_IMAGE_URL : null}
        title="斯和府旗"
        onClose={() => setFlagZoomOpen(false)}
      />
    </section>
  );
}
