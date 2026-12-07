import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { PORTFOLIO_APPS, PortfolioApp } from '../data/portfolio';
import { PortfolioIconArtwork } from './shared/PortfolioIcons';
import {
  CalendarWidgetCard,
  CurrentlyExploringWidgetCard,
  MemoriesWidgetCard,
  ProfileWidgetCard,
  useLeicesterWeather,
  WeatherWidgetCard,
} from './shared/PortfolioWidgets';
import {
  clampDesktopPoint,
  DesktopLayoutState,
  Point2D,
  WidgetKey,
} from '../hooks/useDesktopLayout';

interface DraggableDesktopItemProps {
  id: string;
  pos: Point2D;
  zIndex: number;
  widthClass?: string;
  onFocus: (id: string) => void;
  onCommitPosition: (pos: Point2D) => void;
  className?: string;
  children: ReactNode;
}

function DraggableDesktopItem({
  id,
  pos,
  zIndex,
  widthClass = '',
  onFocus,
  onCommitPosition,
  className = '',
  children,
}: DraggableDesktopItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const [livePos, setLivePos] = useState<Point2D | null>(null);
  const [dragging, setDragging] = useState(false);
  const suppressClickRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    onFocus(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = pos.x;
    const origY = pos.y;
    let moved = false;

    const rect = itemRef.current?.getBoundingClientRect();
    const itemW = rect?.width ?? 120;
    const itemH = rect?.height ?? 100;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 5) {
        moved = true;
        setDragging(true);
      }
      if (moved) {
        setLivePos(clampDesktopPoint(origX + dx, origY + dy, itemW, itemH));
      }
    };

    const onUp = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);

      if (moved) {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        const finalPt = clampDesktopPoint(origX + dx, origY + dy, itemW, itemH);
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 80);
        setLivePos(null);
        setDragging(false);
        onCommitPosition(finalPt);
      } else {
        setDragging(false);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const displayPos = livePos ?? pos;

  return (
    <div
      ref={itemRef}
      onPointerDown={handlePointerDown}
      onClickCapture={(e) => {
        if (suppressClickRef.current) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
      style={{
        left: `${displayPos.x}px`,
        top: `${displayPos.y}px`,
        zIndex: dragging ? 90 : zIndex,
        transform: dragging ? 'scale(1.02)' : 'scale(1)',
        transition: dragging
          ? 'none'
          : 'transform 140ms ease-out, left 280ms cubic-bezier(0.22, 1, 0.36, 1), top 280ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`pointer-events-auto fixed touch-none select-none ${widthClass} ${className}`}
    >
      {children}
    </div>
  );
}

interface DesktopWorkspaceProps {
  layout: DesktopLayoutState;
  onWidgetMove: (key: WidgetKey, pos: Point2D) => void;
  onAppMove: (id: PortfolioApp['id'], pos: Point2D) => void;
  onOpenApp: (app: PortfolioApp) => void;
  bounceWorks?: boolean;
  reducedMotion: boolean;
}

export function DesktopWorkspace({
  layout,
  onWidgetMove,
  onAppMove,
  onOpenApp,
  bounceWorks = false,
  reducedMotion,
}: DesktopWorkspaceProps) {
  const { weather, refreshWithLocation } = useLeicesterWeather();
  const containerRef = useRef<HTMLDivElement>(null);
  const [zCounter, setZCounter] = useState(25);
  const [zOrder, setZOrder] = useState<Record<string, number>>({});

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.desktop-widget-item'),
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const bringToFront = (id: string) => {
    setZCounter((prev) => {
      const next = prev + 1;
      setZOrder((orders) => ({ ...orders, [id]: next }));
      return next;
    });
  };

  const byId = (id: PortfolioApp['id']) =>
    PORTFOLIO_APPS.find((a) => a.id === id)!;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-20"
    >
      {/* 5 Freely Draggable Desktop Widgets */}
      <DraggableDesktopItem
        id="widget-profile"
        pos={layout.widgets.profile}
        zIndex={zOrder['widget-profile'] ?? 20}
        widthClass="w-[340px] h-[94px]"
        className="desktop-widget-item"
        onFocus={bringToFront}
        onCommitPosition={(pos) => onWidgetMove('profile', pos)}
      >
        <ProfileWidgetCard onClick={() => onOpenApp(byId('about'))} />
      </DraggableDesktopItem>

      <DraggableDesktopItem
        id="widget-weather"
        pos={layout.widgets.weather}
        zIndex={zOrder['widget-weather'] ?? 20}
        widthClass="w-[164px] h-[142px]"
        className="desktop-widget-item"
        onFocus={bringToFront}
        onCommitPosition={(pos) => onWidgetMove('weather', pos)}
      >
        <WeatherWidgetCard
          weather={weather}
          onLocate={refreshWithLocation}
          onClick={() => onOpenApp(byId('maps'))}
          compact
        />
      </DraggableDesktopItem>

      <DraggableDesktopItem
        id="widget-memories"
        pos={layout.widgets.memories}
        zIndex={zOrder['widget-memories'] ?? 20}
        widthClass="w-[164px] h-[142px]"
        className="desktop-widget-item"
        onFocus={bringToFront}
        onCommitPosition={(pos) => onWidgetMove('memories', pos)}
      >
        <MemoriesWidgetCard
          reducedMotion={reducedMotion}
          onClick={() => onOpenApp(byId('photos'))}
          compact
        />
      </DraggableDesktopItem>

      <DraggableDesktopItem
        id="widget-exploring"
        pos={layout.widgets.exploring}
        zIndex={zOrder['widget-exploring'] ?? 20}
        widthClass="w-[340px] h-[92px]"
        className="desktop-widget-item"
        onFocus={bringToFront}
        onCommitPosition={(pos) => onWidgetMove('exploring', pos)}
      >
        <CurrentlyExploringWidgetCard
          onClick={() => onOpenApp(byId('library'))}
          compact
        />
      </DraggableDesktopItem>

      <DraggableDesktopItem
        id="widget-calendar"
        pos={layout.widgets.calendar}
        zIndex={zOrder['widget-calendar'] ?? 20}
        widthClass="w-[340px] h-[178px]"
        className="desktop-widget-item"
        onFocus={bringToFront}
        onCommitPosition={(pos) => onWidgetMove('calendar', pos)}
      >
        <CalendarWidgetCard onClick={() => onOpenApp(byId('works'))} compact />
      </DraggableDesktopItem>

      {/* 7 Freely Draggable Desktop App Icons */}
      {PORTFOLIO_APPS.map((app) => (
        <DraggableDesktopItem
          key={app.id}
          id={`app-${app.id}`}
          pos={layout.apps[app.id]}
          zIndex={zOrder[`app-${app.id}`] ?? 21}
          widthClass="w-[76px]"
          onFocus={bringToFront}
          onCommitPosition={(pos) => onAppMove(app.id, pos)}
        >
          <motion.button
            type="button"
            whileHover={reducedMotion ? undefined : { scale: 1.05 }}
            whileTap={reducedMotion ? undefined : { scale: 0.95 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            onClick={(e) => {
              e.stopPropagation();
              onOpenApp(app);
            }}
            className="flex w-[76px] flex-col items-center gap-1 rounded-xl p-1 text-center focus-visible:outline-2 focus-visible:outline-white"
          >
            <div
              className={`h-[54px] w-[54px] overflow-hidden rounded-[13px] shadow-lg ${
                app.id === 'works' && bounceWorks && !reducedMotion ? 'macos-works-bounce' : ''
              }`}
            >
              <PortfolioIconArtwork id={app.id} />
            </div>
            <span className="text-[12px] font-medium leading-[1.2] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
              {app.label}
            </span>
          </motion.button>
        </DraggableDesktopItem>
      ))}
    </div>
  );
}
