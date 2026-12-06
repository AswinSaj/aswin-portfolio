import { motion } from 'motion/react';
import { ControlCenterPanelKey } from './ControlCenterScene3D';

interface PanelHoverHandlers {
  onHoverPanel: (key: ControlCenterPanelKey) => void;
  reducedMotion: boolean;
}

interface WiFiPanelProps extends PanelHoverHandlers {
  enabled: boolean;
  onToggle: () => void;
}

export function WiFiPanel({
  enabled,
  onToggle,
  onHoverPanel,
  reducedMotion,
}: WiFiPanelProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => onHoverPanel('wifi')}
      onMouseLeave={() => onHoverPanel(null)}
      whileHover={reducedMotion ? undefined : { scale: 1.03 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      aria-pressed={enabled}
      aria-label={`Wi-Fi ${enabled ? 'BT-J6A5PF' : 'Off'}`}
      className="flex h-[54px] sm:h-[62px] w-full items-center gap-3 rounded-full px-3.5 text-left focus-visible:outline-2 focus-visible:outline-white"
      style={{
        backgroundColor: enabled ? 'rgba(167, 199, 231, 0.56)' : 'rgba(142, 142, 147, 0.45)',
        border: '1px solid rgba(255, 255, 255, 0.34)',
      }}
    >
      <span
        className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full"
        style={{
          backgroundColor: enabled ? '#FFFFFF' : 'rgba(255, 255, 255, 0.22)',
        }}
      >
        <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true">
          <path
            d="M1.8 5.4C6.5 1.1 13.5 1.1 18.2 5.4"
            stroke={enabled ? '#007AFF' : '#FFFFFF'}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M4.8 8.6C7.8 5.9 12.2 5.9 15.2 8.6"
            stroke={enabled ? '#007AFF' : '#FFFFFF'}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M7.8 11.7C9.0 10.6 11.0 10.6 12.2 11.7"
            stroke={enabled ? '#007AFF' : '#FFFFFF'}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="10" cy="14" r="1.4" fill={enabled ? '#007AFF' : '#FFFFFF'} />
        </svg>
      </span>
      <div className="min-w-0 leading-[1.2]">
        <div className="truncate text-[14px] font-medium text-white md:text-[15px]">
          Wi-Fi
        </div>
        <div
          className="truncate text-[12px] font-normal md:text-[13px]"
          style={{ color: enabled ? '#FFFFFF' : '#C0C0C0' }}
        >
          {enabled ? 'BT-J6A5PF' : 'Off'}
        </div>
      </div>
    </motion.button>
  );
}

interface BluetoothPanelProps extends PanelHoverHandlers {
  enabled: boolean;
  onToggle: () => void;
}

export function BluetoothPanel({
  enabled,
  onToggle,
  onHoverPanel,
  reducedMotion,
}: BluetoothPanelProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => onHoverPanel('bluetooth')}
      onMouseLeave={() => onHoverPanel(null)}
      whileHover={reducedMotion ? undefined : { scale: 1.03 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      aria-pressed={enabled}
      aria-label={`Bluetooth ${enabled ? 'On' : 'Off'}`}
      className="flex h-[54px] sm:h-[62px] w-full items-center gap-3 rounded-full px-3.5 text-left focus-visible:outline-2 focus-visible:outline-white"
      style={{
        backgroundColor: enabled ? 'rgba(167, 199, 231, 0.56)' : 'rgba(142, 142, 147, 0.45)',
        border: '1px solid rgba(255, 255, 255, 0.34)',
      }}
    >
      <span
        className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full"
        style={{
          backgroundColor: enabled ? '#FFFFFF' : 'rgba(255, 255, 255, 0.22)',
        }}
      >
        <svg width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden="true">
          <path
            d="M4.5 6.2L11.8 13.3L8.2 17.2V2.8L11.8 6.7L4.5 13.8"
            stroke={enabled ? '#007AFF' : '#FFFFFF'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <div className="min-w-0 leading-[1.2]">
        <div className="truncate text-[14px] font-medium text-white md:text-[15px]">
          Bluetooth
        </div>
        <div
          className="truncate text-[12px] font-normal md:text-[13px]"
          style={{ color: enabled ? '#FFFFFF' : '#C0C0C0' }}
        >
          {enabled ? 'On' : 'Off'}
        </div>
      </div>
    </motion.button>
  );
}

interface AirDropPanelProps extends PanelHoverHandlers {
  mode: 'Everyone' | 'Contacts Only' | 'Receiving Off';
  onCycle: () => void;
}

export function AirDropPanel({
  mode,
  onCycle,
  onHoverPanel,
  reducedMotion,
}: AirDropPanelProps) {
  const isActive = mode !== 'Receiving Off';

  return (
    <motion.button
      type="button"
      onClick={onCycle}
      onMouseEnter={() => onHoverPanel('airdrop')}
      onMouseLeave={() => onHoverPanel(null)}
      whileHover={reducedMotion ? undefined : { scale: 1.03 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      aria-label={`AirDrop ${mode}`}
      className="flex h-[54px] sm:h-[62px] w-full items-center gap-3 rounded-full px-3.5 text-left focus-visible:outline-2 focus-visible:outline-white"
      style={{
        backgroundColor: 'rgba(142, 142, 147, 0.56)',
        border: '1px solid rgba(255, 255, 255, 0.34)',
      }}
    >
      <span
        className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full"
        style={{
          backgroundColor: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.22)',
        }}
      >
        <svg width="20" height="18" viewBox="0 0 22 20" fill="none" aria-hidden="true">
          <path
            d="M6.4 15.8C4.1 14.3 2.8 11.9 2.8 9.2C2.8 4.9 6.5 1.5 11 1.5C15.5 1.5 19.2 4.9 19.2 9.2C19.2 11.9 17.9 14.3 15.6 15.8"
            stroke={isActive ? '#007AFF' : '#FFFFFF'}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M8.1 13.7C6.6 12.6 5.8 11 5.8 9.2C5.8 6.4 8.1 4.2 11 4.2C13.9 4.2 16.2 6.4 16.2 9.2C16.2 11 15.4 12.6 13.9 13.7"
            stroke={isActive ? '#007AFF' : '#FFFFFF'}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M9.7 11.5C9.1 10.9 8.7 10.1 8.7 9.2C8.7 8 9.7 7 11 7C12.3 7 13.3 8 13.3 9.2C13.3 10.1 12.9 10.9 12.3 11.5"
            stroke={isActive ? '#007AFF' : '#FFFFFF'}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="11" cy="9.4" r="1.2" fill={isActive ? '#007AFF' : '#FFFFFF'} />
        </svg>
      </span>
      <div className="min-w-0 leading-[1.2]">
        <div className="truncate text-[14px] font-medium text-white md:text-[15px]">
          AirDrop
        </div>
        <div
          className="truncate text-[12px] font-normal md:text-[13px]"
          style={{ color: isActive ? '#FFFFFF' : '#C0C0C0' }}
        >
          {mode}
        </div>
      </div>
    </motion.button>
  );
}
