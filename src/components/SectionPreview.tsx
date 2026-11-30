import { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, Compass, Landmark, Users } from 'lucide-react';
import { CorePortalEntry, FLAG_IMAGE_URL, PORTAL_ENTRIES } from '../types/portal';
import { CommercialPanel } from './sections/CommercialPanel';
import { HistoryPanel } from './sections/HistoryPanel';
import { ResidentAffairsPanel } from './sections/ResidentAffairsPanel';
import { UrbanPlanningPanel } from './sections/UrbanPlanningPanel';
import { ImageLightbox } from './ImageLightbox';

interface SectionPreviewProps {
  sectionId: CorePortalEntry['id'];
  onBackHome: () => void;
  onSwitchSection: (id: CorePortalEntry['id']) => void;
}

const SECTION_ICONS: Record<CorePortalEntry['id'], typeof Compass> = {
  'urban-planning': Compass,
  history: Landmark,
  'resident-affairs': Users,
  'commercial-registration': Building2,
};

export function SectionPreview({
  sectionId,
  onBackHome,
  onSwitchSection,
}: SectionPreviewProps) {
  const entry: CorePortalEntry =
    PORTAL_ENTRIES.find((item) => item.id === sectionId) ?? PORTAL_ENTRIES[0];
  const [selectedSubId, setSelectedSubId] = useState<string>(entry.subSections[0].id);
  const [flagBroken, setFlagBroken] = useState(false);
  const [flagZoomOpen, setFlagZoomOpen] = useState(false);

  const activeSubSection =
    entry.subSections.find((item) => item.id === selectedSubId) ?? entry.subSections[0];

  const Icon = SECTION_ICONS[entry.id];

  const gridColsClass =
    entry.subSections.length === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : entry.subSections.length === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2';

  const renderSectionBody = () => {
    switch (entry.id) {
      case 'urban-planning':
        return <UrbanPlanningPanel activeSubId={activeSubSection.id} />;
      case 'history':
        return <HistoryPanel activeSubId={activeSubSection.id} />;
      case 'resident-affairs':
        return <ResidentAffairsPanel activeSubId={activeSubSection.id} />;
      case 'commercial-registration':
        return <CommercialPanel activeSubId={activeSubSection.id} />;
    }
  };

  return (
    <section
      aria-labelledby="section-heading"
      className="mx-auto w-full max-w-[1160px] px-6 py-10 md:px-10 md:py-14"
    >
      {/* Top breadcrumb & section switcher */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-indigo-300/20 bg-slate-950/60 px-4 py-2 text-sm font-medium text-indigo-100 transition-colors duration-200 hover:border-blue-400/50 hover:bg-indigo-950/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>返回斯和府主頁</span>
        </button>

        <div
          className="flex flex-wrap items-center gap-1 rounded-lg border border-indigo-300/15 bg-slate-950/65 p-1"
          role="tablist"
          aria-label="切換政務分區"
        >
          {PORTAL_ENTRIES.map((tab) => {
            const active = tab.id === entry.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSwitchSection(tab.id)}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  active
                    ? 'bg-gradient-to-r from-blue-600/80 via-indigo-600/80 to-purple-600/80 text-white shadow-sm'
                    : 'text-slate-300/75 hover:text-white'
                }`}
              >
                {tab.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Header & Sub-Buttons */}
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
                斯和府 · {entry.englishTitle}
              </p>
              <h1
                id="section-heading"
                className="font-display mt-2 text-3xl font-bold tracking-[0.12em] text-white md:text-5xl"
              >
                {entry.title}
              </h1>
            </div>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-950/60 text-blue-300 shrink-0">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-200/90 md:text-base">
          {entry.overviewParagraph}
        </p>

        {/* Sub-Section Navigation Buttons */}
        <div className={`mt-8 grid gap-4 ${gridColsClass}`}>
          {entry.subSections.map((sub) => {
            const isSelected = activeSubSection.id === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSelectedSubId(sub.id)}
                aria-pressed={isSelected}
                className={`group flex min-h-[72px] items-center justify-between gap-3 rounded-xl border px-5 py-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  isSelected
                    ? 'border-blue-400/65 bg-gradient-to-br from-blue-950/85 via-indigo-950/80 to-purple-950/75 text-white shadow-[0_8px_28px_rgba(59,130,246,0.22)]'
                    : 'border-indigo-300/18 bg-slate-950/50 text-slate-200 hover:border-purple-400/45 hover:bg-indigo-950/45 hover:text-white'
                }`}
              >
                <span className="font-display text-lg font-semibold tracking-wider whitespace-nowrap">
                  {sub.label}
                </span>
                <ArrowRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    isSelected
                      ? 'translate-x-0.5 text-purple-300'
                      : 'text-slate-400 group-hover:translate-x-0.5 group-hover:text-blue-300'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Dedicated Domain Content Panel */}
        {renderSectionBody()}
      </div>

      <ImageLightbox
        imageUrl={flagZoomOpen ? FLAG_IMAGE_URL : null}
        title="斯和府旗"
        onClose={() => setFlagZoomOpen(false)}
      />
    </section>
  );
}
