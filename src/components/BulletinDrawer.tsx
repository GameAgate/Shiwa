import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { BULLETIN_IMAGES, PortalSectionId } from '../types/portal';

interface BulletinDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigate?: (section: PortalSectionId) => void;
}

export function BulletinDrawer({ open, onClose }: BulletinDrawerProps) {
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomIndex !== null) {
          setZoomIndex(null);
        } else {
          onClose();
        }
      } else if (zoomIndex !== null && e.key === 'ArrowLeft') {
        setZoomIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev));
      } else if (zoomIndex !== null && e.key === 'ArrowRight') {
        setZoomIndex((prev) =>
          prev !== null && prev < BULLETIN_IMAGES.length - 1 ? prev + 1 : prev
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, zoomIndex, onClose]);

  if (!open) return null;

  const zoomedItem = zoomIndex !== null ? BULLETIN_IMAGES[zoomIndex] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bulletin-drawer-title"
      onClick={() => {
        setZoomIndex(null);
        onClose();
      }}
    >
      <div
        className="aurora-glass-card relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-indigo-300/25 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-indigo-300/15 px-6 py-4 md:px-8 md:py-5">
          <div>
            <p className="text-xs tracking-[0.2em] text-blue-300/80">
              OFFICIAL ARCHIVE · 第 1 至 20 號
            </p>
            <h2
              id="bulletin-drawer-title"
              className="font-display mt-1 text-2xl font-semibold tracking-wider text-white"
            >
              斯和府公告
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setZoomIndex(null);
              onClose();
            }}
            aria-label="關閉公告視窗"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-indigo-300/20 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Sequential 1–20 Bulletin Gallery */}
        <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BULLETIN_IMAGES.map((item, idx) => (
              <figure
                key={item.order}
                className="group flex flex-col overflow-hidden rounded-xl border border-indigo-300/18 bg-[#050816]/85 transition-colors duration-200 hover:border-blue-400/50"
              >
                <div className="flex items-center justify-between border-b border-indigo-300/12 px-4 py-2.5 text-xs">
                  <span className="font-mono text-blue-300/90 tabular-nums">
                    公告 {String(item.order).padStart(2, '0')} / 20
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomIndex(idx)}
                    className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white cursor-pointer"
                    aria-label={`放大檢視 ${item.alt}`}
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>放大</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setZoomIndex(idx)}
                  className="relative overflow-hidden bg-[#03050D] p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-zoom-in"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full rounded-md object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </button>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox for zoomed announcement with Prev/Next */}
      {zoomedItem && zoomIndex !== null && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/90 p-4 md:p-8"
          onClick={(e) => {
            e.stopPropagation();
            setZoomIndex(null);
          }}
        >
          <div
            className="relative flex max-h-[94vh] max-w-4xl flex-col overflow-hidden rounded-2xl border border-indigo-300/30 bg-[#060917] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-indigo-300/15 px-5 py-3.5">
              <span className="font-mono text-sm text-blue-200 tabular-nums">
                {zoomedItem.alt}（{zoomedItem.order} / {BULLETIN_IMAGES.length}）
              </span>
              <button
                type="button"
                onClick={() => setZoomIndex(null)}
                aria-label="關閉放大公告"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-300/20 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-center overflow-auto p-4">
              <img
                src={zoomedItem.src}
                alt={zoomedItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-indigo-300/15 px-5 py-3">
              <button
                type="button"
                disabled={zoomIndex === 0}
                onClick={() => setZoomIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-indigo-300/20 px-4 py-2 text-xs font-medium text-indigo-100 transition-colors hover:border-blue-400/50 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>上一則</span>
              </button>

              <button
                type="button"
                disabled={zoomIndex === BULLETIN_IMAGES.length - 1}
                onClick={() =>
                  setZoomIndex((prev) =>
                    prev !== null && prev < BULLETIN_IMAGES.length - 1 ? prev + 1 : prev
                  )
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-indigo-300/20 px-4 py-2 text-xs font-medium text-indigo-100 transition-colors hover:border-blue-400/50 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>下一則</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
