import { motion } from 'motion/react';
import { Moon } from 'lucide-react';
import { ControlCenterPanelKey } from './ControlCenterScene3D';

interface ActionProps {
  active: boolean;
  onToggle: () => void;
  onHoverPanel: (key: ControlCenterPanelKey) => void;
  reducedMotion: boolean;
}

export function StageManagerButton({
  active,
  onToggle,
  onHoverPanel,
  reducedMotion,
}: ActionProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => onHoverPanel('stage')}
      onMouseLeave={() => onHoverPanel(null)}
      whileHover={reducedMotion ? undefined : { scale: 1.05 }}
      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      aria-pressed={active}
      aria-label="Stage Manager"
      className="flex h-[54px] sm:h-[62px] w-full items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
      style={{
        backgroundColor: active ? 'rgba(0, 122, 255, 0.56)' : 'rgba(142, 142, 147, 0.5)',
        border: '1px solid rgba(255, 255, 255, 0.34)',
      }}
    >
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <rect x="2" y="3.5" width="3" height="3" rx="0.8" fill="white" />
        <rect x="2" y="8.5" width="3" height="3" rx="0.8" fill="white" />
        <rect x="2" y="13.5" width="3" height="3" rx="0.8" fill="white" />
        <rect
          x="7.5"
          y="3.5"
          width="14.5"
          height="13"
          rx="2.5"
          stroke="white"
          strokeOpacity="0.88"
          strokeWidth="1.9"
        />
      </svg>
    </motion.button>
  );
}

export function ScreenMirroringButton({
  active,
  onToggle,
  onHoverPanel,
  reducedMotion,
}: ActionProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => onHoverPanel('mirror')}
      onMouseLeave={() => onHoverPanel(null)}
      whileHover={reducedMotion ? undefined : { scale: 1.05 }}
      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      aria-pressed={active}
      aria-label="Screen Mirroring"
      className="flex h-[54px] sm:h-[62px] w-full items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
      style={{
        backgroundColor: active ? 'rgba(0, 122, 255, 0.62)' : 'rgba(142, 142, 147, 0.48)',
        border: '1px solid rgba(255, 255, 255, 0.36)',
      }}
    >
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="12"
          height="9.5"
          rx="2"
          stroke="white"
          strokeWidth="1.9"
        />
        <rect
          x="9"
          y="7.5"
          width="12"
          height="9.5"
          rx="2"
          fill={active ? 'rgba(0, 122, 255, 0.45)' : 'rgba(142, 142, 147, 0.4)'}
          stroke="white"
          strokeWidth="1.9"
        />
      </svg>
    </motion.button>
  );
}

export function AppearanceButton({
  active,
  onToggle,
  onHoverPanel,
  reducedMotion,
}: ActionProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => onHoverPanel('appearance')}
      onMouseLeave={() => onHoverPanel(null)}
      whileHover={reducedMotion ? undefined : { scale: 1.05 }}
      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      aria-pressed={active}
      aria-label="Appearance"
      className="flex h-[54px] sm:h-[62px] w-full items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
      style={{
        backgroundColor: active ? 'rgba(0, 122, 255, 0.56)' : 'rgba(38, 114, 210, 0.48)',
        border: '1px solid rgba(255, 255, 255, 0.34)',
      }}
    >
      <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-white">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="7" stroke="#1E4B8F" strokeWidth="1.8" />
          <path d="M9 2A7 7 0 0 1 9 16Z" fill="#1E4B8F" />
        </svg>
      </span>
    </motion.button>
  );
}

export function ScreenshotButton({
  active,
  onToggle,
  onHoverPanel,
  reducedMotion,
}: ActionProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => onHoverPanel('screenshot')}
      onMouseLeave={() => onHoverPanel(null)}
      whileHover={reducedMotion ? undefined : { scale: 1.05 }}
      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      aria-pressed={active}
      aria-label="Screenshot"
      className="flex h-[54px] sm:h-[62px] w-full items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
      style={{
        backgroundColor: active ? 'rgba(0, 122, 255, 0.72)' : 'rgba(0, 122, 255, 0.52)',
        border: '1px solid rgba(255, 255, 255, 0.36)',
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 8V6C4 4.9 4.9 4 6 4H8M16 4H18C19.1 4 20 4.9 20 6V8M20 16V18C20 19.1 19.1 20 18 20H16M8 20H6C4.9 20 4 19.1 4 18V16"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M8.5 9.5H10L10.8 8.3H13.2L14 9.5H15.5C16.2 9.5 16.8 10.1 16.8 10.8V14.7C16.8 15.4 16.2 16 15.5 16H8.5C7.8 16 7.2 15.4 7.2 14.7V10.8C7.2 10.1 7.8 9.5 8.5 9.5Z"
          stroke="white"
          strokeWidth="1.6"
        />
        <circle cx="12" cy="12.7" r="1.7" fill="white" />
      </svg>
    </motion.button>
  );
}

export function FocusPanel({
  active,
  onToggle,
  onHoverPanel,
  reducedMotion,
}: ActionProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => onHoverPanel('focus')}
      onMouseLeave={() => onHoverPanel(null)}
      whileHover={reducedMotion ? undefined : { scale: 1.03 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      aria-pressed={active}
      aria-label="Focus"
      className="flex h-[54px] sm:h-[62px] w-full items-center gap-3 rounded-full px-3.5 text-left focus-visible:outline-2 focus-visible:outline-white"
      style={{
        backgroundColor: active ? 'rgba(0, 122, 255, 0.56)' : 'rgba(46, 58, 89, 0.68)',
        border: '1px solid rgba(255, 255, 255, 0.34)',
      }}
    >
      <span
        className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.22)' }}
      >
        <Moon className="h-[19px] w-[19px] fill-white text-white" aria-hidden="true" />
      </span>
      <span
        className="truncate text-[15px] font-medium leading-[1.2] md:text-[16px]"
        style={{ color: active ? '#FFFFFF' : '#C0C0C0' }}
      >
        Focus
      </span>
    </motion.button>
  );
}
