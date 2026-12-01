import { useState } from 'react';
import { ArrowLeft, Map, Maximize2, Route, TrainFront } from 'lucide-react';
import { TRANSPORT_MAPS } from '../data/prefectureData';
import { FLAG_IMAGE_URL } from '../types/portal';
import { ImageLightbox } from './ImageLightbox';
import { MetroRoutePlanner } from './MetroRoutePlanner';

interface TransportPageProps {
  onBackHome: () => void;
}

export function TransportPage({ onBackHome }: TransportPageProps) {
  const [flagBroken, setFlagBroken] = useState(false);
  const [selectedMapId, setSelectedMapId] = useState<string>(TRANSPORT_MAPS[0].id);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [lightboxItem, setLightboxItem] = useState<{
    url: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const activeMap =
    TRANSPORT_MAPS.find((item) => item.id === selectedMapId) ?? TRANSPORT_MAPS[0];
  const hasValidImage = Boolean(activeMap.imageUrl) && !brokenImages[activeMap.id];

  return (
    <section
      aria-labelledby="transport-heading"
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
                onClick={() =>
                  setLightboxItem({ url: FLAG_IMAGE_URL, title: '斯和府旗' })
                }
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
                斯和府 · Transportation
              </p>
              <h1
                id="transport-heading"
                className="font-display mt-2 text-3xl font-bold tracking-[0.12em] text-white md:text-5xl"
              >
                交通
              </h1>
            </div>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-950/60 text-sky-300 shrink-0">
            <TrainFront className="h-6 w-6" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-slate-200/90 md:text-base">
            斯和府軌道與大眾運輸路網總覽，提供斯和地鐵圖、車站列表圖及服鐵圖查閱與自由縮放檢視，並內建斯和地鐵路線規劃系統。
          </p>
          <a
            href="#metro-route-planner"
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-blue-400/45 bg-indigo-950/65 px-4 py-2 text-xs font-medium text-blue-100 transition-colors hover:border-blue-300/70 hover:text-white whitespace-nowrap shrink-0"
          >
            <Route className="h-3.5 w-3.5" aria-hidden="true" />
            <span>前往路線規劃系統</span>
          </a>
        </div>

        {/* Sub-section Heading: 地鐵 */}
        <div className="mt-8">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-indigo-300/15 pb-3">
            <h2 className="font-display text-xl font-semibold tracking-wider text-white">
              地鐵
            </h2>
            <span className="text-xs text-slate-400">
              斯和地鐵圖 · 車站列表圖 · 服鐵圖
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {TRANSPORT_MAPS.map((mapItem) => {
              const isActive = mapItem.id === activeMap.id;
              return (
                <button
                  key={mapItem.id}
                  type="button"
                  onClick={() => setSelectedMapId(mapItem.id)}
                  aria-pressed={isActive}
                  className={`flex min-h-[72px] flex-col items-start justify-center rounded-xl border px-5 py-3.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    isActive
                      ? 'border-blue-400/65 bg-gradient-to-br from-blue-900/75 via-indigo-900/75 to-purple-900/75 text-white shadow-[0_6px_22px_rgba(59,130,246,0.22)]'
                      : 'border-indigo-300/18 bg-slate-950/50 text-slate-300 hover:border-indigo-300/40 hover:text-white'
                  }`}
                >
                  <span className="font-display text-lg font-semibold tracking-wider whitespace-nowrap">
                    {mapItem.label}
                  </span>
                  {mapItem.subtitle && (
                    <span
                      className={`mt-1 text-xs ${
                        isActive ? 'text-blue-200' : 'text-slate-400'
                      }`}
                    >
                      {mapItem.subtitle}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Map Viewer */}
          <div className="mt-6 rounded-xl border border-indigo-300/18 bg-[#050816]/85 p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-indigo-300/12 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-blue-300/85">
                  <span>{activeMap.label}</span>
                  {activeMap.subtitle && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-indigo-200">{activeMap.subtitle}</span>
                    </>
                  )}
                </div>
                <h3 className="font-display mt-1 text-xl font-semibold tracking-wider text-white">
                  {activeMap.alt}
                </h3>
                {activeMap.description && (
                  <p className="mt-1 text-xs text-slate-300/85">{activeMap.description}</p>
                )}
              </div>

              {hasValidImage && activeMap.imageUrl && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      url: activeMap.imageUrl!,
                      title: activeMap.label,
                      subtitle: activeMap.subtitle,
                    })
                  }
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-indigo-300/25 bg-indigo-950/60 px-4 py-2 text-xs font-medium text-indigo-100 transition-colors hover:border-blue-400/55 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>放大檢視圖資</span>
                </button>
              )}
            </div>

            <div className="mt-5">
              {hasValidImage && activeMap.imageUrl ? (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      url: activeMap.imageUrl!,
                      title: activeMap.label,
                      subtitle: activeMap.subtitle,
                    })
                  }
                  className="group relative block w-full overflow-hidden rounded-xl border border-indigo-300/15 bg-[#03050D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-zoom-in"
                >
                  <img
                    src={activeMap.imageUrl}
                    alt={activeMap.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [activeMap.id]: true }))
                    }
                    className="max-h-[600px] w-full object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </button>
              ) : (
                <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-indigo-300/20 bg-slate-950/50 px-6 py-12 text-center">
                  <Map className="h-8 w-8 text-indigo-300/60" aria-hidden="true" />
                  <p className="font-display mt-3 text-lg font-medium tracking-wider text-slate-200">
                    {activeMap.label}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">圖片載入失敗，請稍後重試</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <MetroRoutePlanner />
      </div>

      <ImageLightbox
        imageUrl={lightboxItem?.url ?? null}
        title={lightboxItem?.title ?? ''}
        subtitle={lightboxItem?.subtitle}
        onClose={() => setLightboxItem(null)}
      />
    </section>
  );
}
