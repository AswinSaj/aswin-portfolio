import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { Search, X } from 'lucide-react';
import {
  MOBILE_DOCK_IDS,
  PORTFOLIO_APPS,
  PortfolioApp,
} from '../../data/portfolio';
import { PortfolioIconArtwork } from '../shared/PortfolioIcons';
import {
  CalendarWidgetCard,
  useLeicesterWeather,
} from '../shared/PortfolioWidgets';
import { AppDetailModal } from '../shared/AppDetailModal';
import { WallpaperScene } from '../WallpaperScene';
import { ControlCenter } from '../control-center/ControlCenter';
import { useIpDateTime } from '../../hooks/useIpDateTime';

const LazyWeatherWidget3D = lazy(() =>
  import('./WeatherWidget3D').then((m) => ({ default: m.WeatherWidget3D })),
);

interface MobileHomeScreenProps {
  reducedMotion: boolean;
  brightness: number;
  onBrightnessChange: (val: number) => void;
}

export function MobileHomeScreen({
  reducedMotion,
  brightness,
  onBrightnessChange,
}: MobileHomeScreenProps) {
  const searchBarRef = useRef<HTMLButtonElement>(null);
  const weatherCardRef = useRef<HTMLButtonElement>(null);
  const dragStartY = useRef<number | null>(null);
  const { weather } = useLeicesterWeather();
  const { compactTimeLabel } = useIpDateTime();

  const [controlPanelOpen, setControlPanelOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAppId, setActiveAppId] = useState<PortfolioApp['id'] | null>(null);
  const [hasOpenedWorks, setHasOpenedWorks] = useState(false);

  const openApp = (id: PortfolioApp['id']) => {
    if (id === 'works') setHasOpenedWorks(true);
    setActiveAppId(id);
  };

  const dockApps = MOBILE_DOCK_IDS.map((id) =>
    PORTFOLIO_APPS.find((a) => a.id === id)!,
  );

  // GSAP entrance animations (Weather 3D card + Search pill)
  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      if (weatherCardRef.current) {
        gsap.fromTo(
          weatherCardRef.current,
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' },
        );
      }
      if (searchBarRef.current) {
        gsap.fromTo(
          searchBarRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
        );
      }
    });
    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setControlPanelOpen(false);
        setSearchOpen(false);
        setActiveAppId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredApps = PORTFOLIO_APPS.filter(
    (a) =>
      a.label.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      a.description.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  return (
    <div
      className="relative flex h-[100dvh] w-screen flex-col overflow-x-hidden overflow-y-auto px-[20px]"
      style={{
        paddingTop: 'max(8px, env(safe-area-inset-top))',
        paddingBottom: 'max(12px, env(safe-area-inset-bottom))',
      }}
      onClick={() => {
        if (controlPanelOpen) setControlPanelOpen(false);
        if (searchOpen) setSearchOpen(false);
        if (activeAppId) setActiveAppId(null);
      }}
    >
      {/* Shared Desktop macOS Gradient Wave Wallpaper */}
      <WallpaperScene brightness={brightness} />

      {/* Top Status Bar — any top option opens full-screen Control Center */}
      <header
        onPointerDown={(e) => {
          dragStartY.current = e.clientY;
        }}
        onPointerMove={(e) => {
          if (dragStartY.current !== null && e.clientY - dragStartY.current > 24) {
            setControlPanelOpen(true);
            dragStartY.current = null;
          }
        }}
        onPointerUp={() => {
          dragStartY.current = null;
        }}
        className="relative z-20 flex h-6 shrink-0 touch-none items-center justify-between px-1 text-[#CCCCCC]"
      >
        <button
          type="button"
          aria-label="Open Control Center"
          onClick={(e) => {
            e.stopPropagation();
            setSearchOpen(false);
            setControlPanelOpen((prev) => !prev);
          }}
          className="rounded px-1.5 py-0.5 tabular-nums text-[14px] font-semibold leading-[1.2] text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
        >
          {compactTimeLabel}
        </button>

        <button
          type="button"
          aria-label="Open Control Center"
          onClick={(e) => {
            e.stopPropagation();
            setSearchOpen(false);
            setControlPanelOpen((prev) => !prev);
          }}
          className="flex items-center gap-1.5 rounded px-1.5 py-0.5 text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg width="16" height="11" viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
            <rect x="1" y="8" width="2.8" height="3.5" rx="0.7" />
            <rect x="5" y="6" width="2.8" height="5.5" rx="0.7" />
            <rect x="9" y="3.5" width="2.8" height="8" rx="0.7" />
            <rect x="13" y="1" width="2.8" height="10.5" rx="0.7" />
          </svg>
          <svg width="14" height="11" viewBox="0 0 18 14" fill="none" aria-hidden="true">
            <path
              d="M1.5 4.6C5.6 0.9 12.4 0.9 16.5 4.6"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M4.2 7.5C6.9 5.0 11.1 5.0 13.8 7.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M6.9 10.3C8.1 9.2 9.9 9.2 11.1 10.3"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <circle cx="9" cy="12.5" r="1.25" fill="currentColor" />
          </svg>
          <div className="flex items-center">
            <div className="flex h-[13px] min-w-[24px] items-center justify-center rounded-[4px] bg-white px-1">
              <span className="tabular-nums text-[9.5px] font-bold leading-none text-[#1C1C1E]">
                100
              </span>
            </div>
            <span className="ml-[1.5px] h-[5px] w-[1.8px] rounded-r-sm bg-white/80" aria-hidden="true" />
          </div>
        </button>
      </header>

      {/* Main Content Area (matches attached 5.50.06 pm design with desktop components) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[390px] flex-1 flex-col pt-3">
        {/* Top Row: Side-by-Side Square Weather + Calendar Widgets */}
        <div className="grid w-full grid-cols-2 gap-4">
          <div className="flex flex-col items-center">
            <div className="relative aspect-square w-full overflow-hidden rounded-[22px] bg-[#2B2B2B] shadow-lg">
              <button
                ref={weatherCardRef}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveAppId('maps');
                }}
                aria-label={`Weather in ${weather.location}: ${weather.temp} degrees`}
                className="block h-full w-full focus-visible:outline-2 focus-visible:outline-white"
              >
                <Suspense
                  fallback={
                    <div className="flex h-full w-full flex-col justify-between rounded-[22px] bg-[#2B2B2B] p-3 text-left text-white">
                      <div>
                        <div className="text-[12px] font-semibold">{weather.location}</div>
                        <div className="text-[32px] font-light leading-none">
                          {weather.temp}°
                        </div>
                      </div>
                      <div className="text-[11px]">
                        <div>{weather.condition}</div>
                        <div>
                          H:{weather.high}° L:{weather.low}°
                        </div>
                      </div>
                    </div>
                  }
                >
                  <LazyWeatherWidget3D reducedMotion={reducedMotion} weather={weather} />
                </Suspense>
              </button>
            </div>
            <span className="mt-1.5 text-[12px] font-normal leading-[1.2] text-white drop-shadow-sm">
              Weather
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div className="aspect-square w-full overflow-hidden rounded-[22px] shadow-lg">
              <CalendarWidgetCard
                compact
                onClick={() => setActiveAppId('works')}
              />
            </div>
            <span className="mt-1.5 text-[12px] font-normal leading-[1.2] text-white drop-shadow-sm">
              Calendar
            </span>
          </div>
        </div>

        {/* Central 4-Column App Grid (anchored below widgets, matching 5.50.06 pm) */}
        <section
          aria-label="Mobile Applications"
          className="mt-5 grid grid-cols-4 gap-x-4 gap-y-4"
        >
          {PORTFOLIO_APPS.map((app) => (
            <motion.button
              key={app.id}
              type="button"
              whileHover={reducedMotion ? undefined : { scale: 1.05 }}
              whileTap={reducedMotion ? undefined : { scale: 0.95 }}
              transition={{ duration: 0.2, ease: 'easeIn' }}
              onClick={(e) => {
                e.stopPropagation();
                openApp(app.id);
              }}
              className="flex flex-col items-center focus-visible:outline-2 focus-visible:outline-white"
            >
              <div
                className={`h-[58px] w-[58px] overflow-hidden rounded-[14px] shadow-md ${
                  app.id === 'works' && !hasOpenedWorks && !reducedMotion ? 'macos-works-bounce' : ''
                }`}
              >
                <PortfolioIconArtwork id={app.id} />
              </div>
              <span className="mt-1.5 max-w-full truncate text-[12px] font-normal leading-[1.2] text-white drop-shadow-sm">
                {app.label}
              </span>
            </motion.button>
          ))}
        </section>

        {/* Bottom Group: Centered Search Pill + 4-Icon Dock */}
        <div className="mt-auto flex flex-col items-center gap-3 pt-4 pb-1">
          <button
            ref={searchBarRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSearchOpen(true);
            }}
            aria-label="Search apps"
            className="flex h-[28px] items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-light text-[#CCCCCC] shadow-sm focus-visible:outline-2 focus-visible:outline-white"
            style={{
              backgroundColor: 'rgba(10, 10, 10, 0.55)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
            }}
          >
            <Search className="h-3.5 w-3.5 text-[#CCCCCC]" aria-hidden="true" />
            <span>Search</span>
          </button>

          <nav
            aria-label="Mobile Dock"
            className="flex h-[80px] w-full items-center justify-around rounded-[28px] px-3 shadow-2xl"
            style={{
              backgroundColor: 'rgba(10, 10, 10, 0.58)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
            }}
          >
            {dockApps.map((app) => (
              <motion.button
                key={app.id}
                type="button"
                aria-label={app.label}
                whileHover={
                  reducedMotion
                    ? undefined
                    : {
                        scale: 1.05,
                        filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.45))',
                      }
                }
                whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                onClick={(e) => {
                  e.stopPropagation();
                  openApp(app.id);
                }}
                className={`h-[58px] w-[58px] shrink-0 overflow-hidden rounded-[14px] shadow-md focus-visible:outline-2 focus-visible:outline-white ${
                  app.id === 'works' && !hasOpenedWorks && !reducedMotion ? 'macos-works-bounce' : ''
                }`}
              >
                <PortfolioIconArtwork id={app.id} />
              </motion.button>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Search"
            className="fixed inset-x-4 top-12 z-40 overflow-hidden rounded-2xl bg-[#1C1C1E]/95 p-3 text-white shadow-2xl"
            style={{ border: '1px solid rgba(255, 255, 255, 0.18)' }}
          >
            <div className="flex items-center gap-2 border-b border-white/12 pb-2.5">
              <Search className="h-4 w-4 text-white/70" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search apps"
                className="w-full bg-transparent text-[14px] text-white placeholder:text-white/45 focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close Search"
                onClick={() => setSearchOpen(false)}
                className="rounded-full p-1 text-white/70 hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-2 max-h-[260px] space-y-1 overflow-y-auto">
              {filteredApps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setActiveAppId(app.id);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left hover:bg-white/12"
                >
                  <div className="h-8 w-8 shrink-0 overflow-hidden rounded-lg">
                    <PortfolioIconArtwork id={app.id} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium text-white">{app.label}</div>
                    <div className="truncate text-[11px] text-white/65">
                      {app.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ControlCenter
        open={controlPanelOpen}
        variant="overlay"
        onClose={() => setControlPanelOpen(false)}
        brightness={brightness}
        onBrightnessChange={onBrightnessChange}
        reducedMotion={reducedMotion}
      />

      <AppDetailModal
        appId={activeAppId}
        onClose={() => setActiveAppId(null)}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
