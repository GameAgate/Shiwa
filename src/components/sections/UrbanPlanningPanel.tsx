import { useState } from 'react';
import { ExternalLink, Maximize2, Map } from 'lucide-react';
import {
  ADMINISTRATIVE_REGIONS,
  HIGHWAY_MAP,
  MapRegionItem,
  ZONING_CITIES,
} from '../../data/prefectureData';
import { ImageLightbox } from '../ImageLightbox';

interface UrbanPlanningPanelProps {
  activeSubId: string;
}

export function UrbanPlanningPanel({ activeSubId }: UrbanPlanningPanelProps) {
  const [selectedAdminId, setSelectedAdminId] = useState<string>(ADMINISTRATIVE_REGIONS[0].id);
  const [selectedCityId, setSelectedCityId] = useState<string>(ZONING_CITIES[0].id);
  const [lightboxItem, setLightboxItem] = useState<{ url: string; title: string } | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const markBroken = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  const renderMapViewer = (item: MapRegionItem) => {
    const hasValidImage = Boolean(item.imageUrl) && !brokenImages[item.id];

    return (
      <div className="mt-6 rounded-xl border border-indigo-300/18 bg-[#050816]/85 p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-indigo-300/12 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-blue-300/80">
              <span>{item.label}</span>
              {item.subtitle && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-indigo-200">{item.subtitle}</span>
                </>
              )}
              {item.description && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-300">{item.description}</span>
                </>
              )}
            </div>
            <h3 className="font-display mt-1 text-xl font-semibold tracking-wider text-white">
              {item.alt}
            </h3>
          </div>

          {hasValidImage && item.imageUrl && (
            <button
              type="button"
              onClick={() => setLightboxItem({ url: item.imageUrl!, title: `${item.label}${item.subtitle ? ` · ${item.subtitle}` : ''}` })}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-indigo-300/25 bg-indigo-950/60 px-4 py-2 text-xs font-medium text-indigo-100 transition-colors hover:border-blue-400/55 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>放大檢視圖資</span>
            </button>
          )}
        </div>

        <div className="mt-5">
          {hasValidImage && item.imageUrl ? (
            <button
              type="button"
              onClick={() => setLightboxItem({ url: item.imageUrl!, title: `${item.label}${item.subtitle ? ` · ${item.subtitle}` : ''}` })}
              className="group relative block w-full overflow-hidden rounded-xl border border-indigo-300/15 bg-[#03050D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-zoom-in"
            >
              <img
                src={item.imageUrl}
                alt={item.alt}
                referrerPolicy="no-referrer"
                onError={() => markBroken(item.id)}
                className="max-h-[580px] w-full object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </button>
          ) : brokenImages[item.id] ? (
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-indigo-300/20 bg-slate-950/50 px-6 py-12 text-center">
              <Map className="h-8 w-8 text-indigo-300/60" aria-hidden="true" />
              <p className="font-display mt-3 text-lg font-medium tracking-wider text-slate-200">
                {item.label}
                {item.subtitle ? `（${item.subtitle}）` : ''}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                圖片載入失敗，請稍後重試
              </p>
            </div>
          ) : (
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-indigo-300/20 bg-slate-950/50 px-6 py-12 text-center">
              <Map className="h-8 w-8 text-indigo-300/60" aria-hidden="true" />
              <p className="font-display mt-3 text-lg font-medium tracking-wider text-slate-200">
                {item.label}（{item.subtitle ?? '都市計畫圖'}）
              </p>
              <p className="mt-2 text-xs text-slate-400">
                此分區之都市計畫圖資尚待補齊建檔，敬請留意後續府政更新。
              </p>
            </div>
          )}
        </div>
      </div>
    );
  };

  if (activeSubId === 'road-map') {
    return (
      <div className="mt-8 flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-indigo-300/18 bg-[#060919]/80 px-6 py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-950/60 text-blue-300">
          <Map className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="font-display mt-4 text-2xl font-semibold tracking-wider text-white">
          道路圖
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300/85">
          前往維爾多導航系統，線上瀏覽完整道路圖與路線規劃。
        </p>
        <a
          href="https://gameagate.github.io/verdomap/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-semibold tracking-wider text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap"
        >
          <span>開啟維爾多導航</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
        <p className="mt-3 font-mono text-xs text-slate-400">
          https://gameagate.github.io/verdomap/
        </p>
      </div>
    );
  }

  if (activeSubId === 'highway-map') {
    return (
      <>
        {renderMapViewer(HIGHWAY_MAP)}
        <ImageLightbox
          imageUrl={lightboxItem?.url ?? null}
          title={lightboxItem?.title ?? ''}
          onClose={() => setLightboxItem(null)}
        />
      </>
    );
  }

  if (activeSubId === 'administrative-divisions') {
    const activeRegion =
      ADMINISTRATIVE_REGIONS.find((r) => r.id === selectedAdminId) ?? ADMINISTRATIVE_REGIONS[0];

    return (
      <div className="mt-8">
        <div className="mb-4 text-xs tracking-wider text-blue-200/80">
          請選擇行政區劃圖資
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ADMINISTRATIVE_REGIONS.map((region) => {
            const isActive = region.id === activeRegion.id;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => setSelectedAdminId(region.id)}
                aria-pressed={isActive}
                className={`min-h-[52px] rounded-xl border px-4 py-3 text-center font-display text-base font-semibold tracking-wider transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap ${
                  isActive
                    ? 'border-blue-400/65 bg-gradient-to-r from-blue-900/75 via-indigo-900/75 to-purple-900/75 text-white shadow-[0_6px_22px_rgba(59,130,246,0.22)]'
                    : 'border-indigo-300/18 bg-slate-950/50 text-slate-300 hover:border-indigo-300/40 hover:text-white'
                }`}
              >
                {region.label}
              </button>
            );
          })}
        </div>

        {renderMapViewer(activeRegion)}

        <ImageLightbox
          imageUrl={lightboxItem?.url ?? null}
          title={lightboxItem?.title ?? ''}
          onClose={() => setLightboxItem(null)}
        />
      </div>
    );
  }

  // zoning-plan
  const activeCity = ZONING_CITIES.find((c) => c.id === selectedCityId) ?? ZONING_CITIES[0];

  return (
    <div className="mt-8">
      <div className="mb-4 text-xs tracking-wider text-blue-200/80">
        請選擇城市分區都市計畫
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {ZONING_CITIES.map((city) => {
          const isActive = city.id === activeCity.id;
          return (
            <button
              key={city.id}
              type="button"
              onClick={() => setSelectedCityId(city.id)}
              aria-pressed={isActive}
              className={`flex min-h-[68px] flex-col items-start justify-center rounded-xl border px-4 py-3 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                isActive
                  ? 'border-blue-400/65 bg-gradient-to-br from-blue-900/75 via-indigo-900/75 to-purple-900/75 text-white shadow-[0_6px_22px_rgba(59,130,246,0.22)]'
                  : 'border-indigo-300/18 bg-slate-950/50 text-slate-300 hover:border-indigo-300/40 hover:text-white'
              }`}
            >
              <span className="font-display text-base font-semibold tracking-wider whitespace-nowrap">
                {city.label}
              </span>
              {(city.subtitle || city.description) && (
                <span
                  className={`mt-1 text-xs leading-snug ${
                    isActive ? 'text-blue-200' : 'text-slate-400'
                  }`}
                >
                  {[city.subtitle, city.description].filter(Boolean).join(' · ')}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {renderMapViewer(activeCity)}

      <ImageLightbox
        imageUrl={lightboxItem?.url ?? null}
        title={lightboxItem?.title ?? ''}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
