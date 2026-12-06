import { useCallback, useEffect, useMemo, useState } from 'react';
import { PORTFOLIO_APPS, PortfolioApp } from '../data/portfolio';

export type WidgetKey = 'profile' | 'weather' | 'memories' | 'calendar' | 'exploring';

export interface Point2D {
  x: number;
  y: number;
}

export interface DesktopLayoutState {
  widgets: Record<WidgetKey, Point2D>;
  apps: Record<PortfolioApp['id'], Point2D>;
}

interface StoredCustomLayout {
  widgets: Partial<Record<WidgetKey, Point2D>>;
  apps: Partial<Record<PortfolioApp['id'], Point2D>>;
  windowPos?: Point2D | null;
}

const STORAGE_KEY = 'portfolio_os_desktop_layout_v4';

export function clampDesktopPoint(
  x: number,
  y: number,
  itemWidth = 80,
  itemHeight = 80,
): Point2D {
  if (typeof window === 'undefined') return { x, y };
  const minX = 8;
  const minY = 34;
  const maxX = Math.max(minX, window.innerWidth - itemWidth - 8);
  const maxY = Math.max(minY, window.innerHeight - itemHeight - 12);
  return {
    x: Math.round(Math.min(maxX, Math.max(minX, x))),
    y: Math.round(Math.min(maxY, Math.max(minY, y))),
  };
}

export function getDefaultDesktopLayout(viewportWidth?: number): DesktopLayoutState {
  const vw =
    viewportWidth ?? (typeof window !== 'undefined' ? window.innerWidth : 1440);

  // Align all 7 desktop icons cleanly to the right edge (two vertical right-hand columns)
  const rightMostColX = Math.max(460, vw - 96);
  const secondRightColX = Math.max(370, vw - 186);

  const widgets: Record<WidgetKey, Point2D> = {
    profile: { x: 20, y: 44 },
    weather: { x: 20, y: 150 },
    memories: { x: 196, y: 150 },
    exploring: { x: 20, y: 304 },
    calendar: { x: 20, y: 408 },
  };

  const apps: Record<PortfolioApp['id'], Point2D> = {
    works: { x: rightMostColX, y: 48 },
    about: { x: rightMostColX, y: 148 },
    photos: { x: rightMostColX, y: 248 },
    maps: { x: rightMostColX, y: 348 },
    contact: { x: secondRightColX, y: 48 },
    library: { x: secondRightColX, y: 148 },
    notes: { x: secondRightColX, y: 248 },
  };

  return { widgets, apps };
}

function loadCustomLayout(): StoredCustomLayout {
  if (typeof window === 'undefined') {
    return { widgets: {}, apps: {}, windowPos: null };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { widgets: {}, apps: {}, windowPos: null };
    const parsed = JSON.parse(raw) as Partial<StoredCustomLayout>;

    const widgets: Partial<Record<WidgetKey, Point2D>> = {};
    const widgetKeys: WidgetKey[] = ['profile', 'weather', 'memories', 'calendar', 'exploring'];
    widgetKeys.forEach((k) => {
      const pt = parsed.widgets?.[k];
      if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
        widgets[k] = clampDesktopPoint(pt.x, pt.y, 160, 120);
      }
    });

    const apps: Partial<Record<PortfolioApp['id'], Point2D>> = {};
    PORTFOLIO_APPS.forEach((app) => {
      const pt = parsed.apps?.[app.id];
      if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
        apps[app.id] = clampDesktopPoint(pt.x, pt.y, 76, 86);
      }
    });

    const windowPos =
      parsed.windowPos &&
      typeof parsed.windowPos.x === 'number' &&
      typeof parsed.windowPos.y === 'number'
        ? clampDesktopPoint(parsed.windowPos.x, parsed.windowPos.y, 520, 380)
        : null;

    return { widgets, apps, windowPos };
  } catch {
    return { widgets: {}, apps: {}, windowPos: null };
  }
}

export function useDesktopLayout() {
  const [custom, setCustom] = useState<StoredCustomLayout>(() => loadCustomLayout());
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440,
  );

  useEffect(() => {
    const updateWidth = () => setViewportWidth(window.innerWidth);
    updateWidth();
    window.addEventListener('resize', updateWidth);
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateWidth)
        : null;
    ro?.observe(document.documentElement);
    return () => {
      window.removeEventListener('resize', updateWidth);
      ro?.disconnect();
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
    } catch {
      // Ignore storage quota errors
    }
  }, [custom]);

  const layout = useMemo<DesktopLayoutState>(() => {
    const defaults = getDefaultDesktopLayout(viewportWidth);
    return {
      widgets: {
        ...defaults.widgets,
        ...custom.widgets,
      },
      apps: {
        ...defaults.apps,
        ...custom.apps,
      },
    };
  }, [custom, viewportWidth]);

  const setWidgetPosition = useCallback((key: WidgetKey, pos: Point2D) => {
    setCustom((prev) => ({
      ...prev,
      widgets: {
        ...prev.widgets,
        [key]: pos,
      },
    }));
  }, []);

  const setAppPosition = useCallback((id: PortfolioApp['id'], pos: Point2D) => {
    setCustom((prev) => ({
      ...prev,
      apps: {
        ...prev.apps,
        [id]: pos,
      },
    }));
  }, []);

  const setWindowPosition = useCallback((pos: Point2D | null) => {
    setCustom((prev) => ({
      ...prev,
      windowPos: pos,
    }));
  }, []);

  const resetLayout = useCallback(() => {
    setCustom({ widgets: {}, apps: {}, windowPos: null });
  }, []);

  return {
    layout,
    windowPos: custom.windowPos ?? null,
    setWidgetPosition,
    setAppPosition,
    setWindowPosition,
    resetLayout,
  };
}
