import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X } from 'lucide-react';
import { PORTFOLIO_APPS, PortfolioApp } from '../data/portfolio';
import { PortfolioIconArtwork } from './shared/PortfolioIcons';

interface MacCursorProps {
  hidden?: boolean;
}

export function MacCursor({ hidden = false }: MacCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let activated = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!activated) {
        activated = true;
        document.body.classList.add('custom-cursor-active');
      }
      const el = cursorRef.current;
      if (el) {
        el.style.left = '0px';
        el.style.top = '0px';
        el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed z-[9999] hidden sm:block ${
        hidden ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ left: '31.7%', top: '88.6%', willChange: 'transform' }}
    >
      <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
        <path
          d="M2 1.5L2 19.5L6.8 14.8L10.3 22L13 20.7L9.5 13.6L16.2 13.6L2 1.5Z"
          fill="#000000"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

interface SpotlightModalProps {
  open: boolean;
  onClose: () => void;
  onLaunchApp: (app: PortfolioApp) => void;
  reducedMotion: boolean;
}

export function SpotlightModal({
  open,
  onClose,
  onLaunchApp,
  reducedMotion,
}: SpotlightModalProps) {
  const [query, setQuery] = useState('');

  const filtered = PORTFOLIO_APPS.filter(
    (app) =>
      app.label.toLowerCase().includes(query.trim().toLowerCase()) ||
      app.description.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label="Spotlight Search"
          className="fixed top-[20%] left-1/2 z-40 w-[min(520px,92vw)] -translate-x-1/2 overflow-hidden rounded-2xl shadow-2xl"
          style={{
            backgroundColor: 'rgba(33, 33, 33, 0.94)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <div className="flex items-center gap-3 border-b border-white/12 px-4 py-3">
            <Search className="h-5 w-5 text-white/70" aria-hidden="true" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Spotlight Search"
              className="w-full bg-transparent text-[15px] text-white placeholder:text-white/45 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Spotlight"
              className="rounded p-1 text-white/60 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="max-h-[280px] overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <p className="px-3 py-4 text-center text-[13px] text-white/55">
                No matching applications
              </p>
            ) : (
              filtered.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => {
                    onLaunchApp(app);
                    onClose();
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-white hover:bg-[#FF5722]"
                >
                  <div className="h-7 w-7 shrink-0 overflow-hidden rounded-md">
                    <PortfolioIconArtwork id={app.id} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium leading-[1.2]">{app.label}</div>
                    <div className="truncate text-[11px] text-white/65">{app.description}</div>
                  </div>
                </button>
              ))
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

