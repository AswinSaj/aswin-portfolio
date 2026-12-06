import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, ExternalLink, Eye, FileText, Maximize2, Minimize2, Minus, X } from 'lucide-react';
import {
  APP_RICH_CONTENT,
  CV_DOWNLOAD_FILENAME,
  CV_PDF_URL,
  MEMORIES_DATA,
  PORTFOLIO_APPS,
  PortfolioApp,
} from '../../data/portfolio';
import { PortfolioIconArtwork } from './PortfolioIcons';
import { clampDesktopPoint, Point2D } from '../../hooks/useDesktopLayout';

interface AppDetailModalProps {
  appId: PortfolioApp['id'] | null;
  customWindow?: { title: string; subtitle: string } | null;
  onClose: () => void;
  reducedMotion: boolean;
  isDesktopMode?: boolean;
  isFullScreen?: boolean;
  topNavVisible?: boolean;
  onToggleFullScreen?: () => void;
  onMinimize?: () => void;
  openTabs?: PortfolioApp['id'][];
  onSelectTab?: (id: PortfolioApp['id']) => void;
  onCloseTab?: (id: PortfolioApp['id']) => void;
  windowPos?: Point2D | null;
  onWindowMove?: (pos: Point2D) => void;
}

function getCenteredWindowPos(width = 580, height = 480): Point2D {
  if (typeof window === 'undefined') return { x: 240, y: 90 };
  return {
    x: Math.max(16, Math.round((window.innerWidth - width) / 2)),
    y: Math.max(46, Math.round((window.innerHeight - height) / 2)),
  };
}

export function AppDetailModal({
  appId,
  customWindow,
  onClose,
  reducedMotion,
  isDesktopMode = false,
  isFullScreen = false,
  topNavVisible = true,
  onToggleFullScreen,
  onMinimize,
  openTabs = [],
  onSelectTab,
  onCloseTab,
  windowPos = null,
  onWindowMove,
}: AppDetailModalProps) {
  const appMeta = appId ? PORTFOLIO_APPS.find((a) => a.id === appId) : null;
  const content = appId ? APP_RICH_CONTENT[appId] : null;
  const isOpen = Boolean(appMeta || customWindow);

  const windowRef = useRef<HTMLDivElement>(null);
  const [livePos, setLivePos] = useState<Point2D | null>(null);
  const [draggingWindow, setDraggingWindow] = useState(false);
  const [aboutTab, setAboutTab] = useState<'overview' | 'pdf'>('overview');

  // Reset transient live drag position when entering full screen or closing
  useEffect(() => {
    if (isFullScreen || !isOpen) {
      setLivePos(null);
      setDraggingWindow(false);
    }
    if (!isOpen || appId !== 'about') {
      setAboutTab('overview');
    }
  }, [isFullScreen, isOpen, appId]);

  const handleTitleBarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktopMode || isFullScreen) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement).closest('button, [role="tab"]')) return;

    const rect = windowRef.current?.getBoundingClientRect();
    const winW = rect?.width ?? 580;
    const winH = rect?.height ?? 460;
    const basePos = livePos ?? windowPos ?? getCenteredWindowPos(winW, winH);
    const startX = e.clientX;
    const startY = e.clientY;
    let moved = false;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 4) {
        moved = true;
        setDraggingWindow(true);
      }
      if (moved) {
        setLivePos(clampDesktopPoint(basePos.x + dx, basePos.y + dy, winW, winH));
      }
    };

    const onUp = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (moved) {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        const finalPt = clampDesktopPoint(basePos.x + dx, basePos.y + dy, winW, winH);
        setLivePos(null);
        setDraggingWindow(false);
        onWindowMove?.(finalPt);
      } else {
        setDraggingWindow(false);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  // Compute desktop window geometry so normal -> full screen scales smoothly across 100% of the website
  const desktopWinPos = livePos ?? windowPos ?? getCenteredWindowPos(580, 480);
  const desktopContainerStyle: React.CSSProperties = isDesktopMode
    ? isFullScreen
      ? {
          left: '0px',
          top: topNavVisible ? '30px' : '0px',
          width: '100vw',
          height: topNavVisible ? 'calc(100vh - 30px)' : '100vh',
          maxHeight: '100vh',
          borderRadius: '0px',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          zIndex: 45,
          transition: reducedMotion
            ? 'none'
            : 'left 0.4s cubic-bezier(0.22, 1, 0.36, 1), top 0.32s cubic-bezier(0.22, 1, 0.36, 1), width 0.4s cubic-bezier(0.22, 1, 0.36, 1), height 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
        }
      : {
          left: `${desktopWinPos.x}px`,
          top: `${desktopWinPos.y}px`,
          width: 'min(580px, 92vw)',
          height: 'auto',
          maxHeight: '78vh',
          borderRadius: '16px',
          border: '1px solid rgba(0, 0, 0, 0.14)',
          zIndex: 45,
          transition:
            draggingWindow || reducedMotion
              ? 'none'
              : 'left 0.4s cubic-bezier(0.22, 1, 0.36, 1), top 0.4s cubic-bezier(0.22, 1, 0.36, 1), width 0.4s cubic-bezier(0.22, 1, 0.36, 1), height 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
        }
    : {
        border: '1px solid rgba(0, 0, 0, 0.14)',
      };

  const showWindowTabs =
    isDesktopMode && Boolean(appMeta) && openTabs.length > 0 && Boolean(onSelectTab);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={windowRef}
          initial={reducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={
            reducedMotion
              ? undefined
              : { opacity: 0, scale: 0.88, y: isDesktopMode ? 48 : 10 }
          }
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label={appMeta?.label ?? customWindow?.title ?? 'Window'}
          className={
            isDesktopMode
              ? 'fixed flex flex-col overflow-hidden bg-white text-black shadow-2xl'
              : 'fixed top-1/2 left-1/2 z-50 w-[min(520px,92vw)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-white text-black shadow-2xl'
          }
          style={desktopContainerStyle}
        >
          {/* macOS / iOS Title Bar (draggable in desktop windowed mode) */}
          <div
            onPointerDown={handleTitleBarPointerDown}
            onDoubleClick={() => {
              if (isDesktopMode && onToggleFullScreen) onToggleFullScreen();
            }}
            className={`flex shrink-0 items-center justify-between border-b border-black/10 bg-[#F5F5F7] px-4 py-2.5 select-none ${
              isDesktopMode && !isFullScreen ? 'cursor-grab active:cursor-grabbing' : ''
            }`}
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Close window"
                title="Close"
                onClick={onClose}
                className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FF5F57] text-[#4D0000] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-black"
              >
                <X className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </button>

              {onMinimize ? (
                <button
                  type="button"
                  aria-label="Minimise window"
                  title="Minimise"
                  onClick={onMinimize}
                  className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FEBC2E] text-[#664100] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-black"
                >
                  <Minus className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </button>
              ) : (
                <span className="h-3.5 w-3.5 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
              )}

              {onToggleFullScreen ? (
                <button
                  type="button"
                  aria-label={isFullScreen ? 'Exit Full Screen' : 'Enter Full Screen'}
                  title={isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
                  onClick={onToggleFullScreen}
                  className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#28C840] text-[#0A3D12] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-black"
                >
                  {isFullScreen ? (
                    <Minimize2 className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  )}
                </button>
              ) : (
                <span className="h-3.5 w-3.5 rounded-full bg-[#28C840]" aria-hidden="true" />
              )}
            </div>

            <span className="text-[13px] font-semibold text-black">
              {appMeta?.label ?? customWindow?.title}
            </span>

            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="rounded-full p-1 text-black/60 hover:bg-black/8 hover:text-black"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* macOS Window Tab Strip inside the opened App Window (when tabs are open on desktop) */}
          {showWindowTabs && (
            <div
              role="tablist"
              aria-label="Opened App Tabs"
              className="dock-scroll flex shrink-0 items-center gap-1 overflow-x-auto border-b border-black/10 bg-[#ECECEE] px-3 py-1.5"
            >
              {openTabs.map((tabId) => {
                const tabApp = PORTFOLIO_APPS.find((a) => a.id === tabId);
                if (!tabApp) return null;
                const isActiveTab = tabId === appId;
                return (
                  <div
                    key={tabId}
                    role="tab"
                    aria-selected={isActiveTab}
                    onClick={() => onSelectTab?.(tabId)}
                    className={`group flex h-[28px] min-w-[100px] max-w-[160px] flex-1 cursor-pointer items-center justify-between gap-1.5 rounded-lg px-2.5 text-[12px] font-medium transition-colors ${
                      isActiveTab
                        ? 'bg-white text-black shadow-sm'
                        : 'text-black/65 hover:bg-black/6 hover:text-black'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span className="h-4 w-4 shrink-0 overflow-hidden rounded-[4px]">
                        <PortfolioIconArtwork id={tabApp.id} />
                      </span>
                      <span className="truncate">{tabApp.label}</span>
                    </span>
                    {onCloseTab && (
                      <button
                        type="button"
                        aria-label={`Close ${tabApp.label} tab`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onCloseTab(tabId);
                        }}
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-black/45 hover:bg-black/10 hover:text-black"
                      >
                        <X className="h-2.5 w-2.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Inner Tabs inside About (Overview | CV PDF) */}
          {appMeta?.id === 'about' && (
            <div
              role="tablist"
              aria-label="About sections"
              className="flex shrink-0 items-center justify-between gap-2 border-b border-black/10 bg-[#F5F5F7] px-4 py-1.5"
            >
              <div className="inline-flex rounded-lg bg-black/[0.06] p-0.5">
                <button
                  type="button"
                  role="tab"
                  aria-selected={aboutTab === 'overview'}
                  onClick={() => setAboutTab('overview')}
                  className={`rounded-md px-3 py-1 text-[11.5px] font-medium transition-all ${
                    aboutTab === 'overview'
                      ? 'bg-white text-black shadow-xs'
                      : 'text-black/60 hover:text-black'
                  }`}
                >
                  Overview
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={aboutTab === 'pdf'}
                  onClick={() => setAboutTab('pdf')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-[11.5px] font-medium transition-all ${
                    aboutTab === 'pdf'
                      ? 'bg-white text-black shadow-xs'
                      : 'text-black/60 hover:text-black'
                  }`}
                >
                  <FileText className="h-3 w-3 text-black/65" aria-hidden="true" />
                  <span>CV (PDF)</span>
                </button>
              </div>

              {aboutTab === 'pdf' && (
                <div className="flex items-center gap-1.5">
                  <a
                    href={CV_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-black/10 bg-white px-2.5 py-1 text-[11.5px] font-medium text-black transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-black"
                  >
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    <span>Open</span>
                  </a>
                  <a
                    href={CV_PDF_URL}
                    download={CV_DOWNLOAD_FILENAME}
                    className="inline-flex items-center gap-1 rounded-md bg-black/85 px-2.5 py-1 text-[11.5px] font-medium text-white transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-black"
                  >
                    <Download className="h-3 w-3" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Body */}
          {appMeta?.id === 'about' && aboutTab === 'pdf' ? (
            <div
              className={`flex flex-col bg-[#F5F5F7] ${
                isDesktopMode
                  ? isFullScreen
                    ? 'flex-1'
                    : 'h-[min(560px,calc(78vh-118px))]'
                  : 'h-[65vh]'
              }`}
            >
              <iframe
                src={`${CV_PDF_URL}#view=FitH`}
                title="Aswin Sajan CV"
                className="h-full w-full flex-1 border-0 bg-white"
              />
            </div>
          ) : (
          <div
            className={`overflow-y-auto p-5 ${
              isDesktopMode
                ? isFullScreen
                  ? 'flex-1 px-6 py-6 sm:px-10'
                  : appMeta?.id === 'about'
                    ? 'max-h-[calc(78vh-118px)]'
                    : 'max-h-[calc(78vh-82px)]'
                : 'max-h-[65vh]'
            }`}
          >
            <div className={isDesktopMode && isFullScreen ? 'mx-auto max-w-4xl' : ''}>
              {appMeta && content ? (
                <div>
                  <div className="mb-4 flex items-center gap-3.5">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl shadow">
                      <PortfolioIconArtwork id={appMeta.id} />
                    </div>
                    <div>
                      <h2 className="text-[17px] font-bold leading-[1.2] text-black">
                        {content.heading}
                      </h2>
                      <p className="mt-0.5 text-[12.5px] text-[#333333]">
                        {appMeta.description}
                      </p>
                    </div>
                  </div>

                  {appMeta.id === 'about' && (
                    <div className="mb-3 rounded-xl border border-black/8 bg-[#F8F9FA] p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/[0.06] text-black/75">
                            <FileText className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-[13.5px] font-semibold text-black">
                              Curriculum Vitae (PDF)
                            </div>
                            <div className="truncate text-[11px] font-medium text-[#555555]">
                              aswin_developer.pdf
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setAboutTab('pdf')}
                            className="inline-flex items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1 text-[11.5px] font-medium text-black transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-black"
                          >
                            <Eye className="h-3 w-3" aria-hidden="true" />
                            <span>Preview</span>
                          </button>

                          <a
                            href={CV_PDF_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1 text-[11.5px] font-medium text-black transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-black"
                          >
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            <span>Open</span>
                          </a>

                          <a
                            href={CV_PDF_URL}
                            download={CV_DOWNLOAD_FILENAME}
                            className="inline-flex items-center gap-1 rounded-lg bg-black/85 px-2.5 py-1 text-[11.5px] font-medium text-white transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-black"
                          >
                            <Download className="h-3 w-3" aria-hidden="true" />
                            <span>Download</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {appMeta.id === 'photos' && (
                    <div
                      className={`mb-4 grid gap-2.5 ${
                        isDesktopMode && isFullScreen ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2'
                      }`}
                    >
                      {MEMORIES_DATA.map((m) => (
                        <div
                          key={m.title}
                          className={`relative overflow-hidden rounded-xl bg-slate-100 ${
                            isDesktopMode && isFullScreen ? 'h-40' : 'h-28'
                          }`}
                        >
                          <img
                            src={m.src}
                            alt={m.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2.5 py-1.5 text-white">
                            <div className="truncate text-[11px] font-semibold">{m.title}</div>
                            <div className="truncate text-[9.5px] text-white/80">
                              {m.location}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-2.5">
                    {content.items.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-black/8 bg-[#F8F9FA] p-3"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-[13.5px] font-semibold text-black">
                            {item.title}
                          </span>
                          <span className="text-[11px] font-medium text-[#555555]">
                            {item.meta}
                          </span>
                        </div>
                        <p className="mt-1 text-[12.5px] leading-[1.35] text-[#333333]">
                          {item.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                customWindow && (
                  <div>
                    <h2 className="text-[16px] font-bold text-black">{customWindow.title}</h2>
                    <p className="mt-1.5 text-[13.5px] leading-[1.4] text-[#333333]">
                      {customWindow.subtitle}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
