import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Sun, Volume1, Volume2 } from 'lucide-react';
import { ControlCenterPanelKey } from './ControlCenterScene3D';

interface SmoothSliderBarProps {
  label: string;
  value: number; // 0 to 1
  onChange: (next: number) => void;
  reducedMotion: boolean;
}

function SmoothSliderBar({
  label,
  value,
  onChange,
  reducedMotion,
}: SmoothSliderBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const targetRef = useRef(value);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    targetRef.current = value;
    if (reducedMotion || !draggingRef.current) {
      setDisplayValue(value);
    }
  }, [value, reducedMotion]);

  // Smooth linear interpolation while dragging
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    const step = () => {
      setDisplayValue((prev) => {
        const diff = targetRef.current - prev;
        if (Math.abs(diff) < 0.002) return targetRef.current;
        return prev + diff * 0.32;
      });
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    targetRef.current = ratio;
    onChange(ratio);
  };

  const pct = Math.min(100, Math.max(0, displayValue * 100));

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      onPointerDown={(e) => {
        e.stopPropagation();
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault();
          onChange(Math.min(1, value + 0.05));
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault();
          onChange(Math.max(0, value - 0.05));
        }
      }}
      className="relative flex h-6 flex-1 cursor-pointer touch-none items-center focus-visible:outline-2 focus-visible:outline-white"
    >
      {/* Background Unfilled Track */}
      <div
        className="relative h-[5px] w-full overflow-hidden rounded-full"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.24)' }}
      >
        {/* Active Filled Track (#007AFF tint + crisp white core) */}
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #FFFFFF 0%, #E6F2FF 70%, #007AFF 100%)',
          }}
        />
      </div>

      {/* White Thumb */}
      <div
        className="pointer-events-none absolute top-1/2 h-[11px] w-[11px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow"
        style={{ left: `${pct}%` }}
      />
    </div>
  );
}

interface DisplaySliderProps {
  brightness: number; // 0.5 to 1.3
  onBrightnessChange: (next: number) => void;
  onHoverPanel: (key: ControlCenterPanelKey) => void;
  reducedMotion: boolean;
}

export function DisplaySlider({
  brightness,
  onBrightnessChange,
  onHoverPanel,
  reducedMotion,
}: DisplaySliderProps) {
  const normalized = Math.min(1, Math.max(0, (brightness - 0.5) / 0.8));

  return (
    <motion.div
      onMouseEnter={() => onHoverPanel('display')}
      onMouseLeave={() => onHoverPanel(null)}
      whileHover={reducedMotion ? undefined : { scale: 1.015 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="w-full rounded-[24px] px-4 py-2.5 sm:py-3 text-white"
      style={{
        background:
          'linear-gradient(90deg, rgba(0, 122, 255, 0.62) 0%, rgba(74, 134, 198, 0.45) 62%, rgba(142, 142, 147, 0.46) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.34)',
      }}
    >
      <div className="mb-2 text-[14px] font-medium leading-[1.2] text-white md:text-[15px]">
        Display
      </div>
      <div className="flex items-center gap-3">
        <Sun className="h-[14px] w-[14px] shrink-0 text-white/95" aria-hidden="true" />
        <SmoothSliderBar
          label="Display Brightness"
          value={normalized}
          onChange={(ratio) => onBrightnessChange(0.5 + ratio * 0.8)}
          reducedMotion={reducedMotion}
        />
        <Sun className="h-[18px] w-[18px] shrink-0 text-white" aria-hidden="true" />
      </div>
    </motion.div>
  );
}

interface SoundSliderProps {
  volume: number; // 0 to 1
  onVolumeChange: (next: number) => void;
  airPlayActive: boolean;
  onToggleAirPlay: () => void;
  onHoverPanel: (key: ControlCenterPanelKey) => void;
  reducedMotion: boolean;
}

export function SoundSlider({
  volume,
  onVolumeChange,
  airPlayActive,
  onToggleAirPlay,
  onHoverPanel,
  reducedMotion,
}: SoundSliderProps) {
  return (
    <motion.div
      onMouseEnter={() => onHoverPanel('sound')}
      onMouseLeave={() => onHoverPanel(null)}
      whileHover={reducedMotion ? undefined : { scale: 1.015 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="w-full rounded-[24px] px-4 py-2.5 sm:py-3 text-white"
      style={{
        background:
          'linear-gradient(90deg, rgba(0, 122, 255, 0.62) 0%, rgba(74, 134, 198, 0.45) 62%, rgba(142, 142, 147, 0.46) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.34)',
      }}
    >
      <div className="mb-2 text-[14px] font-medium leading-[1.2] text-white md:text-[15px]">
        Sound
      </div>
      <div className="flex items-center gap-3">
        <Volume1 className="h-[16px] w-[16px] shrink-0 text-white" aria-hidden="true" />
        <SmoothSliderBar
          label="Sound Volume"
          value={volume}
          onChange={onVolumeChange}
          reducedMotion={reducedMotion}
        />
        <Volume2 className="h-[18px] w-[18px] shrink-0 text-white" aria-hidden="true" />
        <motion.button
          type="button"
          onClick={onToggleAirPlay}
          whileHover={reducedMotion ? undefined : { scale: 1.08 }}
          whileTap={reducedMotion ? undefined : { scale: 0.92 }}
          aria-pressed={airPlayActive}
          aria-label="AirPlay Audio Output"
          className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
          style={{
            backgroundColor: airPlayActive
              ? 'rgba(0, 122, 255, 0.72)'
              : 'rgba(255, 255, 255, 0.22)',
          }}
        >
          <svg width="15" height="14" viewBox="0 0 18 16" fill="none" aria-hidden="true">
            <path
              d="M3.2 10.6C2.1 9.5 1.5 8 1.5 6.4C1.5 3.1 4.9 0.8 9 0.8C13.1 0.8 16.5 3.1 16.5 6.4C16.5 8 15.9 9.5 14.8 10.6"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M5.4 8.9C4.7 8.2 4.3 7.3 4.3 6.4C4.3 4.5 6.4 3.1 9 3.1C11.6 3.1 13.7 4.5 13.7 6.4C13.7 7.3 13.3 8.2 12.6 8.9"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path d="M9 9.2L12.6 14.5H5.4L9 9.2Z" fill="white" />
          </svg>
        </motion.button>
      </div>
    </motion.div>
  );
}
