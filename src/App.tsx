import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { WallpaperScene } from './components/WallpaperScene';
import { Navbar } from './components/Navbar';
import { Dock } from './components/Dock';
import { DesktopWorkspace } from './components/DesktopWorkspace';
import { MacCursor } from './components/DesktopOverlays';
import { TabletHomeScreen } from './components/tablet/TabletHomeScreen';
import { MobileHomeScreen } from './components/mobile/MobileHomeScreen';
import { LockScreenOverlay } from './components/shared/LockScreenOverlay';
import { PortfolioApp } from './data/portfolio';
import { useDesktopLayout } from './hooks/useDesktopLayout';

const LazySpotlightModal = lazy(() =>
  import('./components/DesktopOverlays').then((m) => ({ default: m.SpotlightModal })),
);
const LazyControlCenter = lazy(() =>
  import('./components/control-center/ControlCenter').then((m) => ({
    default: m.ControlCenter,
  })),
);
const LazyAppDetailModal = lazy(() =>
  import('./components/shared/AppDetailModal').then((m) => ({
    default: m.AppDetailModal,
  })),
);

export default function App() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  const [isTabletOrMobile, setIsTabletOrMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 1024px)').matches;
  });

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [brightness, setBrightness] = useState(1.0);
  const [openAppIds, setOpenAppIds] = useState<PortfolioApp['id'][]>([]);
  const [minimizedAppIds, setMinimizedAppIds] = useState<PortfolioApp['id'][]>([]);
  const [activeAppId, setActiveAppId] = useState<PortfolioApp['id'] | null>(null);
  const [hasOpenedWorks, setHasOpenedWorks] = useState(false);
  const [customWindow, setCustomWindow] = useState<{
    title: string;
    subtitle: string;
  } | null>(null);

  const [isFullScreen, setIsFullScreen] = useState(false);
  const [topNavVisible, setTopNavVisible] = useState(true);
  const [isLocked, setIsLocked] = useState(true);

  const {
    layout,
    windowPos,
    setWidgetPosition,
    setAppPosition,
    setWindowPosition,
    resetLayout,
  } = useDesktopLayout();

  const [cursorOverIframe, setCursorOverIframe] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqTablet = window.matchMedia('(max-width: 1024px)');
    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onTabletChange = (e: MediaQueryListEvent) => setIsTabletOrMobile(e.matches);
    mqMobile.addEventListener('change', onMobileChange);
    mqTablet.addEventListener('change', onTabletChange);
    return () => {
      mqMobile.removeEventListener('change', onMobileChange);
      mqTablet.removeEventListener('change', onTabletChange);
    };
  }, []);

  const toggleFullScreen = useCallback(() => {
    setIsFullScreen((prev) => {
      const next = !prev;
      setTopNavVisible(!next);
      if (next && !activeAppId && !customWindow) {
        setActiveAppId('about');
        setOpenAppIds((ids) => (ids.includes('about') ? ids : [...ids, 'about']));
      }
      return next;
    });
  }, [activeAppId, customWindow]);

  const [windowPositions, setWindowPositions] = useState<
    Partial<Record<PortfolioApp['id'], { x: number; y: number }>>
  >({});

  const handleCloseApp = useCallback(
    (id: PortfolioApp['id']) => {
      setOpenAppIds((prev) => {
        const next = prev.filter((item) => item !== id);
        if (activeAppId === id) {
          const nextActive = next.find((item) => !minimizedAppIds.includes(item)) ?? null;
          setActiveAppId(nextActive);
          if (!nextActive) {
            setIsFullScreen(false);
            setTopNavVisible(true);
          }
        }
        return next;
      });
      setMinimizedAppIds((prev) => prev.filter((item) => item !== id));
      if (activeAppId === id) {
        setIsFullScreen(false);
        setTopNavVisible(true);
      }
    },
    [activeAppId, minimizedAppIds],
  );

  const handleMinimizeApp = useCallback(
    (id: PortfolioApp['id']) => {
      setMinimizedAppIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      if (activeAppId === id) {
        const nextActive =
          openAppIds.find((item) => item !== id && !minimizedAppIds.includes(item)) ?? null;
        setActiveAppId(nextActive);
        setIsFullScreen(false);
        setTopNavVisible(true);
      }
    },
    [activeAppId, openAppIds, minimizedAppIds],
  );

  const handleCloseWindow = useCallback(() => {
    if (customWindow) {
      setCustomWindow(null);
      setIsFullScreen(false);
      setTopNavVisible(true);
      return;
    }
    if (activeAppId) {
      handleCloseApp(activeAppId);
    }
  }, [activeAppId, customWindow, handleCloseApp]);

  const handleMinimizeWindow = useCallback(() => {
    if (customWindow) {
      setCustomWindow(null);
      setIsFullScreen(false);
      setTopNavVisible(true);
      return;
    }
    if (activeAppId) {
      handleMinimizeApp(activeAppId);
    }
  }, [activeAppId, customWindow, handleMinimizeApp]);

  const handleUnlock = useCallback(() => {
    setIsLocked(false);

    if (typeof document === 'undefined' || (!isMobile && !isTabletOrMobile)) {
      return;
    }

    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (isStandalone) return;

    const rootEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    try {
      if (!document.fullscreenElement) {
        if (rootEl.requestFullscreen) {
          Promise.resolve(rootEl.requestFullscreen()).catch(() => {});
        } else if (rootEl.webkitRequestFullscreen) {
          Promise.resolve(rootEl.webkitRequestFullscreen()).catch(() => {});
        }
      }
    } catch {
      // Ignore browsers (like iOS Safari) that disallow element fullscreen
    }
  }, [isMobile, isTabletOrMobile]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setSpotlightOpen(false);
        setControlCenterOpen(false);
        if (isFullScreen) {
          setIsFullScreen(false);
          setTopNavVisible(true);
        } else {
          setActiveAppId(null);
          setCustomWindow(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullScreen]);

  if (isMobile) {
    return (
      <>
        <MobileHomeScreen
          reducedMotion={reducedMotion}
          brightness={brightness}
          onBrightnessChange={setBrightness}
        />
        <LockScreenOverlay
          locked={isLocked}
          onUnlock={handleUnlock}
          reducedMotion={reducedMotion}
        />
      </>
    );
  }

  if (isTabletOrMobile) {
    return (
      <>
        <TabletHomeScreen
          reducedMotion={reducedMotion}
          brightness={brightness}
          onBrightnessChange={setBrightness}
        />
        <LockScreenOverlay
          locked={isLocked}
          onUnlock={handleUnlock}
          reducedMotion={reducedMotion}
        />
      </>
    );
  }

  const handleOpenApp = (app: PortfolioApp) => {
    setActiveMenu(null);
    setSpotlightOpen(false);
    setControlCenterOpen(false);
    setCustomWindow(null);
    if (app.id === 'works') setHasOpenedWorks(true);
    setOpenAppIds((prev) => (prev.includes(app.id) ? prev : [...prev, app.id]));
    setMinimizedAppIds((prev) => prev.filter((id) => id !== app.id));
    setActiveAppId(app.id);
  };

  const handleSelectTab = (id: PortfolioApp['id']) => {
    setActiveMenu(null);
    setSpotlightOpen(false);
    setControlCenterOpen(false);
    setCustomWindow(null);
    setMinimizedAppIds((prev) => prev.filter((m) => m !== id));
    setActiveAppId(id);
  };

  const handleMenuAction = (menu: string, action: string) => {
    setActiveMenu(null);
    setSpotlightOpen(false);
    setControlCenterOpen(false);

    if (
      (menu === 'View' &&
        (action === 'Enter Full Screen' || action === 'Exit Full Screen')) ||
      (menu === 'Window' && action === 'Zoom')
    ) {
      toggleFullScreen();
      return;
    }

    if (menu === 'Window' && action === 'Minimize') {
      handleMinimizeWindow();
      return;
    }

    if (menu === 'File' && action === 'Close Window') {
      handleCloseWindow();
      return;
    }

    if (
      (menu === 'Window' && action === 'Reset Desktop Layout') ||
      (menu === 'Help' && action === 'Reset Icons & Widgets')
    ) {
      resetLayout();
      return;
    }

    if (menu === 'Finder') {
      setCustomWindow(null);
      setOpenAppIds((prev) => (prev.includes('about') ? prev : [...prev, 'about']));
      setMinimizedAppIds((prev) => prev.filter((id) => id !== 'about'));
      setActiveAppId('about');
      return;
    }

    setActiveAppId(null);
    setCustomWindow({
      title: menu === 'Apple' ? 'About This Mac' : `${menu} — ${action}`,
      subtitle:
        menu === 'Apple'
          ? 'Portfolio OS · React Three Fiber 3D Desktop Environment'
          : `Selected "${action}" from the ${menu} menu.`,
    });
  };

  const effectiveTopNavVisible =
    !isFullScreen || topNavVisible || Boolean(activeMenu) || controlCenterOpen;

  return (
    <main
      onClick={() => {
        setActiveMenu(null);
        setSpotlightOpen(false);
        setControlCenterOpen(false);
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse' && isFullScreen) {
          if (e.clientY <= 18) {
            setTopNavVisible(true);
          } else if (e.clientY > 72 && !activeMenu && !controlCenterOpen) {
            setTopNavVisible(false);
          }
        }
      }}
      className="relative h-screen w-screen overflow-hidden"
    >
      {/* 3D React Three Fiber macOS Gradient Wave Wallpaper */}
      <WallpaperScene brightness={brightness} />

      {/* Top macOS Menu Bar (auto-hides & slides down on top-edge hover in full-screen) */}
      <Navbar
        activeMenu={activeMenu}
        onSelectMenu={(menu) => {
          setSpotlightOpen(false);
          setControlCenterOpen(false);
          setActiveMenu(menu);
        }}
        onToggleSpotlight={() => {
          setActiveMenu(null);
          setControlCenterOpen(false);
          setSpotlightOpen((prev) => !prev);
        }}
        onToggleControlCenter={() => {
          setActiveMenu(null);
          setSpotlightOpen(false);
          setControlCenterOpen((prev) => !prev);
        }}
        onTriggerMenuAction={handleMenuAction}
        reducedMotion={reducedMotion}
        isFullScreen={isFullScreen}
        topNavVisible={effectiveTopNavVisible}
      />

      {/* 5 Freely Draggable Desktop Widgets + 7 Freely Draggable Right-Aligned Desktop Apps */}
      <DesktopWorkspace
        layout={layout}
        onWidgetMove={setWidgetPosition}
        onAppMove={setAppPosition}
        onOpenApp={handleOpenApp}
        bounceWorks={!hasOpenedWorks}
        reducedMotion={reducedMotion}
      />

      {/* Bottom macOS 5-Icon Application Dock (stationary) */}
      <Dock
        openAppIds={openAppIds}
        minimizedAppIds={minimizedAppIds}
        activeAppId={activeAppId}
        onOpenApp={handleOpenApp}
        bounceWorks={!hasOpenedWorks}
        reducedMotion={reducedMotion}
      />

      {/* Interactive Overlays */}
      <Suspense fallback={null}>
        {spotlightOpen && (
          <LazySpotlightModal
            open={spotlightOpen}
            onClose={() => setSpotlightOpen(false)}
            onLaunchApp={handleOpenApp}
            reducedMotion={reducedMotion}
          />
        )}

        {controlCenterOpen && (
          <LazyControlCenter
            open={controlCenterOpen}
            variant="desktop"
            onClose={() => setControlCenterOpen(false)}
            brightness={brightness}
            onBrightnessChange={setBrightness}
            reducedMotion={reducedMotion}
          />
        )}

        {/* Separate Desktop App Windows (each app opens in its own independent window) */}
        {openAppIds
          .filter((id) => !minimizedAppIds.includes(id))
          .map((id, index) => {
            const isFocused = activeAppId === id && !customWindow;
            return (
              <LazyAppDetailModal
                key={id}
                appId={id}
                onClose={() => handleCloseApp(id)}
                onMinimize={() => handleMinimizeApp(id)}
                onToggleFullScreen={() => {
                  setActiveAppId(id);
                  toggleFullScreen();
                }}
                isDesktopMode
                isFullScreen={isFullScreen && isFocused}
                topNavVisible={effectiveTopNavVisible}
                windowPos={windowPositions[id] ?? null}
                onWindowMove={(pos) =>
                  setWindowPositions((prev) => ({ ...prev, [id]: pos }))
                }
                zIndex={isFullScreen && isFocused ? 48 : isFocused ? 46 : 45}
                onFocus={() => {
                  setCustomWindow(null);
                  setActiveAppId(id);
                }}
                onIframeHoverChange={setCursorOverIframe}
                cascadeIndex={index}
                reducedMotion={reducedMotion}
              />
            );
          })}

        {customWindow && (
          <LazyAppDetailModal
            appId={null}
            customWindow={customWindow}
            onClose={() => {
              setCustomWindow(null);
              setIsFullScreen(false);
              setTopNavVisible(true);
            }}
            onToggleFullScreen={toggleFullScreen}
            isDesktopMode
            isFullScreen={isFullScreen}
            topNavVisible={effectiveTopNavVisible}
            windowPos={windowPos}
            onWindowMove={setWindowPosition}
            zIndex={47}
            reducedMotion={reducedMotion}
          />
        )}
      </Suspense>

      {/* Transparent Lock Screen across Desktop (smooth unlock on click anywhere) */}
      <LockScreenOverlay
        locked={isLocked}
        onUnlock={() => setIsLocked(false)}
        reducedMotion={reducedMotion}
      />

      {/* macOS Pointer Cursor (always above lock screen, popups & menus; hidden over iframes) */}
      <MacCursor hidden={cursorOverIframe} />
    </main>
  );
}
