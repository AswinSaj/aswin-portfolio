import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';
import { ControlCenterPanelKey, ControlCenterScene3D } from './ControlCenterScene3D';
import { AirDropPanel, BluetoothPanel, WiFiPanel } from './ConnectivityPanel';
import { CONTROL_CENTER_ALBUM_ART, MusicPlayerPanel } from './MusicPlayerPanel';
import {
  AppearanceButton,
  FocusPanel,
  ScreenMirroringButton,
  ScreenshotButton,
  StageManagerButton,
} from './FocusAndActionsPanel';
import { DisplaySlider, SoundSlider } from './ControlSliders';

export interface ControlCenterProps {
  open: boolean;
  variant: 'desktop' | 'overlay';
  onClose: () => void;
  brightness: number;
  onBrightnessChange: (val: number) => void;
  reducedMotion: boolean;
}

export function ControlCenter({
  open,
  variant,
  onClose,
  brightness,
  onBrightnessChange,
  reducedMotion,
}: ControlCenterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredPanel, setHoveredPanel] = useState<ControlCenterPanelKey>(null);

  const [wifiOn, setWifiOn] = useState(true);
  const [bluetoothOn, setBluetoothOn] = useState(true);
  const [airDropMode, setAirDropMode] = useState<
    'Everyone' | 'Contacts Only' | 'Receiving Off'
  >('Everyone');
  const [stageManager, setStageManager] = useState(false);
  const [screenMirroring, setScreenMirroring] = useState(true);
  const [appearanceActive, setAppearanceActive] = useState(false);
  const [screenshotActive, setScreenshotActive] = useState(true);
  const [focusActive, setFocusActive] = useState(true);
  const [volume, setVolume] = useState(0.18);
  const [airPlayActive, setAirPlayActive] = useState(false);

  // GSAP entrance animation (slide-in from right + fade, 0.4s ease-out)
  useEffect(() => {
    const el = containerRef.current;
    if (!open || !el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { x: 44, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
          onComplete: () => {
            window.dispatchEvent(new Event('resize'));
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [open, reducedMotion]);

  if (!open) return null;

  const panelGrid = (
    <div
      ref={containerRef}
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-label="Control Center"
      className={`relative overflow-hidden rounded-[28px] ${
        variant === 'desktop'
          ? 'w-[min(366px,92vw)]'
          : 'w-full max-w-[400px] max-h-[92vh]'
      }`}
      style={{
        background:
          'linear-gradient(160deg, rgba(132, 158, 188, 0.76) 0%, rgba(108, 138, 174, 0.78) 55%, rgba(92, 124, 166, 0.80) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.34)',
      }}
    >
      {/* 3D React Three Fiber Glass Prisms & Album Art Backdrop */}
      <ControlCenterScene3D
        hoveredPanel={hoveredPanel}
        reducedMotion={reducedMotion}
        albumArtUrl={CONTROL_CENTER_ALBUM_ART}
      />

      {/* Interactive Semantic Controls (matches outer canvas bounds 1:1) */}
      <div className="relative z-10 flex h-full max-h-[92vh] w-full flex-col justify-between gap-2.5 overflow-y-auto rounded-[28px] p-3 sm:gap-3.5 sm:p-4">
        {variant === 'overlay' && (
          <div className="flex items-center justify-between px-1 pb-0.5">
            <span className="text-[14px] font-semibold tracking-tight text-white">
              Control Center
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Control Center"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Top Block: Left (Wi-Fi + Bluetooth) & Right (Music Player, top on mobile) */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
          <div className="order-2 flex flex-col justify-between gap-3 sm:order-1 sm:gap-3.5">
            <WiFiPanel
              enabled={wifiOn}
              onToggle={() => setWifiOn((prev) => !prev)}
              onHoverPanel={setHoveredPanel}
              reducedMotion={reducedMotion}
            />
            <BluetoothPanel
              enabled={bluetoothOn}
              onToggle={() => setBluetoothOn((prev) => !prev)}
              onHoverPanel={setHoveredPanel}
              reducedMotion={reducedMotion}
            />
          </div>

          <div className="order-1 flex sm:order-2">
            <MusicPlayerPanel
              onHoverPanel={setHoveredPanel}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>

        {/* Row 3: Left (AirDrop) & Right (Stage Manager + Screen Mirroring) */}
        <div className="grid grid-cols-2 gap-3.5">
          <AirDropPanel
            mode={airDropMode}
            onCycle={() =>
              setAirDropMode((prev) =>
                prev === 'Everyone'
                  ? 'Contacts Only'
                  : prev === 'Contacts Only'
                    ? 'Receiving Off'
                    : 'Everyone',
              )
            }
            onHoverPanel={setHoveredPanel}
            reducedMotion={reducedMotion}
          />

          <div className="grid grid-cols-2 gap-3.5">
            <StageManagerButton
              active={stageManager}
              onToggle={() => setStageManager((prev) => !prev)}
              onHoverPanel={setHoveredPanel}
              reducedMotion={reducedMotion}
            />
            <ScreenMirroringButton
              active={screenMirroring}
              onToggle={() => setScreenMirroring((prev) => !prev)}
              onHoverPanel={setHoveredPanel}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>

        {/* Row 4: Left (Appearance + Screenshot) & Right (Focus) */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="grid grid-cols-2 gap-3.5">
            <AppearanceButton
              active={appearanceActive}
              onToggle={() => setAppearanceActive((prev) => !prev)}
              onHoverPanel={setHoveredPanel}
              reducedMotion={reducedMotion}
            />
            <ScreenshotButton
              active={screenshotActive}
              onToggle={() => setScreenshotActive((prev) => !prev)}
              onHoverPanel={setHoveredPanel}
              reducedMotion={reducedMotion}
            />
          </div>

          <FocusPanel
            active={focusActive}
            onToggle={() => setFocusActive((prev) => !prev)}
            onHoverPanel={setHoveredPanel}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Display Slider */}
        <DisplaySlider
          brightness={brightness}
          onBrightnessChange={onBrightnessChange}
          onHoverPanel={setHoveredPanel}
          reducedMotion={reducedMotion}
        />

        {/* Sound Slider */}
        <SoundSlider
          volume={volume}
          onVolumeChange={setVolume}
          airPlayActive={airPlayActive}
          onToggleAirPlay={() => setAirPlayActive((prev) => !prev)}
          onHoverPanel={setHoveredPanel}
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );

  if (variant === 'desktop') {
    return (
      <div className="fixed top-[36px] right-3 z-[1000]">{panelGrid}</div>
    );
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(14, 24, 38, 0.68)' }}
    >
      {panelGrid}
    </div>
  );
}
