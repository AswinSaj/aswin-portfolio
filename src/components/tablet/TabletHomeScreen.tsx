import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import {
  PORTFOLIO_APPS,
  PortfolioApp,
  TABLET_DOCK_IDS,
} from '../../data/portfolio';
import { PortfolioIconArtwork } from '../shared/PortfolioIcons';
import {
  CalendarWidgetCard,
  CurrentlyExploringWidgetCard,
  MemoriesWidgetCard,
  ProfileWidgetCard,
  useLeicesterWeather,
  WeatherWidgetCard,
} from '../shared/PortfolioWidgets';
import { AppDetailModal } from '../shared/AppDetailModal';
import { WallpaperScene } from '../WallpaperScene';
import { ControlCenter } from '../control-center/ControlCenter';
import { useIpDateTime } from '../../hooks/useIpDateTime';

interface TabletHomeScreenProps {
  reducedMotion: boolean;
  brightness: number;
  onBrightnessChange: (val: number) => void;
}

export function TabletHomeScreen({
  reducedMotion,
  brightness,
  onBrightnessChange,
}: TabletHomeScreenProps) {
  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const dragStartY = useRef<number | null>(null);
  const { weather, refreshWithLocation } = useLeicesterWeather();
  const { dateLabel, timeLabel } = useIpDateTime();

  const [controlPanelOpen, setControlPanelOpen] = useState(false);
  const [activeAppId, setActiveAppId] = useState<PortfolioApp['id'] | null>(null);
  const [hasOpenedWorks, setHasOpenedWorks] = useState(false);

  const openApp = (id: PortfolioApp['id']) => {
    if (id === 'works') setHasOpenedWorks(true);
    setActiveAppId(id);
  };

  const dockApps = TABLET_DOCK_IDS.map((id) =>
    PORTFOLIO_APPS.find((a) => a.id === id)!,
  );
  const byId = (id: PortfolioApp['id']) =>
    PORTFOLIO_APPS.find((a) => a.id === id)!;

  // GSAP sequential widget fade-in (0.8s, power2.out)
  useEffect(() => {
    const container = widgetContainerRef.current;
    if (!container || reducedMotion) return;

    const ctx = gsap.context(() => {
      const items = container.querySelectorAll('.tablet-widget-slot');
      gsap.fromTo(
        items,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
        },
      );
    }, widgetContainerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setControlPanelOpen(false);
        setActiveAppId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div
      className="relative flex h-[100dvh] w-screen flex-col overflow-hidden"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
      onClick={() => {
        if (controlPanelOpen) setControlPanelOpen(false);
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
        className="relative z-20 flex h-7 shrink-0 touch-none items-center justify-between px-5 text-[12px] font-medium text-[#E5E5EA]"
      >
        <button
          type="button"
          aria-label="Open Control Center"
          onClick={(e) => {
            e.stopPropagation();
            setControlPanelOpen((prev) => !prev);
          }}
          className="flex items-center gap-2 rounded px-1.5 py-0.5 tabular-nums tracking-tight text-[#E5E5EA] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
        >
          <span>{timeLabel}</span>
          <span className="text-white/75">{dateLabel}</span>
        </button>

        <button
          type="button"
          aria-label="Open Control Center"
          onClick={(e) => {
            e.stopPropagation();
            setControlPanelOpen((prev) => !prev);
          }}
          className="flex items-center gap-2 rounded px-1.5 py-0.5 text-[#E5E5EA] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
        >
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
          <svg width="21" height="10" viewBox="0 0 24 12" fill="none" aria-hidden="true">
            <rect
              x="0.75"
              y="1"
              width="19.5"
              height="10"
              rx="2.5"
              stroke="currentColor"
              strokeOpacity="0.8"
              strokeWidth="1.2"
            />
            <rect x="2.3" y="2.5" width="16.4" height="7" rx="1.2" fill="currentColor" />
            <path
              d="M21.5 4.2C22.2 4.2 22.7 4.8 22.7 6C22.7 7.2 22.2 7.8 21.5 7.8V4.2Z"
              fill="currentColor"
              fillOpacity="0.8"
            />
          </svg>
        </button>
      </header>

      {/* Main Content Frame (matches 5.50.21 pm Tablet proportions) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[900px] flex-1 flex-col justify-between px-7 pt-4 pb-4">
        {/* Top Row: 3 Equal-Height Columns matching 5.50.21 pm */}
        <div
          ref={widgetContainerRef}
          className="grid h-[242px] grid-cols-3 items-stretch gap-5"
        >
          {/* Column 1: Profile + Weather */}
          <div className="flex h-full flex-col gap-3">
            <div className="tablet-widget-slot shrink-0">
              <ProfileWidgetCard
                compact
                onClick={() => {
                  setActiveAppId(byId('about').id);
                }}
              />
            </div>
            <div className="tablet-widget-slot flex min-h-0 flex-1">
              <WeatherWidgetCard
                compact
                weather={weather}
                onLocate={refreshWithLocation}
                onClick={() => setActiveAppId('maps')}
              />
            </div>
          </div>

          {/* Column 2: Memories + Currently Exploring */}
          <div className="flex h-full flex-col gap-3">
            <div className="tablet-widget-slot flex min-h-0 flex-1">
              <MemoriesWidgetCard
                compact
                reducedMotion={reducedMotion}
                onClick={() => setActiveAppId('photos')}
              />
            </div>
            <div className="tablet-widget-slot shrink-0">
              <CurrentlyExploringWidgetCard
                compact
                onClick={() => setActiveAppId('library')}
              />
            </div>
          </div>

          {/* Column 3: Calendar Milestones */}
          <div className="tablet-widget-slot flex h-full">
            <CalendarWidgetCard onClick={() => setActiveAppId('works')} />
          </div>
        </div>

        {/* 7 Unified Desktop Apps Row (centered with clean iPadOS breathing room) */}
        <section
          aria-label="Home Screen Applications"
          className="mx-auto grid w-full max-w-[780px] grid-cols-7 gap-4"
        >
          {PORTFOLIO_APPS.map((app, index) => (
            <motion.button
              key={app.id}
              type="button"
              initial={reducedMotion ? undefined : { scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.35,
                delay: reducedMotion ? 0 : index * 0.07,
                ease: 'easeOut',
              }}
              whileHover={reducedMotion ? undefined : { scale: 1.05 }}
              whileTap={reducedMotion ? undefined : { scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                openApp(app.id);
              }}
              className="flex flex-col items-center justify-center gap-1.5 text-center text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <div
                className={`h-[62px] w-[62px] shrink-0 overflow-hidden rounded-[15px] shadow-md ${
                  app.id === 'works' && !hasOpenedWorks && !reducedMotion ? 'macos-works-bounce' : ''
                }`}
              >
                <PortfolioIconArtwork id={app.id} />
              </div>
              <span className="truncate text-[12px] font-normal leading-[1.2] text-white">
                {app.label}
              </span>
            </motion.button>
          ))}
        </section>

        {/* Page Indicator Dots + Centered 4-Icon Dock */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
          </div>

          <nav
            aria-label="Tablet Dock"
            className="flex items-center justify-center gap-[22px] rounded-[26px] px-5 py-2.5 shadow-2xl"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.24)',
              border: '1px solid rgba(255, 255, 255, 0.28)',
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
                        filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.55))',
                      }
                }
                whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                onClick={(e) => {
                  e.stopPropagation();
                  openApp(app.id);
                }}
                className={`h-[66px] w-[66px] shrink-0 overflow-hidden rounded-[16px] shadow-md focus-visible:outline-2 focus-visible:outline-white ${
                  app.id === 'works' && !hasOpenedWorks && !reducedMotion ? 'macos-works-bounce' : ''
                }`}
              >
                <PortfolioIconArtwork id={app.id} />
              </motion.button>
            ))}
          </nav>
        </div>
      </div>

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
