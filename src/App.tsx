/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Compass,
  Gamepad2,
  Landmark,
  Music,
  ScrollText,
  TrainFront,
  Users,
  Vote,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AuroraBackground } from './components/AuroraBackground';
import { AuroraMarquee } from './components/AuroraMarquee';
import { BulletinDrawer } from './components/BulletinDrawer';
import { ElectionPage } from './components/ElectionPage';
import { EntertainmentPage } from './components/EntertainmentPage';
import { HonorRollSection } from './components/HonorRollSection';
import { ImageLightbox } from './components/ImageLightbox';
import { PrefectureAnthemPage } from './components/PrefectureAnthemPage';
import { PrefectureEmblem } from './components/PrefectureEmblem';
import { ResidentRulesPage } from './components/ResidentRulesPage';
import { SectionPreview } from './components/SectionPreview';
import { ShowcaseGallery } from './components/ShowcaseGallery';
import { TopNav } from './components/TopNav';
import { TransportPage } from './components/TransportPage';
import {
  CorePortalEntry,
  FLAG_IMAGE_URL,
  PORTAL_ENTRIES,
  PortalSectionId,
  SEAL_IMAGE_URL,
} from './types/portal';

const PORTAL_ICONS: Record<CorePortalEntry['id'], typeof Compass> = {
  'urban-planning': Compass,
  history: Landmark,
  'resident-affairs': Users,
  'commercial-registration': Building2,
};

const HOVER_GLOW_MAP: Record<'blue' | 'indigo' | 'violet' | 'cyan', string> = {
  blue: 'group-hover:border-blue-400/60 group-hover:shadow-[0_12px_40px_rgba(37,99,235,0.22)]',
  violet: 'group-hover:border-purple-400/60 group-hover:shadow-[0_12px_40px_rgba(147,51,234,0.22)]',
  indigo: 'group-hover:border-indigo-400/60 group-hover:shadow-[0_12px_40px_rgba(99,102,241,0.22)]',
  cyan: 'group-hover:border-sky-400/60 group-hover:shadow-[0_12px_40px_rgba(56,189,248,0.20)]',
};

export default function App() {
  const [activeSection, setActiveSection] = useState<PortalSectionId>('home');
  const [bulletinOpen, setBulletinOpen] = useState(false);
  const [flagError, setFlagError] = useState(false);
  const [sealError, setSealError] = useState(false);
  const [heroZoomItem, setHeroZoomItem] = useState<{
    url: string;
    title: string;
  } | null>(null);

  return (
    <div className="relative flex min-h-screen flex-col text-[#EEF2FF]">
      <AuroraBackground />

      <TopNav
        activeSection={activeSection}
        onNavigate={setActiveSection}
        onToggleBulletin={() => setBulletinOpen(true)}
      />

      <main className="relative z-10 flex flex-1 flex-col justify-center">
        <AnimatePresence mode="wait">
          {activeSection === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-10 md:px-10 md:py-14"
            >
              {/* Randomized Aurora Marquee */}
              <div className="mb-8 w-full md:mb-10">
                <AuroraMarquee />
              </div>

              {/* Ceremonial Hero Header with Flanking 斯和府旗 */}
              <div className="flex w-full items-center justify-center gap-10 lg:gap-16">
                {/* Left Decorative 斯和府旗 (Desktop) */}
                <div className="hidden md:flex flex-col items-center shrink-0">
                  {!flagError ? (
                    <button
                      type="button"
                      onClick={() =>
                        setHeroZoomItem({ url: FLAG_IMAGE_URL, title: '斯和府旗' })
                      }
                      aria-label="放大檢視斯和府旗"
                      className="aurora-glass-card rounded-xl border border-indigo-300/20 p-3 shadow-[0_16px_48px_rgba(37,99,235,0.20)] transition-colors hover:border-blue-400/50 cursor-zoom-in"
                    >
                      <img
                        src={FLAG_IMAGE_URL}
                        alt="斯和府旗"
                        referrerPolicy="no-referrer"
                        onError={() => setFlagError(true)}
                        className="h-44 w-auto object-contain"
                        style={{ imageRendering: 'pixelated' }}
                      />
                    </button>
                  ) : (
                    <div className="aurora-glass-card rounded-xl border border-indigo-300/20 p-3 shadow-[0_16px_48px_rgba(37,99,235,0.20)]">
                      <PrefectureEmblem className="h-20 w-20" />
                    </div>
                  )}
                </div>

                {/* Center Monumental Title */}
                <div className="flex flex-col items-center text-center">
                  {/* Mobile Flag + 斯和府徽 Showcase */}
                  <div className="mb-5 flex items-center gap-4 md:hidden">
                    {!flagError && (
                      <button
                        type="button"
                        onClick={() =>
                          setHeroZoomItem({ url: FLAG_IMAGE_URL, title: '斯和府旗' })
                        }
                        aria-label="放大檢視斯和府旗"
                        className="aurora-glass-card rounded-lg border border-indigo-300/20 p-2 shadow-[0_12px_32px_rgba(37,99,235,0.2)] cursor-zoom-in"
                      >
                        <img
                          src={FLAG_IMAGE_URL}
                          alt="斯和府旗"
                          referrerPolicy="no-referrer"
                          onError={() => setFlagError(true)}
                          className="h-20 w-auto object-contain"
                          style={{ imageRendering: 'pixelated' }}
                        />
                      </button>
                    )}
                    {!sealError ? (
                      <button
                        type="button"
                        onClick={() =>
                          setHeroZoomItem({ url: SEAL_IMAGE_URL, title: '斯和府徽' })
                        }
                        aria-label="放大檢視斯和府徽"
                        className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-indigo-200/45 bg-[#EEF2FF]/95 shadow-[0_0_36px_rgba(79,70,229,0.28)] transition-colors hover:border-blue-300 cursor-zoom-in"
                      >
                        <img
                          src={SEAL_IMAGE_URL}
                          alt="斯和府徽"
                          referrerPolicy="no-referrer"
                          onError={() => setSealError(true)}
                          className="h-full w-full scale-[3] object-contain"
                        />
                      </button>
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-300/20 bg-[#070B19]/75 shadow-[0_0_36px_rgba(79,70,229,0.25)]">
                        <PrefectureEmblem className="h-11 w-11" />
                      </div>
                    )}
                  </div>

                  {/* Desktop 斯和府徽 */}
                  {!sealError ? (
                    <button
                      type="button"
                      onClick={() =>
                        setHeroZoomItem({ url: SEAL_IMAGE_URL, title: '斯和府徽' })
                      }
                      aria-label="放大檢視斯和府徽"
                      className="mb-6 hidden h-40 w-40 items-center justify-center overflow-hidden rounded-full border border-indigo-200/45 bg-[#EEF2FF]/95 shadow-[0_0_48px_rgba(99,102,241,0.32)] transition-transform duration-200 hover:scale-105 hover:border-blue-300 md:flex cursor-zoom-in"
                    >
                      <img
                        src={SEAL_IMAGE_URL}
                        alt="斯和府徽"
                        referrerPolicy="no-referrer"
                        onError={() => setSealError(true)}
                        className="h-full w-full scale-[3] object-contain"
                      />
                    </button>
                  ) : (
                    <div className="mb-6 hidden h-16 w-16 items-center justify-center rounded-2xl border border-indigo-300/20 bg-[#070B19]/75 shadow-[0_0_36px_rgba(79,70,229,0.25)] md:flex">
                      <PrefectureEmblem className="h-11 w-11" />
                    </div>
                  )}

                  <p className="text-xs font-medium tracking-[0.28em] text-blue-200/80">
                    Shiwa Prefecture
                  </p>

                  <h1
                    className="font-display mt-4 bg-gradient-to-b from-white via-indigo-100 to-blue-200/90 bg-clip-text text-[clamp(3.25rem,7vw,5.5rem)] font-bold leading-none tracking-[0.22em] text-transparent drop-shadow-[0_6px_32px_rgba(59,130,246,0.28)]"
                    style={{ textWrap: 'balance' }}
                  >
                    斯和府
                  </h1>

                  <div
                    className="mt-6 h-[1px] w-28 bg-gradient-to-r from-transparent via-indigo-300/55 to-transparent"
                    aria-hidden="true"
                  />

                  <p className="mt-6 max-w-xl text-sm leading-relaxed tracking-wide text-slate-200/85 md:text-base">
                    維爾多第一大一級行政區，承載多月歷史，具民俗風情之府。
                  </p>
                </div>

                {/* Right Decorative 斯和府旗 (Desktop) */}
                <div className="hidden md:flex flex-col items-center shrink-0">
                  {!flagError ? (
                    <button
                      type="button"
                      onClick={() =>
                        setHeroZoomItem({ url: FLAG_IMAGE_URL, title: '斯和府旗' })
                      }
                      aria-label="放大檢視斯和府旗"
                      className="aurora-glass-card rounded-xl border border-purple-300/20 p-3 shadow-[0_16px_48px_rgba(124,58,237,0.20)] transition-colors hover:border-purple-400/50 cursor-zoom-in"
                    >
                      <img
                        src={FLAG_IMAGE_URL}
                        alt="斯和府旗"
                        referrerPolicy="no-referrer"
                        onError={() => setFlagError(true)}
                        className="h-44 w-auto object-contain"
                        style={{ imageRendering: 'pixelated' }}
                      />
                    </button>
                  ) : (
                    <div className="aurora-glass-card rounded-xl border border-purple-300/20 p-3 shadow-[0_16px_48px_rgba(124,58,237,0.20)]">
                      <PrefectureEmblem className="h-20 w-20" />
                    </div>
                  )}
                </div>
              </div>

              {/* Four Primary Portal Buttons */}
              <nav
                aria-label="斯和府核心入口"
                className="mt-12 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
              >
                {PORTAL_ENTRIES.map((entry) => {
                  const Icon = PORTAL_ICONS[entry.id];
                  const glowClass = HOVER_GLOW_MAP[entry.accentHue];

                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setActiveSection(entry.id)}
                      className={`group aurora-glass-card relative flex min-h-[212px] flex-col justify-between overflow-hidden rounded-2xl border border-indigo-300/18 p-6 text-left transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer ${glowClass}`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />

                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] tracking-wider text-blue-200/75">
                            {entry.englishTitle}
                          </span>
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-300/18 bg-indigo-950/55 text-indigo-200 transition-colors duration-200 group-hover:border-blue-400/45 group-hover:text-white">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>

                        <h2 className="font-display mt-5 text-2xl font-bold tracking-[0.14em] text-white transition-colors duration-200 group-hover:text-blue-100">
                          {entry.title}
                        </h2>

                        <p className="mt-2.5 text-xs leading-relaxed text-slate-300/85">
                          {entry.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-end border-t border-indigo-300/12 pt-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-purple-200 whitespace-nowrap shrink-0">
                          <span>進入</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </nav>

              {/* Transport, Resident Rules, Prefecture Anthem & Entertainment Portal Buttons */}
              <div className="mt-5 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setActiveSection('transport')}
                  className="group aurora-glass-card relative flex min-h-[80px] w-full flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl border border-indigo-300/20 px-5 py-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/55 hover:shadow-[0_12px_40px_rgba(56,189,248,0.20)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-300/25 bg-sky-950/50 text-sky-200 transition-colors group-hover:border-sky-300/55 group-hover:text-white shrink-0">
                      <TrainFront className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-lg font-bold tracking-[0.14em] text-white group-hover:text-sky-100">
                        交通
                      </div>
                      <p className="mt-0.5 text-xs text-slate-300/80">
                        斯和地鐵圖、車站列表圖、服鐵圖
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-end text-xs font-medium text-sky-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-blue-200 whitespace-nowrap shrink-0">
                    <span>進入</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection('resident-rules')}
                  className="group aurora-glass-card relative flex min-h-[80px] w-full flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl border border-indigo-300/20 px-5 py-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400/55 hover:shadow-[0_12px_40px_rgba(124,58,237,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-purple-300/25 bg-purple-950/50 text-purple-200 transition-colors group-hover:border-purple-300/55 group-hover:text-white shrink-0">
                      <ScrollText className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-lg font-bold tracking-[0.14em] text-white group-hover:text-purple-100">
                        居民守則
                      </div>
                      <p className="mt-0.5 text-xs text-slate-300/80">
                        入住守則、公會保障與自治條例
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-end text-xs font-medium text-purple-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-blue-200 whitespace-nowrap shrink-0">
                    <span>進入</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection('prefecture-anthem')}
                  className="group aurora-glass-card relative flex min-h-[80px] w-full flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl border border-indigo-300/20 px-5 py-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/55 hover:shadow-[0_12px_40px_rgba(37,99,235,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-300/25 bg-blue-950/50 text-blue-200 transition-colors group-hover:border-blue-300/55 group-hover:text-white shrink-0">
                      <Music className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-lg font-bold tracking-[0.14em] text-white group-hover:text-blue-100">
                        府歌
                      </div>
                      <p className="mt-0.5 text-xs text-slate-300/80">
                        斯和府府歌歌詞典藏與吟唱全文
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-end text-xs font-medium text-blue-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-purple-200 whitespace-nowrap shrink-0">
                    <span>進入</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection('entertainment')}
                  className="group aurora-glass-card relative flex min-h-[80px] w-full flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl border border-indigo-300/20 px-5 py-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/55 hover:shadow-[0_12px_40px_rgba(99,102,241,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-indigo-300/25 bg-indigo-950/50 text-indigo-200 transition-colors group-hover:border-indigo-300/55 group-hover:text-white shrink-0">
                      <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-lg font-bold tracking-[0.14em] text-white group-hover:text-indigo-100">
                        娛樂區
                      </div>
                      <p className="mt-0.5 text-xs text-slate-300/80">
                        觀光護照集章、小測驗與統計
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-end text-xs font-medium text-indigo-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-purple-200 whitespace-nowrap shrink-0">
                    <span>進入</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              </div>

              {/* Election Special Section Banner Card */}
              <div className="mt-5 w-full">
                <button
                  type="button"
                  onClick={() => setActiveSection('election')}
                  className="group aurora-glass-card relative flex w-full flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-blue-400/30 px-6 py-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/65 hover:shadow-[0_12px_40px_rgba(37,99,235,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer sm:flex-row sm:items-center"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/70 to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-300/30 bg-blue-950/60 text-blue-200 transition-colors group-hover:border-blue-300/60 group-hover:text-white shrink-0">
                      <Vote className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-blue-300/90">
                        <span>第二屆斯和府知事（階段性開票）</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-300">
                          第一次中央議員民選結果已公告
                        </span>
                      </div>
                      <div className="font-display mt-1 text-xl font-bold tracking-[0.14em] text-white group-hover:text-blue-100">
                        選舉專區
                      </div>
                      <p className="mt-0.5 text-xs text-slate-300/85">
                        查閱候選人大頭貼、民調結果、開票結果與完整政見內容
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 self-end text-xs font-medium text-blue-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-purple-200 whitespace-nowrap shrink-0 sm:self-center">
                    <span>進入選舉專區</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              </div>

              {/* Homepage Honor Roll */}
              <HonorRollSection />

              {/* Homepage Image Showcase Gallery */}
              <ShowcaseGallery />
            </motion.div>
          ) : activeSection === 'transport' ? (
            <motion.div
              key="transport"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <TransportPage onBackHome={() => setActiveSection('home')} />
            </motion.div>
          ) : activeSection === 'resident-rules' ? (
            <motion.div
              key="resident-rules"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <ResidentRulesPage onBackHome={() => setActiveSection('home')} />
            </motion.div>
          ) : activeSection === 'prefecture-anthem' ? (
            <motion.div
              key="prefecture-anthem"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <PrefectureAnthemPage onBackHome={() => setActiveSection('home')} />
            </motion.div>
          ) : activeSection === 'entertainment' ? (
            <motion.div
              key="entertainment"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <EntertainmentPage onBackHome={() => setActiveSection('home')} />
            </motion.div>
          ) : activeSection === 'election' ? (
            <motion.div
              key="election"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <ElectionPage onBackHome={() => setActiveSection('home')} />
            </motion.div>
          ) : (
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <SectionPreview
                key={activeSection}
                sectionId={activeSection}
                onBackHome={() => setActiveSection('home')}
                onSwitchSection={(id) => setActiveSection(id)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-10 border-t border-indigo-300/10 bg-[#04060E]/55 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-slate-400 sm:flex-row md:px-10">
          <div className="flex items-center gap-2 tracking-wider">
            <span className="font-display text-slate-200">斯和府</span>
            <span aria-hidden="true">·</span>
            <span>政務典章資訊門戶</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-slate-400/90">
            <span>都市規劃</span>
            <span aria-hidden="true">·</span>
            <span>府史</span>
            <span aria-hidden="true">·</span>
            <span>居民事務</span>
            <span aria-hidden="true">·</span>
            <span>商業登記</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveSection('transport')}
              className="hover:text-indigo-200 transition-colors cursor-pointer"
            >
              交通
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveSection('resident-rules')}
              className="hover:text-indigo-200 transition-colors cursor-pointer"
            >
              居民守則
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveSection('prefecture-anthem')}
              className="hover:text-indigo-200 transition-colors cursor-pointer"
            >
              府歌
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveSection('entertainment')}
              className="hover:text-indigo-200 transition-colors cursor-pointer"
            >
              娛樂區
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveSection('election')}
              className="hover:text-indigo-200 transition-colors cursor-pointer"
            >
              選舉專區
            </button>
          </div>
        </div>
      </footer>

      <BulletinDrawer
        open={bulletinOpen}
        onClose={() => setBulletinOpen(false)}
        onNavigate={(section) => setActiveSection(section)}
      />

      <ImageLightbox
        imageUrl={heroZoomItem?.url ?? null}
        title={heroZoomItem?.title ?? ''}
        onClose={() => setHeroZoomItem(null)}
      />
    </div>
  );
}
