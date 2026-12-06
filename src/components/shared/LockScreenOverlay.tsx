import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';

interface LockScreenOverlayProps {
  locked: boolean;
  onUnlock: () => void;
  reducedMotion: boolean;
}

// Continuous monoline cursive "hello" path crafted to match Apple's hello script
const HELLO_CURSIVE_PATH =
  'M 36 150 C 72 134, 118 84, 124 44 C 128 24, 104 24, 98 48 C 92 78, 86 124, 80 162 C 88 128, 110 98, 132 100 C 150 102, 144 134, 144 150 C 144 164, 162 164, 182 148 C 202 132, 218 112, 214 100 C 210 90, 188 94, 184 114 C 180 138, 192 162, 218 160 C 238 158, 256 140, 274 114 C 296 80, 314 48, 310 34 C 306 22, 286 24, 280 48 C 272 80, 268 122, 270 148 C 272 164, 292 164, 314 146 C 334 128, 350 100, 366 72 C 378 50, 384 38, 380 32 C 376 22, 356 24, 350 48 C 342 80, 338 122, 340 148 C 342 164, 362 164, 386 146 C 406 134, 434 98, 464 104 C 444 96, 418 110, 416 138 C 414 158, 436 166, 458 156 C 476 146, 482 120, 466 104 C 470 126, 492 134, 514 122 C 526 116, 532 106, 536 96';

export function LockScreenOverlay({
  locked,
  onUnlock,
  reducedMotion,
}: LockScreenOverlayProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!locked) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onUnlock();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [locked, onUnlock]);

  useEffect(() => {
    const pathEl = pathRef.current;
    const subEl = subtitleRef.current;
    const hintEl = hintRef.current;
    if (!locked || !pathEl) return;

    const totalLen = pathEl.getTotalLength();

    if (reducedMotion) {
      pathEl.style.strokeDasharray = `${totalLen}`;
      pathEl.style.strokeDashoffset = '0';
      if (subEl) subEl.style.opacity = '1';
      if (hintEl) hintEl.style.opacity = '1';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(pathEl, {
        strokeDasharray: totalLen,
        strokeDashoffset: totalLen,
      });

      gsap.to(pathEl, {
        strokeDashoffset: 0,
        duration: 5.4,
        ease: 'sine.inOut',
      });

      if (subEl) {
        gsap.fromTo(
          subEl,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            delay: 3.6,
            ease: 'power2.out',
          },
        );
      }

      if (hintEl) {
        gsap.fromTo(
          hintEl,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.9,
            delay: 4.8,
            ease: 'power2.out',
          },
        );
      }
    });

    return () => ctx.revert();
  }, [locked, reducedMotion]);

  return (
    <AnimatePresence>
      {locked && (
        <motion.div
          key="portfolio-lock-screen"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome Lock Screen"
          initial={{ opacity: 1 }}
          exit={
            reducedMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  scale: 1.035,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                }
          }
          onClick={(e) => {
            e.stopPropagation();
            onUnlock();
          }}
          className="fixed inset-0 z-[5000] flex cursor-pointer flex-col items-center justify-center px-6 text-center select-none"
          style={{
            background:
              'linear-gradient(155deg, rgba(255, 255, 255, 0.11) 0%, rgba(232, 238, 252, 0.08) 48%, rgba(24, 28, 48, 0.16) 100%)',
            backdropFilter: 'blur(20px) saturate(145%) brightness(0.97)',
            WebkitBackdropFilter: 'blur(20px) saturate(145%) brightness(0.97)',
            boxShadow: 'inset 0 0 80px rgba(255, 255, 255, 0.07)',
          }}
        >
          {/* Subtle frosted glass inner sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.02) 55%, rgba(15, 18, 32, 0.12) 100%)',
            }}
          />

          {/* Centered Huge Slow-Writing "hello" + Mid-Size Subtitle */}
          <div className="relative z-10 flex w-full max-w-[680px] flex-col items-center justify-center">
            <svg
              viewBox="0 0 572 196"
              fill="none"
              aria-label="hello"
              className="h-auto w-[min(360px,84vw)] sm:w-[min(480px,72vw)] lg:w-[min(580px,54vw)] overflow-visible"
              style={{
                filter: 'drop-shadow(0 8px 28px rgba(0, 0, 0, 0.28))',
              }}
            >
              <path
                ref={pathRef}
                d={HELLO_CURSIVE_PATH}
                stroke="#FFFFFF"
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <p
              ref={subtitleRef}
              className="mt-2 text-[20px] font-medium tracking-[-0.015em] text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:mt-3 sm:text-[26px] lg:text-[30px]"
              style={{ opacity: reducedMotion ? 1 : 0 }}
            >
              Welcome to Aswin&apos;s Portfolio
            </p>
          </div>

          {/* Subtle Click-Anywhere Prompt */}
          <p
            ref={hintRef}
            className="absolute bottom-8 z-10 text-[12px] font-normal tracking-[0.04em] text-white/80 drop-shadow-[0_1px_6px_rgba(0,0,0,0.28)] sm:bottom-10 sm:text-[13px]"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            Click anywhere to unlock
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
