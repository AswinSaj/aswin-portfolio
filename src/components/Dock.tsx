import { useState } from 'react';
import { motion } from 'motion/react';
import { DESKTOP_DOCK_IDS, PORTFOLIO_APPS, PortfolioApp } from '../data/portfolio';
import { PortfolioIconArtwork } from './shared/PortfolioIcons';

interface DockProps {
  openAppIds: PortfolioApp['id'][];
  minimizedAppIds?: PortfolioApp['id'][];
  activeAppId?: PortfolioApp['id'] | null;
  onOpenApp: (app: PortfolioApp) => void;
  bounceWorks?: boolean;
  reducedMotion: boolean;
}

export function Dock({
  openAppIds,
  minimizedAppIds = [],
  activeAppId = null,
  onOpenApp,
  bounceWorks = false,
  reducedMotion,
}: DockProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const dockApps = DESKTOP_DOCK_IDS.map((id) =>
    PORTFOLIO_APPS.find((app) => app.id === id)!,
  );

  // Non-dock apps (e.g. Library, Notes) that are minimized appear in the right section of the macOS Dock
  const minimizedNonDockApps = minimizedAppIds
    .filter((id) => !DESKTOP_DOCK_IDS.includes(id))
    .map((id) => PORTFOLIO_APPS.find((app) => app.id === id))
    .filter((app): app is PortfolioApp => Boolean(app));

  return (
    <footer
      aria-label="Application Dock"
      className="pointer-events-none fixed bottom-[10px] left-0 right-0 z-30 flex justify-center px-3"
    >
      <nav
        aria-label="Dock"
        className="pointer-events-auto flex h-[70px] items-center justify-center gap-[10px] rounded-[18px] px-3 shadow-2xl"
        style={{
          backgroundColor: 'rgba(33, 33, 33, 0.56)',
          border: '1px solid rgba(255, 255, 255, 0.24)',
        }}
      >
        {dockApps.map((app) => {
          const isOpenOrMinimized =
            app.id === 'about' ||
            openAppIds.includes(app.id) ||
            minimizedAppIds.includes(app.id);
          const isCurrent = activeAppId === app.id;
          return (
            <div key={app.id} className="relative flex flex-col items-center">
              {hoveredId === app.id && (
                <div
                  role="tooltip"
                  className="pointer-events-none absolute -top-9 z-40 whitespace-nowrap rounded-md px-2.5 py-1 text-[12px] font-medium leading-[1.2] text-white shadow-md"
                  style={{
                    backgroundColor: 'rgba(33, 33, 33, 0.92)',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                  }}
                >
                  {minimizedAppIds.includes(app.id)
                    ? `Restore ${app.label}`
                    : app.label}
                </div>
              )}

              <motion.button
                type="button"
                aria-label={app.label}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenApp(app);
                }}
                onHoverStart={() => setHoveredId(app.id)}
                onHoverEnd={() => setHoveredId(null)}
                whileHover={
                  reducedMotion
                    ? undefined
                    : {
                        scale: 1.05,
                        filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.48))',
                      }
                }
                whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className={`relative flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[12px] focus-visible:outline-2 focus-visible:outline-white ${
                  app.id === 'works' && bounceWorks && !reducedMotion ? 'macos-works-bounce' : ''
                }`}
              >
                <PortfolioIconArtwork id={app.id} />
              </motion.button>

              {isOpenOrMinimized && (
                <span
                  aria-hidden="true"
                  className={`mt-[2px] h-[4px] w-[4px] rounded-full ${
                    isCurrent ? 'bg-white' : 'bg-black/85'
                  }`}
                />
              )}
            </div>
          );
        })}

        {minimizedNonDockApps.length > 0 && (
          <>
            <span
              aria-hidden="true"
              className="mx-0.5 h-9 w-[1px] bg-white/25"
            />
            {minimizedNonDockApps.map((app) => (
              <div key={app.id} className="relative flex flex-col items-center">
                {hoveredId === `min-${app.id}` && (
                  <div
                    role="tooltip"
                    className="pointer-events-none absolute -top-9 z-40 whitespace-nowrap rounded-md px-2.5 py-1 text-[12px] font-medium leading-[1.2] text-white shadow-md"
                    style={{
                      backgroundColor: 'rgba(33, 33, 33, 0.92)',
                      border: '1px solid rgba(255, 255, 255, 0.16)',
                    }}
                  >
                    Restore {app.label}
                  </div>
                )}
                <motion.button
                  type="button"
                  aria-label={`Restore ${app.label}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenApp(app);
                  }}
                  onHoverStart={() => setHoveredId(`min-${app.id}`)}
                  onHoverEnd={() => setHoveredId(null)}
                  whileHover={reducedMotion ? undefined : { scale: 1.08, y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="relative flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[11px] opacity-95 ring-1 ring-white/25 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <PortfolioIconArtwork id={app.id} />
                </motion.button>
                <span
                  aria-hidden="true"
                  className="mt-[2px] h-[4px] w-[4px] rounded-full bg-white/80"
                />
              </div>
            ))}
          </>
        )}
      </nav>
    </footer>
  );
}
