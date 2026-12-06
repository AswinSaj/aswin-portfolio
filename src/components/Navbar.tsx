import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu } from 'lucide-react';
import { useIpDateTime } from '../hooks/useIpDateTime';

export interface NavbarProps {
  activeMenu: string | null;
  onSelectMenu: (menu: string | null) => void;
  onToggleSpotlight: () => void;
  onToggleControlCenter: () => void;
  onTriggerMenuAction: (menu: string, action: string) => void;
  reducedMotion: boolean;
  isFullScreen?: boolean;
  topNavVisible?: boolean;
}

const MENU_ITEMS = ['Finder', 'File', 'Edit', 'View', 'Go', 'Window', 'Help'] as const;

const MENU_DROPDOWNS: Record<string, string[]> = {
  Apple: ['About This Mac', 'System Settings...', 'App Store...', 'Sleep', 'Restart...'],
  Finder: ['About Finder', 'Settings...', 'Empty Trash...', 'Hide Finder'],
  File: ['New Finder Window', 'New Folder', 'Open', 'Close Window'],
  Edit: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste', 'Select All'],
  View: ['as Icons', 'as List', 'as Columns', 'Enter Full Screen'],
  Go: ['Recents', 'Documents', 'Desktop', 'Downloads', 'Applications'],
  Window: ['Minimize', 'Zoom', 'Reset Desktop Layout', 'Bring All to Front'],
  Help: ['Reset Icons & Widgets', 'macOS Help', 'Tips for Your Mac'],
};

export function Navbar({
  activeMenu,
  onSelectMenu,
  onToggleSpotlight,
  onToggleControlCenter,
  onTriggerMenuAction,
  reducedMotion,
  isFullScreen = false,
  topNavVisible = true,
}: NavbarProps) {
  const navRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { dateLabel, timeLabel } = useIpDateTime();

  // GSAP entrance animation
  useEffect(() => {
    const el = navRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -8, opacity: 0.85 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' },
      );
    }, navRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleMouseEnter = (target: HTMLElement) => {
    if (reducedMotion) {
      target.style.color = '#FF5722';
      return;
    }
    gsap.to(target, {
      scale: 1.1,
      color: '#FF5722',
      duration: 0.2,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleMouseLeave = (target: HTMLElement) => {
    if (reducedMotion) {
      target.style.color = '#FFFFFF';
      return;
    }
    gsap.to(target, {
      scale: 1.0,
      color: '#FFFFFF',
      duration: 0.2,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const getMenuEntries = (menu: string) => {
    if (menu === 'View') {
      return MENU_DROPDOWNS.View.map((entry) =>
        entry === 'Enter Full Screen' && isFullScreen ? 'Exit Full Screen' : entry,
      );
    }
    return MENU_DROPDOWNS[menu] ?? [];
  };

  return (
    <header
      ref={navRef}
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 flex h-[30px] items-center justify-between px-[4px] sm:px-3"
      style={{
        backgroundColor: 'rgba(74, 20, 140, 0.72)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        transform: isFullScreen && !topNavVisible ? 'translateY(-100%)' : 'translateY(0px)',
        transition: reducedMotion
          ? 'none'
          : 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Left Zone: Apple Logo + Menu Items (Desktop/Tablet) or Hamburger (Mobile) */}
      <div className="flex items-center gap-1 sm:gap-2.5 lg:gap-4">
        {/* Apple Logo */}
        <div className="relative">
          <button
            type="button"
            aria-label="Apple menu"
            onClick={(e) => {
              e.stopPropagation();
              setMobileMenuOpen(false);
              onSelectMenu(activeMenu === 'Apple' ? null : 'Apple');
            }}
            onMouseEnter={(e) => handleMouseEnter(e.currentTarget)}
            onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
            className="flex h-[24px] w-[26px] items-center justify-center rounded text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <svg
              width="13"
              height="15"
              viewBox="0 0 170 170"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.13-1.9-14.34-6.08-3.69-3.03-7.61-7.79-11.77-14.27-5.04-7.75-9.17-16.71-12.41-26.89-3.23-10.17-4.85-19.99-4.85-29.46 0-10.97 2.46-19.99 7.38-27.05 4.92-7.07 11.17-10.8 18.74-11.18 4.48 0 9.65 1.38 15.52 4.12 5.87 2.75 9.65 4.19 11.35 4.31 1.47 0 5.56-1.6 12.26-4.79 6.7-3.18 12.37-4.53 17.01-4.05 12.56 1.01 22.02 5.98 28.37 14.91-11.24 6.81-16.77 16.34-16.57 28.59.17 9.54 3.69 17.48 10.56 23.81 4.65 4.35 10.09 7.11 16.31 8.27-1.31 3.84-2.81 7.46-4.48 10.84zM119.22 31.89c0 7.45-2.72 14.43-8.16 20.93-6.56 7.66-14.5 12.09-23.12 11.39-.11-.89-.17-1.83-.17-2.82 0-7.15 3.09-14.81 9.27-21.52 3-3.44 6.83-6.31 11.49-8.6 4.65-2.29 9.05-3.55 13.19-3.79.17 1.48.25 2.95.25 4.41z" />
            </svg>
          </button>

          {activeMenu === 'Apple' && (
            <DropdownPanel
              items={MENU_DROPDOWNS.Apple}
              onAction={(item) => onTriggerMenuAction('Apple', item)}
            />
          )}
        </div>

        {/* Mobile Hamburger Button (< 640px) */}
        <div className="relative sm:hidden">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            onClick={(e) => {
              e.stopPropagation();
              onSelectMenu(null);
              setMobileMenuOpen((prev) => !prev);
            }}
            onMouseEnter={(e) => handleMouseEnter(e.currentTarget)}
            onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
            className="flex h-[24px] items-center justify-center rounded px-1.5 text-[11px] leading-[1.2] text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>

          {mobileMenuOpen && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-[28px] left-0 z-50 min-w-[160px] rounded-lg py-1 shadow-xl"
              style={{
                backgroundColor: 'rgba(33, 33, 33, 0.94)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
              }}
            >
              {MENU_ITEMS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onTriggerMenuAction(item, MENU_DROPDOWNS[item][0]);
                  }}
                  className="flex w-full items-center justify-between px-3 py-1.5 text-left text-[11px] leading-[1.2] text-white hover:bg-[#FF5722]"
                >
                  <span className={item === 'Finder' ? 'font-semibold' : 'font-normal'}>
                    {item}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Desktop & Tablet Horizontal Menu Items */}
        <nav aria-label="Main Menu" className="hidden items-center sm:flex sm:gap-2.5 lg:gap-4">
          {MENU_ITEMS.map((item) => {
            const isActive = activeMenu === item;
            return (
              <div key={item} className="relative">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectMenu(isActive ? null : item);
                  }}
                  onMouseEnter={(e) => handleMouseEnter(e.currentTarget)}
                  onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                  className={`whitespace-nowrap shrink-0 rounded px-1.5 py-0.5 leading-[1.2] tracking-[0px] text-white transition-none focus-visible:outline-2 focus-visible:outline-white sm:text-[12px] lg:text-[13px] ${
                    item === 'Finder' ? 'font-semibold' : 'font-normal'
                  }`}
                >
                  {item}
                </button>

                {isActive && (
                  <DropdownPanel
                    items={getMenuEntries(item)}
                    onAction={(action) => onTriggerMenuAction(item, action)}
                  />
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Right Zone: Status Icons + Date/Time */}
      <div className="flex items-center gap-2 sm:gap-3 lg:gap-3.5 text-white">
        {/* Battery Icon */}
        <button
          type="button"
          aria-label="Battery status: 100%"
          onClick={(e) => {
            e.stopPropagation();
            onTriggerMenuAction('Battery', 'Battery: 100% Charged');
          }}
          className="flex items-center justify-center p-0.5 text-white opacity-95 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg width="22" height="11" viewBox="0 0 24 12" fill="none" aria-hidden="true">
            <rect
              x="0.75"
              y="1"
              width="19.5"
              height="10"
              rx="2.5"
              stroke="white"
              strokeOpacity="0.85"
              strokeWidth="1.2"
            />
            <rect x="2.3" y="2.5" width="16.4" height="7" rx="1.2" fill="white" />
            <path
              d="M21.5 4.2C22.2 4.2 22.7 4.8 22.7 6C22.7 7.2 22.2 7.8 21.5 7.8V4.2Z"
              fill="white"
              fillOpacity="0.8"
            />
          </svg>
        </button>

        {/* Wi-Fi Icon */}
        <button
          type="button"
          aria-label="Wi-Fi connected"
          onClick={(e) => {
            e.stopPropagation();
            onToggleControlCenter();
          }}
          className="flex items-center justify-center p-0.5 text-white opacity-95 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg width="15" height="12" viewBox="0 0 18 14" fill="none" aria-hidden="true">
            <path
              d="M1.5 4.6C5.6 0.9 12.4 0.9 16.5 4.6"
              stroke="white"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M4.2 7.5C6.9 5.0 11.1 5.0 13.8 7.5"
              stroke="white"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M6.9 10.3C8.1 9.2 9.9 9.2 11.1 10.3"
              stroke="white"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <circle cx="9" cy="12.5" r="1.25" fill="white" />
          </svg>
        </button>

        {/* Spotlight Search Icon */}
        <button
          type="button"
          aria-label="Spotlight Search"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSpotlight();
          }}
          className="flex items-center justify-center p-0.5 text-white opacity-95 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="6.8" cy="6.8" r="4.8" stroke="white" strokeWidth="1.7" />
            <path
              d="M10.4 10.4L14 14"
              stroke="white"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Control Center Icon */}
        <button
          type="button"
          aria-label="Control Center"
          onClick={(e) => {
            e.stopPropagation();
            onToggleControlCenter();
          }}
          className="flex items-center justify-center p-0.5 text-white opacity-95 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect
              x="1"
              y="2"
              width="14"
              height="5"
              rx="2.5"
              stroke="white"
              strokeWidth="1.3"
            />
            <circle cx="11" cy="4.5" r="1.7" fill="white" />
            <rect
              x="1"
              y="9"
              width="14"
              height="5"
              rx="2.5"
              stroke="white"
              strokeWidth="1.3"
            />
            <circle cx="5" cy="11.5" r="1.7" fill="white" />
          </svg>
        </button>

        {/* Date / Time (clicking either toggles Control Center) */}
        <button
          type="button"
          aria-label={`Open Control Center (${dateLabel} ${timeLabel})`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleControlCenter();
          }}
          className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded px-1.5 py-0.5 tabular-nums text-[11px] font-normal leading-[1.2] tracking-[0px] text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white sm:text-[12px] lg:text-[13px]"
        >
          <span>{dateLabel}</span>
          <span>{timeLabel}</span>
        </button>
      </div>
    </header>
  );
}

interface DropdownPanelProps {
  items: string[];
  onAction: (action: string) => void;
}

function DropdownPanel({ items, onAction }: DropdownPanelProps) {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      role="menu"
      className="absolute top-[28px] left-0 z-50 min-w-[190px] rounded-lg py-1 shadow-xl"
      style={{
        backgroundColor: 'rgba(33, 33, 33, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.18)',
      }}
    >
      {items.map((entry) => (
        <button
          key={entry}
          type="button"
          role="menuitem"
          onClick={() => onAction(entry)}
          className="block w-full whitespace-nowrap px-3.5 py-1.5 text-left text-[13px] leading-[1.2] text-white hover:bg-[#FF5722]"
        >
          {entry}
        </button>
      ))}
    </div>
  );
}
