import { useState } from 'react';
import { ArrowLeft, Check, Copy, Music } from 'lucide-react';
import { PREFECTURE_ANTHEM_STANZAS } from '../data/recordsData';
import { FLAG_IMAGE_URL } from '../types/portal';
import { ImageLightbox } from './ImageLightbox';

interface PrefectureAnthemPageProps {
  onBackHome: () => void;
}

export function PrefectureAnthemPage({ onBackHome }: PrefectureAnthemPageProps) {
  const [flagBroken, setFlagBroken] = useState(false);
  const [flagZoomOpen, setFlagZoomOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyLyrics = async () => {
    const fullText = PREFECTURE_ANTHEM_STANZAS.map((stanza) => stanza.join('\n')).join('\n\n');
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-labelledby="anthem-heading"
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
                斯和府 · Prefecture Anthem
              </p>
              <h1
                id="anthem-heading"
                className="font-display mt-2 text-3xl font-bold tracking-[0.12em] text-white md:text-5xl"
              >
                府歌
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyLyrics}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-indigo-300/25 bg-indigo-950/60 px-4 py-2 text-xs font-medium text-indigo-100 transition-colors hover:border-blue-400/55 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                  <span>已複製歌詞</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>複製歌詞</span>
                </>
              )}
            </button>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-950/60 text-blue-300 shrink-0">
              <Music className="h-6 w-6" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-indigo-300/18 bg-[#060919]/85 px-6 py-8 md:px-10 md:py-10">
          <div className="mx-auto max-w-2xl space-y-8 text-center">
            {PREFECTURE_ANTHEM_STANZAS.map((stanza, sIdx) => (
              <div key={sIdx} className="space-y-3">
                {stanza.map((line, lIdx) => (
                  <p
                    key={lIdx}
                    className="font-display text-lg leading-relaxed tracking-wider text-slate-100 md:text-xl"
                  >
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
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
