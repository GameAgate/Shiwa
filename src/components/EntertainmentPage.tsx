import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  Check,
  CheckCircle2,
  Copy,
  Gamepad2,
  HelpCircle,
  RotateCcw,
  Stamp,
  XCircle,
} from 'lucide-react';
import {
  FUN_STATISTICS,
  PASSPORT_SPOTS,
  QUIZ_QUESTIONS,
} from '../data/recordsData';
import { FLAG_IMAGE_URL } from '../types/portal';
import { ImageLightbox } from './ImageLightbox';

interface EntertainmentPageProps {
  onBackHome: () => void;
}

type EntertainmentTab = 'passport' | 'quiz' | 'stats';

interface PassportCertificate {
  gameId: string;
  spots: string[];
  issuedAt: string;
  serial: string;
}

export function EntertainmentPage({ onBackHome }: EntertainmentPageProps) {
  const [flagBroken, setFlagBroken] = useState(false);
  const [flagZoomOpen, setFlagZoomOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<EntertainmentTab>('passport');

  // 1. 斯和府觀光護照 state
  const [stampedIds, setStampedIds] = useState<string[]>([]);
  const [passportGameId, setPassportGameId] = useState('');
  const [passportError, setPassportError] = useState<string | null>(null);
  const [certificate, setCertificate] = useState<PassportCertificate | null>(null);
  const [certCopied, setCertCopied] = useState(false);

  // 2. 有趣小測驗 state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const allStamped = stampedIds.length === PASSPORT_SPOTS.length;

  const toggleStamp = (id: string) => {
    setStampedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleGenerateCertificate = (e: FormEvent) => {
    e.preventDefault();
    if (!allStamped) {
      setPassportError('請先完成全部七個觀光景點集章。');
      return;
    }
    if (!passportGameId.trim()) {
      setPassportError('請填寫您的遊戲 ID。');
      return;
    }

    setPassportError(null);
    setCertCopied(false);
    const now = new Date();
    const serial = `SHIWA-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate()
    ).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

    setCertificate({
      gameId: passportGameId.trim(),
      spots: PASSPORT_SPOTS.map((s) => s.name),
      issuedAt: now.toLocaleString('zh-TW', { hour12: false }),
      serial,
    });
  };

  const buildCertificateText = (cert: PassportCertificate) =>
    [
      '════════════════════════════',
      '【斯和府觀光護照 · 全境集章認證證書】',
      '════════════════════════════',
      `認證字號：${cert.serial}`,
      `旅人遊戲 ID：${cert.gameId}`,
      `集章達成：${cert.spots.length} / ${PASSPORT_SPOTS.length} 處全數達成`,
      `已造訪景點：${cert.spots.join('、')}`,
      `核發日期：${cert.issuedAt}`,
      '特此證明已完成斯和府觀光護照七大名勝集章巡禮。',
      '════════════════════════════',
    ].join('\n');

  const handleCopyCertificate = async () => {
    if (!certificate) return;
    try {
      await navigator.clipboard.writeText(buildCertificateText(certificate));
      setCertCopied(true);
      window.setTimeout(() => setCertCopied(false), 2500);
    } catch {
      setCertCopied(false);
    }
  };

  const quizScore = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (quizAnswers[q.id] === q.answer ? 1 : 0);
  }, 0);

  const allQuestionsAnswered = QUIZ_QUESTIONS.every((q) => Boolean(quizAnswers[q.id]));

  const maxStatCount = Math.max(...FUN_STATISTICS.map((s) => s.count));
  const totalStatCount = FUN_STATISTICS.reduce((sum, s) => sum + s.count, 0);

  return (
    <section
      aria-labelledby="entertainment-heading"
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
                斯和府 · Entertainment
              </p>
              <h1
                id="entertainment-heading"
                className="font-display mt-2 text-3xl font-bold tracking-[0.12em] text-white md:text-5xl"
              >
                娛樂區
              </h1>
            </div>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-950/60 text-purple-300 shrink-0">
            <Gamepad2 className="h-6 w-6" aria-hidden="true" />
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-200/90 md:text-base">
          匯集斯和府觀光護照集章認證、府內冷知識有趣小測驗，以及居民升學與就讀背景有趣統計。
        </p>

        {/* Sub Tabs */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { id: 'passport' as const, label: '斯和府觀光護照', icon: Stamp },
            { id: 'quiz' as const, label: '有趣小測驗', icon: HelpCircle },
            { id: 'stats' as const, label: '有趣統計', icon: BarChart3 },
          ].map((tab) => {
            const TabIcon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={active}
                className={`group flex min-h-[72px] items-center justify-between gap-3 rounded-xl border px-5 py-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  active
                    ? 'border-blue-400/65 bg-gradient-to-br from-blue-950/85 via-indigo-950/80 to-purple-950/75 text-white shadow-[0_8px_28px_rgba(59,130,246,0.22)]'
                    : 'border-indigo-300/18 bg-slate-950/50 text-slate-200 hover:border-purple-400/45 hover:bg-indigo-950/45 hover:text-white'
                }`}
              >
                <span className="font-display text-lg font-semibold tracking-wider whitespace-nowrap">
                  {tab.label}
                </span>
                <TabIcon
                  className={`h-4 w-4 shrink-0 ${
                    active ? 'text-purple-300' : 'text-slate-400 group-hover:text-blue-300'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Tab 1: 斯和府觀光護照 */}
        {activeTab === 'passport' && (
          <div className="mt-8 space-y-6">
            <div className="rounded-xl border border-indigo-300/18 bg-[#060919]/85 p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-indigo-300/15 pb-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-wider text-white">
                    斯和府觀光護照
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    請於走訪各處地標後自行勾選集章；集滿全部七個景點即可領取文字認證證書。
                  </p>
                </div>
                <div className="font-mono text-sm font-semibold text-blue-200 tabular-nums">
                  {stampedIds.length} / {PASSPORT_SPOTS.length} 已集章
                </div>
              </div>

              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-900/90">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 transition-all duration-300"
                  style={{
                    width: `${(stampedIds.length / PASSPORT_SPOTS.length) * 100}%`,
                  }}
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {PASSPORT_SPOTS.map((spot, idx) => {
                  const stamped = stampedIds.includes(spot.id);
                  return (
                    <label
                      key={spot.id}
                      className={`flex min-h-[76px] cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 transition-all ${
                        stamped
                          ? 'border-blue-400/60 bg-gradient-to-br from-blue-950/60 to-purple-950/45 text-white shadow-[0_6px_20px_rgba(59,130,246,0.18)]'
                          : 'border-indigo-300/18 bg-[#04060E]/75 text-slate-300 hover:border-indigo-300/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={stamped}
                          onChange={() => toggleStamp(spot.id)}
                          className="h-4 w-4 rounded border-indigo-300/40 bg-[#04060E] text-blue-500 focus:ring-indigo-400"
                        />
                        <div>
                          <div className="font-mono text-[11px] text-blue-300/80 tabular-nums">
                            0{idx + 1}
                          </div>
                          <div className="font-display text-base font-semibold tracking-wider">
                            {spot.name}
                          </div>
                        </div>
                      </div>
                      <Stamp
                        className={`h-5 w-5 shrink-0 transition-colors ${
                          stamped ? 'text-purple-300' : 'text-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                    </label>
                  );
                })}
              </div>

              {/* Completion ID Entry */}
              <form
                onSubmit={handleGenerateCertificate}
                className="mt-6 border-t border-indigo-300/15 pt-6"
                noValidate
              >
                {allStamped ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-blue-200">
                      <Award className="h-4 w-4 text-purple-300" aria-hidden="true" />
                      <span>恭喜達成七大景點全集章！請填寫遊戲 ID 以核發文字證書。</span>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                      <div className="flex-1">
                        <label
                          htmlFor="passport-game-id"
                          className="block text-sm font-medium text-indigo-100"
                        >
                          遊戲 ID
                        </label>
                        <input
                          id="passport-game-id"
                          type="text"
                          required
                          value={passportGameId}
                          onChange={(e) => setPassportGameId(e.target.value)}
                          placeholder="請輸入您的遊戲 ID"
                          className="mt-2 w-full rounded-lg border border-indigo-300/20 bg-[#04060E] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
                        />
                      </div>

                      <button
                        type="submit"
                        className="min-h-[44px] rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-semibold tracking-wider text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        領取文字證書
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">
                    尚未集滿 7 枚印章（目前 {stampedIds.length} / {PASSPORT_SPOTS.length}），集滿後將顯示遊戲 ID 領證欄位。
                  </p>
                )}

                {passportError && (
                  <p className="mt-3 text-sm text-rose-300" role="alert">
                    {passportError}
                  </p>
                )}
              </form>
            </div>

            {certificate && (
              <div
                className="rounded-xl border border-blue-400/45 bg-[#070B1D]/95 p-6 md:p-8 shadow-[0_16px_48px_rgba(37,99,235,0.20)]"
                aria-live="polite"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-indigo-300/18 pb-4">
                  <div>
                    <p className="text-xs tracking-widest text-blue-300">
                      斯和府觀光護照認證證書
                    </p>
                    <h3 className="font-display mt-1 text-xl font-semibold tracking-wider text-white">
                      {certificate.gameId} · 全境集章達成
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCertificate}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-indigo-300/30 bg-indigo-950/70 px-4 py-2 text-xs font-medium text-indigo-100 transition-colors hover:border-blue-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {certCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                        <span>已複製證書文字</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>複製證書文字</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-lg border border-indigo-300/15 bg-[#04060E]/80 p-5 font-mono text-xs leading-relaxed text-indigo-100 sm:text-sm">
                  {buildCertificateText(certificate)}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: 有趣小測驗 */}
        {activeTab === 'quiz' && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-indigo-300/15 pb-4">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-wider text-white">
                  斯和府有趣小測驗
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  共 {QUIZ_QUESTIONS.length} 題，作答完畢後點擊「提交測驗」查看成績與解析。
                </p>
              </div>

              {quizSubmitted && (
                <div className="flex items-center gap-4">
                  <span className="font-display text-lg font-bold text-blue-200 tabular-nums">
                    得分：{quizScore} / {QUIZ_QUESTIONS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-indigo-300/25 bg-indigo-950/60 px-3.5 py-1.5 text-xs font-medium text-indigo-100 hover:border-blue-400/50 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>重新作答</span>
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-5">
              {QUIZ_QUESTIONS.map((q, qIdx) => {
                const selected = quizAnswers[q.id];
                const isCorrect = selected === q.answer;

                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-indigo-300/18 bg-[#060919]/80 p-5 md:p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-semibold tracking-wide text-white md:text-lg">
                        <span className="mr-2 font-mono text-sm text-blue-300 tabular-nums">
                          Q{qIdx + 1}.
                        </span>
                        {q.question}
                      </h3>

                      {quizSubmitted && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 ${
                            isCorrect ? 'text-emerald-300' : 'text-rose-300'
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              <span>答對</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="h-4 w-4" aria-hidden="true" />
                              <span>正解：{q.answer}</span>
                            </>
                          )}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {q.options.map((opt) => {
                        const isPicked = selected === opt.key;
                        const isRightOption = opt.key === q.answer;

                        let optionClass =
                          'border-indigo-300/18 bg-[#04060E]/75 text-slate-200 hover:border-blue-400/45';
                        if (quizSubmitted) {
                          if (isRightOption) {
                            optionClass =
                              'border-emerald-400/60 bg-emerald-950/35 text-emerald-100';
                          } else if (isPicked && !isRightOption) {
                            optionClass = 'border-rose-400/60 bg-rose-950/35 text-rose-100';
                          }
                        } else if (isPicked) {
                          optionClass =
                            'border-blue-400/65 bg-blue-950/45 text-white';
                        }

                        return (
                          <button
                            key={opt.key}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                            }
                            className={`flex min-h-[46px] items-center gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${optionClass} ${
                              quizSubmitted ? 'cursor-default' : 'cursor-pointer'
                            }`}
                          >
                            <span className="font-mono text-xs font-semibold text-blue-300 shrink-0">
                              {opt.key})
                            </span>
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {!quizSubmitted && (
              <div className="flex items-center justify-end pt-2">
                <button
                  type="button"
                  disabled={!allQuestionsAnswered}
                  onClick={() => setQuizSubmitted(true)}
                  className="min-h-[44px] rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-semibold tracking-wider text-white transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer whitespace-nowrap"
                >
                  {allQuestionsAnswered
                    ? '提交測驗'
                    : `請作答全部題目 (${Object.keys(quizAnswers).length}/${QUIZ_QUESTIONS.length})`}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: 有趣統計 */}
        {activeTab === 'stats' && (
          <div className="mt-8 rounded-xl border border-indigo-300/18 bg-[#060919]/85 p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-indigo-300/15 pb-4">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-wider text-white">
                  有趣統計
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  斯和府成員就學與升學背景趣味統計一覽
                </p>
              </div>
              <span className="font-mono text-xs text-blue-300 tabular-nums">
                統計樣本數：{totalStatCount} 人
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {FUN_STATISTICS.map((item) => {
                const widthPct = Math.round((item.count / maxStatCount) * 100);
                return (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-4 text-sm">
                      <span className="font-medium text-slate-100">{item.label}</span>
                      <span className="font-mono font-semibold text-blue-200 tabular-nums">
                        {item.count}人
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-900/90">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <ImageLightbox
        imageUrl={flagZoomOpen ? FLAG_IMAGE_URL : null}
        title="斯和府旗"
        onClose={() => setFlagZoomOpen(false)}
      />
    </section>
  );
}
