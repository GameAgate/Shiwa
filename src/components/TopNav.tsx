import { PORTAL_ENTRIES, PortalSectionId } from '../types/portal';

interface TopNavProps {
  activeSection: PortalSectionId;
  onNavigate: (section: PortalSectionId) => void;
  onToggleBulletin: () => void;
}

export function TopNav({ activeSection, onNavigate, onToggleBulletin }: TopNavProps) {
  return (
    <header className="relative z-30 border-b border-indigo-300/12 bg-[#04060E]/65 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4 md:px-10">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-xl font-bold tracking-[0.18em] text-indigo-50 transition-colors duration-200 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
        >
          斯和府
        </button>

        {/* Zone 2: concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-5" aria-label="主導覽">
          {PORTAL_ENTRIES.map((entry) => {
            const isActive = activeSection === entry.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => onNavigate(entry.id)}
                className={`relative py-2 text-sm font-medium tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 rounded-sm ${
                  isActive
                    ? 'text-blue-200'
                    : 'text-slate-300/80 hover:text-indigo-100'
                }`}
              >
                {entry.title}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => onNavigate('transport')}
            className={`relative py-2 text-sm font-medium tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 rounded-sm ${
              activeSection === 'transport'
                ? 'text-blue-200'
                : 'text-slate-300/80 hover:text-indigo-100'
            }`}
          >
            交通
            <span
              className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 transition-transform duration-200 origin-center ${
                activeSection === 'transport' ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
            />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('resident-rules')}
            className={`relative py-2 text-sm font-medium tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 rounded-sm ${
              activeSection === 'resident-rules'
                ? 'text-blue-200'
                : 'text-slate-300/80 hover:text-indigo-100'
            }`}
          >
            居民守則
            <span
              className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 transition-transform duration-200 origin-center ${
                activeSection === 'resident-rules' ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
            />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('entertainment')}
            className={`relative py-2 text-sm font-medium tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 rounded-sm ${
              activeSection === 'entertainment'
                ? 'text-blue-200'
                : 'text-slate-300/80 hover:text-indigo-100'
            }`}
          >
            娛樂區
            <span
              className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 transition-transform duration-200 origin-center ${
                activeSection === 'entertainment' ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
            />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('election')}
            className={`relative py-2 text-sm font-medium tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 rounded-sm ${
              activeSection === 'election'
                ? 'text-blue-200'
                : 'text-slate-300/80 hover:text-indigo-100'
            }`}
          >
            選舉專區
            <span
              className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 transition-transform duration-200 origin-center ${
                activeSection === 'election' ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
            />
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          {activeSection === 'home' ? (
            <button
              type="button"
              onClick={onToggleBulletin}
              className="min-h-[40px] px-4 py-2 text-xs font-medium tracking-wider text-indigo-100 border border-indigo-400/30 bg-indigo-950/50 hover:bg-indigo-900/60 hover:border-blue-300/50 rounded-md transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70"
            >
              斯和府公告
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[40px] px-4 py-2 text-xs font-medium tracking-wider text-indigo-100 border border-indigo-400/30 bg-indigo-950/50 hover:bg-indigo-900/60 hover:border-blue-300/50 rounded-md transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70"
            >
              返回主頁
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
