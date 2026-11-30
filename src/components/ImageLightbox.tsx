import { useEffect, useState, WheelEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface ImageLightboxProps {
  imageUrl: string | null;
  title: string;
  subtitle?: string;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  counterLabel?: string;
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.25;

export function ImageLightbox({
  imageUrl,
  title,
  subtitle,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  counterLabel,
}: ImageLightboxProps) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setZoom(1);
  }, [imageUrl]);

  useEffect(() => {
    if (!imageUrl) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
      } else if (e.key === '-' || e.key === '_') {
        setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
      } else if (e.key === '0') {
        setZoom(1);
      } else if (e.key === 'ArrowLeft' && onPrev && hasPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext && hasNext) {
        onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [imageUrl, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!imageUrl) return null;

  const handleZoomIn = () =>
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const handleZoomOut = () =>
    setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const handleReset = () => setZoom(1);

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    if (e.deltaY < 0) {
      handleZoomIn();
    } else {
      handleZoomOut();
    }
  };

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/88 p-3 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-[96vw] flex-col overflow-hidden rounded-2xl border border-indigo-300/25 bg-[#060917] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar with Title + Zoom Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-300/15 px-4 py-3 md:px-6">
          <div className="min-w-0">
            <h3 className="font-display truncate text-sm font-semibold tracking-wider text-white md:text-base">
              {title}
            </h3>
            {(subtitle || counterLabel) && (
              <p className="mt-0.5 text-xs text-blue-300/80 tabular-nums">
                {[counterLabel, subtitle].filter(Boolean).join(' · ')}
              </p>
            )}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="inline-flex items-center rounded-lg border border-indigo-300/20 bg-[#04060E]/85 p-1"
              role="group"
              aria-label="圖片縮放控制"
            >
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= MIN_ZOOM}
                aria-label="縮小圖片"
                title="縮小 (-)"
                className="flex h-8 w-8 items-center justify-center rounded text-slate-300 transition-colors hover:bg-indigo-950/70 hover:text-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="min-w-[48px] text-center font-mono text-xs font-semibold text-blue-200 tabular-nums">
                {Math.round(zoom * 100)}%
              </span>

              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= MAX_ZOOM}
                aria-label="放大圖片"
                title="放大 (+)"
                className="flex h-8 w-8 items-center justify-center rounded text-slate-300 transition-colors hover:bg-indigo-950/70 hover:text-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                disabled={zoom === 1}
                aria-label="重設為原始大小"
                title="重設大小 (0)"
                className="flex h-8 items-center gap-1 rounded px-2 text-xs text-slate-300 transition-colors hover:bg-indigo-950/70 hover:text-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">重設</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="關閉放大圖"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-300/20 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable & Zoomable Image Viewport */}
        <div
          className="flex-1 overflow-auto bg-[#03050D] p-3 md:p-6"
          onWheel={handleWheel}
        >
          <div className="flex min-h-full min-w-full items-center justify-center">
            <img
              src={imageUrl}
              alt={title}
              referrerPolicy="no-referrer"
              onClick={() => setZoom((z) => (z < 2 ? 2 : 1))}
              title="點擊切換放大檢視"
              className="rounded-lg object-contain transition-[width,max-height] duration-150 cursor-zoom-in"
              style={
                zoom === 1
                  ? { maxHeight: '76vh', maxWidth: '100%', width: 'auto' }
                  : {
                      width: `${zoom * 100}%`,
                      maxWidth: 'none',
                      height: 'auto',
                      cursor: zoom >= 2 ? 'zoom-out' : 'zoom-in',
                    }
              }
            />
          </div>
        </div>

        {/* Optional Prev / Next Footer */}
        {(onPrev || onNext) && (
          <div className="flex items-center justify-between border-t border-indigo-300/15 px-5 py-3">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={onPrev}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-indigo-300/20 px-4 py-1.5 text-xs font-medium text-indigo-100 transition-colors hover:border-blue-400/50 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>上一張</span>
            </button>

            <span className="hidden text-xs text-slate-400 sm:inline">
              點擊圖片或使用上方工具列可自由縮放檢視
            </span>

            <button
              type="button"
              disabled={!hasNext}
              onClick={onNext}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-indigo-300/20 px-4 py-1.5 text-xs font-medium text-indigo-100 transition-colors hover:border-blue-400/50 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>下一張</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
