import { useState } from 'react';
import { Camera, Maximize2 } from 'lucide-react';
import { SHOWCASE_GALLERY } from '../data/prefectureData';
import { ImageLightbox } from './ImageLightbox';

export function ShowcaseGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeItem = activeIndex !== null ? SHOWCASE_GALLERY[activeIndex] : null;

  return (
    <section
      aria-labelledby="showcase-gallery-heading"
      className="mt-14 w-full"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-indigo-300/15 pb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-indigo-300/25 bg-indigo-950/55 text-blue-200 shrink-0">
            <Camera className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] tracking-[0.2em] text-blue-300/80">
              SHIWA SCENERY ARCHIVE
            </p>
            <h2
              id="showcase-gallery-heading"
              className="font-display mt-0.5 text-2xl font-bold tracking-[0.14em] text-white"
            >
              圖片展示區
            </h2>
          </div>
        </div>

        <span className="text-xs text-slate-400 tabular-nums">
          共 {SHOWCASE_GALLERY.length} 幅實景 · 點擊圖片可自由放大檢視
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SHOWCASE_GALLERY.map((item, idx) => (
          <figure
            key={item.id}
            className="group aurora-glass-card flex flex-col overflow-hidden rounded-2xl border border-indigo-300/18 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/50 hover:shadow-[0_12px_36px_rgba(37,99,235,0.18)]"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`放大檢視 ${item.title}`}
              className="relative aspect-video w-full overflow-hidden bg-[#03050D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-zoom-in"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-indigo-300/25 bg-[#04060E]/80 px-2.5 py-1 text-[11px] font-medium text-indigo-100 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>放大</span>
              </span>
            </button>

            <figcaption className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="font-display truncate text-sm font-semibold tracking-wider text-slate-100">
                {item.title}
              </span>
              <span className="font-mono text-[11px] text-blue-300/80 tabular-nums shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <ImageLightbox
        imageUrl={activeItem?.src ?? null}
        title={activeItem?.title ?? ''}
        counterLabel={
          activeItem && activeIndex !== null
            ? `第 ${activeIndex + 1} / ${SHOWCASE_GALLERY.length} 張`
            : undefined
        }
        onClose={() => setActiveIndex(null)}
        hasPrev={activeIndex !== null && activeIndex > 0}
        hasNext={activeIndex !== null && activeIndex < SHOWCASE_GALLERY.length - 1}
        onPrev={() =>
          setActiveIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))
        }
        onNext={() =>
          setActiveIndex((prev) =>
            prev !== null && prev < SHOWCASE_GALLERY.length - 1 ? prev + 1 : prev
          )
        }
      />
    </section>
  );
}
