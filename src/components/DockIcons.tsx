import React from 'react';

export interface DockAppMeta {
  id: string;
  label: string;
  subtitle: string;
  isDividerAfter?: boolean;
  defaultActive?: boolean;
}

export const DOCK_APPS: DockAppMeta[] = [
  { id: 'finder', label: 'Finder', subtitle: 'Desktop & File Manager', defaultActive: true },
  { id: 'launchpad', label: 'Launchpad', subtitle: 'All Applications' },
  { id: 'safari', label: 'Safari', subtitle: 'Web Browser' },
  { id: 'mail', label: 'Mail', subtitle: 'Inbox — 0 unread' },
  { id: 'messages', label: 'Messages', subtitle: 'iMessage Conversations' },
  { id: 'maps', label: 'Maps', subtitle: 'Explore & Directions' },
  { id: 'photos', label: 'Photos', subtitle: 'Library & Memories' },
  { id: 'facetime', label: 'FaceTime', subtitle: 'Video & Audio Calls' },
  { id: 'voicememos', label: 'Voice Memos', subtitle: 'Audio Recordings' },
  { id: 'calendar', label: 'Calendar', subtitle: 'Tue, September 12' },
  { id: 'reminders', label: 'Reminders', subtitle: 'Lists & Scheduled' },
  { id: 'notes', label: 'Notes', subtitle: 'Quick Notes & Folders' },
  { id: 'freeform', label: 'Freeform', subtitle: 'Infinite Canvas Boards' },
  { id: 'tv', label: 'Apple TV', subtitle: 'Watch Now & Library' },
  { id: 'music', label: 'Music', subtitle: 'Listen Now & Playlists' },
  { id: 'keynote', label: 'Keynote', subtitle: 'Presentations' },
  { id: 'numbers', label: 'Numbers', subtitle: 'Spreadsheets' },
  { id: 'pages', label: 'Pages', subtitle: 'Documents' },
  { id: 'appstore', label: 'App Store', subtitle: 'Discover Apps' },
  { id: 'settings', label: 'Settings', subtitle: 'System Settings', isDividerAfter: true },
  { id: 'files', label: 'Files', subtitle: 'Downloads Folder' },
  { id: 'trash', label: 'Trash', subtitle: 'Empty' },
];

export function DockIconArtwork({ id }: { id: string }) {
  switch (id) {
    case 'finder':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="finderBgL" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#56B8FF" />
              <stop offset="100%" stopColor="#1D7BF2" />
            </linearGradient>
            <linearGradient id="finderBgR" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DCE8F8" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#finderBgR)" />
          <path
            d="M16 2H34C30 22 30 42 35 62H16C8.268 62 2 55.732 2 48V16C2 8.268 8.268 2 16 2Z"
            fill="url(#finderBgL)"
          />
          <path
            d="M34 2C30 20 30 34 32 39H38C36 45 35 53 35 62"
            stroke="#1B4D9B"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="18" y="20" width="4" height="7.5" rx="2" fill="#172B4D" />
          <rect x="43" y="20" width="4" height="7.5" rx="2" fill="#172B4D" />
          <path
            d="M18 42C24 48.5 40 48.5 46 42"
            stroke="#172B4D"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'launchpad':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#F2F4F7" />
          {[
            ['#FF5A79', '#5AD65A', '#4AA9FF'],
            ['#FFB43B', '#FF6B4A', '#9A6AFF'],
            ['#FF4757', '#35C9C9', '#A8B2C1'],
          ].map((row, r) =>
            row.map((color, c) => (
              <rect
                key={`${r}-${c}`}
                x={12 + c * 14.5}
                y={12 + r * 14.5}
                width="11"
                height="11"
                rx="3"
                fill={color}
              />
            )),
          )}
        </svg>
      );

    case 'safari':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="safariDial" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4BC3FF" />
              <stop offset="100%" stopColor="#1B75F0" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#FFFFFF" />
          <circle cx="32" cy="32" r="24" fill="url(#safariDial)" />
          <circle
            cx="32"
            cy="32"
            r="21"
            fill="none"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="1.2"
            strokeDasharray="1.5 3.8"
          />
          <polygon points="32,32 45,19 36,36" fill="#FF3B30" />
          <polygon points="32,32 19,45 28,28" fill="#FFFFFF" />
          <circle cx="32" cy="32" r="2.2" fill="#E5E5EA" />
        </svg>
      );

    case 'mail':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="mailBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2E96FF" />
              <stop offset="100%" stopColor="#58D2FF" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#mailBg)" />
          <rect x="11" y="18" width="42" height="28" rx="4" fill="#FFFFFF" />
          <path
            d="M12 20L32 34L52 20"
            fill="none"
            stroke="#3B9EFF"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'messages':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="msgBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6AF073" />
              <stop offset="100%" stopColor="#1EC63B" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#msgBg)" />
          <path
            d="M32 14C19.8 14 10 21.8 10 31.4C10 36.8 13.1 41.6 18 44.8C17.4 48.2 15.6 50.8 14.5 52C18.5 51.6 22.8 49.6 25.4 47.9C27.5 48.5 29.7 48.8 32 48.8C44.2 48.8 54 41 54 31.4C54 21.8 44.2 14 32 14Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'maps':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#F2EFE4" />
          <path d="M2 16C2 8.268 8.268 2 16 2H34V30H2V16Z" fill="#7BE37A" />
          <path d="M34 2H48C55.732 2 62 8.268 62 16V34H34V2Z" fill="#A9DBFF" />
          <path d="M2 30H62V37H2V30Z" fill="#FFD451" />
          <path d="M26 2H35V62H26V2Z" fill="#FFFFFF" />
          <path d="M12 42L62 42V50L12 50Z" fill="#7BE37A" opacity="0.6" />
          <circle cx="24" cy="40" r="11" fill="#1A82FF" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M24 33L29 45L24 42.5L19 45L24 33Z" fill="#FFFFFF" />
          <rect x="38" y="26" width="14" height="10" rx="2" fill="#1C7ED6" />
          <text
            x="45"
            y="33.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.5"
            fontWeight="700"
          >
            280
          </text>
        </svg>
      );

    case 'photos':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#FFFFFF" />
          {[
            { angle: 0, color: '#FF9500' },
            { angle: 45, color: '#FFCC00' },
            { angle: 90, color: '#7ED321' },
            { angle: 135, color: '#2AC769' },
            { angle: 180, color: '#32ADE6' },
            { angle: 225, color: '#5856D6' },
            { angle: 270, color: '#AF52DE' },
            { angle: 315, color: '#FF3B30' },
          ].map(({ angle, color }) => (
            <ellipse
              key={angle}
              cx="32"
              cy="19"
              rx="6.2"
              ry="11"
              fill={color}
              fillOpacity="0.86"
              transform={`rotate(${angle} 32 32)`}
            />
          ))}
        </svg>
      );

    case 'facetime':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="ftBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#68F070" />
              <stop offset="100%" stopColor="#1DB939" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#ftBg)" />
          <rect x="13" y="21" width="26" height="22" rx="4.5" fill="#FFFFFF" />
          <path d="M40 28L51 22V42L40 36V28Z" fill="#FFFFFF" />
        </svg>
      );

    case 'voicememos':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#141416" />
          <line x1="32" y1="12" x2="32" y2="52" stroke="#FF3B30" strokeWidth="2.2" />
          {[
            [12, 28, 36],
            [16, 24, 40],
            [20, 20, 44],
            [24, 26, 38],
            [28, 15, 49],
            [36, 17, 47],
            [40, 24, 40],
            [44, 21, 43],
            [48, 27, 37],
            [52, 29, 35],
          ].map(([x, y1, y2]) => (
            <line
              key={x}
              x1={x}
              y1={y1}
              x2={x}
              y2={y2}
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );

    case 'calendar':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#FFFFFF" />
          <path
            d="M2 16C2 8.268 8.268 2 16 2H48C55.732 2 62 8.268 62 16V20H2V16Z"
            fill="#FF3B30"
          />
          <text
            x="32"
            y="14.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.5"
          >
            SEP
          </text>
          <text
            x="32"
            y="50"
            textAnchor="middle"
            fill="#1C1C1E"
            fontSize="29"
            fontWeight="700"
          >
            12
          </text>
        </svg>
      );

    case 'reminders':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#FFFFFF" />
          {[
            { y: 18, color: '#007AFF' },
            { y: 32, color: '#FF3B30' },
            { y: 46, color: '#FF9500' },
          ].map(({ y, color }) => (
            <g key={y}>
              <circle cx="17" cy={y} r="4.5" fill={color} />
              <line
                x1="27"
                y1={y}
                x2="51"
                y2={y}
                stroke="#D1D1D6"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </g>
          ))}
        </svg>
      );

    case 'notes':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#FFFFFF" />
          <path
            d="M2 16C2 8.268 8.268 2 16 2H48C55.732 2 62 8.268 62 16V20H2V16Z"
            fill="#FFCC00"
          />
          <line x1="2" y1="24" x2="62" y2="24" stroke="#E5E5EA" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="2" y1="34" x2="62" y2="34" stroke="#E5E5EA" strokeWidth="1.5" />
          <line x1="2" y1="44" x2="62" y2="44" stroke="#E5E5EA" strokeWidth="1.5" />
          <line x1="2" y1="54" x2="62" y2="54" stroke="#E5E5EA" strokeWidth="1.5" />
        </svg>
      );

    case 'freeform':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#FFFFFF" />
          <path
            d="M14 26C14 19 20 14 28 14C37 14 48 18 48 31C48 44 37 50 26 50C17 50 14 42 14 26Z"
            fill="#47C2FF"
            fillOpacity="0.9"
          />
          <path
            d="M20 41C25 31 37 31 44 39"
            fill="none"
            stroke="#0066CC"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <circle cx="21" cy="24" r="5" fill="#FF9500" />
        </svg>
      );

    case 'tv':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#1C1C1E" />
          <path
            d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.13-1.9-14.34-6.08-3.69-3.03-7.61-7.79-11.77-14.27-5.04-7.75-9.17-16.71-12.41-26.89-3.23-10.17-4.85-19.99-4.85-29.46 0-10.97 2.46-19.99 7.38-27.05 4.92-7.07 11.17-10.8 18.74-11.18 4.48 0 9.65 1.38 15.52 4.12 5.87 2.75 9.65 4.19 11.35 4.31 1.47 0 5.56-1.6 12.26-4.79 6.7-3.18 12.37-4.53 17.01-4.05 12.56 1.01 22.02 5.98 28.37 14.91-11.24 6.81-16.77 16.34-16.57 28.59.17 9.54 3.69 17.48 10.56 23.81 4.65 4.35 10.09 7.11 16.31 8.27-1.31 3.84-2.81 7.46-4.48 10.84zM119.22 31.89c0 7.45-2.72 14.43-8.16 20.93-6.56 7.66-14.5 12.09-23.12 11.39-.11-.89-.17-1.83-.17-2.82 0-7.15 3.09-14.81 9.27-21.52 3-3.44 6.83-6.31 11.49-8.6 4.65-2.29 9.05-3.55 13.19-3.79.17 1.48.25 2.95.25 4.41z"
            fill="#FFFFFF"
            transform="translate(10 19) scale(0.13)"
          />
          <text
            x="43"
            y="40"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="21"
            fontWeight="700"
          >
            tv
          </text>
        </svg>
      );

    case 'music':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="musicBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF5263" />
              <stop offset="100%" stopColor="#FA233B" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#musicBg)" />
          <path
            d="M44 15L25 19.5V41.5C23.7 40.7 22 40.4 20.3 40.9C17.4 41.7 15.6 44.3 16.3 46.7C17 49.1 20 50.4 22.9 49.6C25.5 48.9 27.3 46.7 27.2 44.5V27L41 23.8V37.8C39.7 37 38 36.7 36.3 37.2C33.4 38 31.6 40.6 32.3 43C33 45.4 36 46.7 38.9 45.9C41.6 45.2 43.3 42.9 43.2 40.7V15H44Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'keynote':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="knBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4BC3FF" />
              <stop offset="100%" stopColor="#0A70F5" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#knBg)" />
          <polygon points="15,15 49,15 53,34 11,34" fill="#FFFFFF" />
          <circle cx="32" cy="24.5" r="6" fill="#0A70F5" />
          <path d="M32 24.5L32 18.5A6 6 0 0 1 38 24.5Z" fill="#FFCC00" />
          <rect x="29.5" y="34" width="5" height="14" fill="#FFFFFF" />
          <rect x="21" y="48" width="22" height="3.5" rx="1.75" fill="#FFFFFF" />
        </svg>
      );

    case 'numbers':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="numBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7CF36A" />
              <stop offset="100%" stopColor="#1DB52D" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#numBg)" />
          <rect x="13" y="35" width="7.5" height="15" rx="1.5" fill="#FFFFFF" />
          <rect x="23" y="26" width="7.5" height="24" rx="1.5" fill="#FFFFFF" />
          <rect x="33" y="18" width="7.5" height="32" rx="1.5" fill="#FFFFFF" />
          <rect x="43" y="31" width="7.5" height="19" rx="1.5" fill="#FFFFFF" />
        </svg>
      );

    case 'pages':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="pgBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFB833" />
              <stop offset="100%" stopColor="#F56C00" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#pgBg)" />
          <path
            d="M46 14L50 18L24 44L16 48L20 40L46 14Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M16 48L21 46" stroke="#F56C00" strokeWidth="1.5" />
        </svg>
      );

    case 'appstore':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="asBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#35BAFF" />
              <stop offset="100%" stopColor="#1465F0" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#asBg)" />
          <path
            d="M32 15L19 45M32 15L45 45M16 38H48"
            stroke="#FFFFFF"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'settings':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="setBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E5E5EA" />
              <stop offset="100%" stopColor="#AEAEB2" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#setBg)" />
          <circle cx="32" cy="32" r="20" fill="#3A3A3C" />
          <circle cx="32" cy="32" r="15" fill="none" stroke="#8E8E93" strokeWidth="3.2" strokeDasharray="3 3" />
          <circle cx="32" cy="32" r="9.5" fill="#636366" />
          <circle cx="32" cy="32" r="4" fill="#1C1C1E" />
        </svg>
      );

    case 'files':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="folderBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#72CBFF" />
              <stop offset="100%" stopColor="#3A96E8" />
            </linearGradient>
          </defs>
          <path
            d="M6 16C6 12.686 8.686 10 12 10H25L30 15H52C55.314 15 58 17.686 58 21V48C58 51.314 55.314 54 52 54H12C8.686 54 6 51.314 6 48V16Z"
            fill="url(#folderBg)"
          />
          <rect x="6" y="21" width="52" height="33" rx="5" fill="#64C2FF" />
          <circle cx="32" cy="37" r="9.5" fill="none" stroke="#1E609A" strokeWidth="2.2" />
          <path
            d="M32 32V41M28.5 37.5L32 41.5L35.5 37.5"
            fill="none"
            stroke="#1E609A"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'trash':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="trashBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D1D1D6" />
              <stop offset="45%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#AEAEB2" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="14" rx="19" ry="4.5" fill="#8E8E93" />
          <path d="M13 14L17.5 52C18 55 24 57 32 57C40 57 46 55 46.5 52L51 14Z" fill="url(#trashBody)" />
          <ellipse cx="32" cy="14" rx="17" ry="3.2" fill="#48484A" />
          {[22, 27, 32, 37, 42].map((x) => (
            <line
              key={x}
              x1={x}
              y1="21"
              x2={x + (32 - x) * 0.12}
              y2="52"
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );
  }
}
