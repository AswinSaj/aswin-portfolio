import { useEffect, useState } from 'react';
import { MapPin, ChevronRight, Sun, Cloud, CloudRain, Sparkles } from 'lucide-react';
import {
  CALENDAR_MILESTONES,
  EXPLORING_TOPICS,
  MEMORIES_DATA,
  PROFILE_DATA,
} from '../../data/portfolio';
import { useIpDateTime } from '../../hooks/useIpDateTime';

export interface WeatherState {
  location: string;
  temp: number;
  condition: string;
  high: number;
  low: number;
}

function mapWttrCondition(desc?: string, codeStr?: string): string {
  const lower = (desc ?? '').toLowerCase();
  const code = Number(codeStr);
  if (lower.includes('rain') || lower.includes('drizzle') || lower.includes('shower') || lower.includes('thunder') || code >= 263) {
    return 'Rainy';
  }
  if (lower.includes('partly') || code === 116) {
    return 'Partly Cloudy';
  }
  if (lower.includes('cloud') || lower.includes('overcast') || lower.includes('mist') || lower.includes('fog') || code === 119 || code === 122 || code === 143 || code === 248) {
    return 'Cloudy';
  }
  if (lower.includes('sun')) return 'Sunny';
  if (lower.includes('clear')) return 'Clear';
  return 'Sunny';
}

interface WttrResponse {
  current_condition?: Array<{
    temp_C?: string;
    weatherCode?: string;
    weatherDesc?: Array<{ value?: string }>;
  }>;
  nearest_area?: Array<{
    areaName?: Array<{ value?: string }>;
    country?: Array<{ value?: string }>;
  }>;
  weather?: Array<{
    maxtempC?: string;
    mintempC?: string;
  }>;
}

function parseWttrPayload(
  data: WttrResponse,
  fallbackLocation = 'Leicester, UK',
): WeatherState | null {
  const current = data?.current_condition?.[0];
  if (!current) return null;

  const area = data?.nearest_area?.[0];
  const city = area?.areaName?.[0]?.value?.trim();
  const country = area?.country?.[0]?.value?.trim();
  const location =
    city && country ? `${city}, ${country}` : city || country || fallbackLocation;

  const tempRaw = Math.round(Number(current.temp_C));
  const temp = Object.is(tempRaw, -0) || Number.isNaN(tempRaw) ? 0 : tempRaw;

  const today = data?.weather?.[0];
  const highRaw = Math.round(Number(today?.maxtempC ?? temp + 2));
  const lowRaw = Math.round(Number(today?.mintempC ?? temp - 3));

  return {
    location,
    temp,
    condition: mapWttrCondition(current.weatherDesc?.[0]?.value, current.weatherCode),
    high: Object.is(highRaw, -0) || Number.isNaN(highRaw) ? temp + 2 : highRaw,
    low: Object.is(lowRaw, -0) || Number.isNaN(lowRaw) ? temp - 3 : lowRaw,
  };
}

export function useLeicesterWeather() {
  const [weather, setWeather] = useState<WeatherState>({
    location: 'Leicester, UK',
    temp: 14,
    condition: 'Sunny',
    high: 16,
    low: 9,
  });

  useEffect(() => {
    let active = true;

    fetch('https://wttr.in/?format=j1')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const parsed = parseWttrPayload(data);
        if (parsed) setWeather(parsed);
      })
      .catch(() => {
        // Keep defaults when offline
      });

    return () => {
      active = false;
    };
  }, []);

  const refreshWithLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetch(`https://wttr.in/${latitude},${longitude}?format=j1`)
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (!data) return;
            const parsed = parseWttrPayload(data, 'Current Location');
            if (parsed) setWeather(parsed);
          })
          .catch(() => {});
      },
      () => {},
    );
  };

  return { weather, refreshWithLocation };
}

export function WeatherWidgetCard({
  weather,
  onLocate,
  onClick,
  compact = false,
}: {
  weather: WeatherState;
  onLocate?: () => void;
  onClick?: () => void;
  compact?: boolean;
}) {
  const Icon =
    weather.condition === 'Rainy'
      ? CloudRain
      : weather.condition === 'Cloudy' || weather.condition === 'Partly Cloudy'
        ? Cloud
        : Sun;

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClick?.();
      }}
      aria-label={`Weather in ${weather.location}: ${weather.temp} degrees, ${weather.condition}`}
      className={`flex h-full w-full cursor-pointer flex-col justify-between rounded-[20px] text-left text-white shadow-lg transition-transform active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-white ${
        compact ? 'p-3' : 'p-3.5'
      }`}
      style={{
        background: 'linear-gradient(160deg, #1E1F24 0%, #2B2B2B 100%)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1 text-[12px] font-semibold leading-[1.2] text-white/95">
            <span className="truncate">{weather.location}</span>
          </div>
          <div className="mt-1 tabular-nums text-[32px] font-light leading-none text-white sm:text-[36px]">
            {weather.temp}°
          </div>
        </div>

        <div className="flex flex-col items-end gap-1">
          <Icon
            className={`h-5 w-5 ${
              weather.condition === 'Sunny' ? 'text-[#FFD60A]' : 'text-white/90'
            }`}
            aria-hidden="true"
          />
          {onLocate && (
            <button
              type="button"
              aria-label="Update weather for current location"
              onClick={(e) => {
                e.stopPropagation();
                onLocate();
              }}
              className="rounded-md bg-white/10 p-1 text-white/75 hover:bg-white/20 hover:text-white"
            >
              <MapPin className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between text-[11px] leading-[1.2] text-white/85">
        <span className="font-medium text-white">{weather.condition}</span>
        <span className="tabular-nums">
          H:{weather.high}° L:{weather.low}°
        </span>
      </div>
    </div>
  );
}

export function CalendarWidgetCard({
  onClick,
  compact = false,
}: {
  onClick?: () => void;
  compact?: boolean;
}) {
  const { dayShort, monthShort, dayNumber } = useIpDateTime();
  const dayName = dayShort;
  const monthName = monthShort;
  const dateNum = dayNumber;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Calendar milestones for ${dayName} ${dateNum}`}
      className={`flex h-full w-full flex-col justify-between rounded-[20px] bg-white text-left text-black shadow-lg transition-transform active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-white ${
        compact ? 'p-2.5' : 'p-3.5'
      }`}
    >
      <div className="flex shrink-0 items-baseline justify-between gap-1.5">
        <div className="flex items-baseline gap-1">
          <span className="text-[10px] font-bold uppercase tracking-wide text-[#FF3B30]">
            {dayName} {monthName}
          </span>
          <span
            className={`tabular-nums font-semibold leading-none text-black ${
              compact ? 'text-[18px]' : 'text-[22px]'
            }`}
          >
            {dateNum}
          </span>
        </div>
        <span className="text-[9.5px] font-medium text-[#666666]">Milestones</span>
      </div>

      <div
        className={`flex flex-1 flex-col justify-center ${
          compact ? 'mt-1.5 gap-1' : 'mt-2.5 gap-2'
        }`}
      >
        {CALENDAR_MILESTONES.map((item) => (
          <div
            key={item.year + item.title}
            className={`flex items-center justify-between gap-1.5 rounded-lg px-2 ${
              compact ? 'py-[3px]' : 'py-1.5'
            }`}
            style={{
              backgroundColor: item.bg,
              borderLeft: `3px solid ${item.accent}`,
            }}
          >
            <div className="min-w-0">
              <div
                className={`truncate font-semibold leading-[1.2] text-black ${
                  compact ? 'text-[10px]' : 'text-[11px]'
                }`}
              >
                {item.title}
              </div>
              {!compact && (
                <div className="truncate text-[9.5px] leading-[1.2] text-[#333333]">
                  {item.detail}
                </div>
              )}
            </div>
            <span className="shrink-0 tabular-nums text-[9px] font-medium text-[#333333]">
              {item.year}
            </span>
          </div>
        ))}
      </div>
    </button>
  );
}

export function MemoriesWidgetCard({
  onClick,
  reducedMotion,
  compact = false,
}: {
  onClick?: () => void;
  reducedMotion: boolean;
  compact?: boolean;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % MEMORIES_DATA.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const current = MEMORIES_DATA[index];

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClick?.();
      }}
      aria-label={`Memories widget: ${current.title}`}
      className="group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[20px] shadow-lg focus-visible:outline-2 focus-visible:outline-white"
      style={{ backgroundColor: '#1E293B', minHeight: compact ? '96px' : '110px' }}
    >
      <img
        src={current.src}
        alt={current.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0.78) 100%)',
        }}
      />

      <div className="relative z-10 flex items-center justify-between px-3 pt-2.5">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-white/90">
          Memories
        </span>
        <div className="flex items-center gap-1">
          {MEMORIES_DATA.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Show ${item.title}`}
              onClick={(e) => {
                e.stopPropagation();
                setIndex(idx);
              }}
              className={`h-1.5 rounded-full transition-all ${
                idx === index ? 'w-3.5 bg-white' : 'w-1.5 bg-white/45'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-auto px-3 pb-2.5 text-white">
        <div className="truncate text-[12px] font-semibold leading-[1.2]">
          {current.title}
        </div>
        <div className="truncate text-[10px] leading-[1.2] text-white/80">
          {current.category} · {current.location}
        </div>
      </div>
    </div>
  );
}

export function ProfileWidgetCard({
  onClick,
  compact = false,
}: {
  onClick?: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Profile: ${PROFILE_DATA.name}`}
      className={`flex h-full w-full items-center rounded-[20px] bg-white text-left text-black shadow-lg transition-transform active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-white ${
        compact ? 'gap-2 p-2.5' : 'gap-3 p-3.5'
      }`}
    >
      <img
        src={PROFILE_DATA.avatar}
        alt={PROFILE_DATA.name}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`shrink-0 rounded-2xl object-cover shadow-sm ${
          compact ? 'h-10 w-10' : 'h-14 w-14'
        }`}
      />
      <div className="min-w-0 flex-1">
        <div
          className={`truncate font-bold leading-[1.2] text-black ${
            compact ? 'text-[12.5px]' : 'text-[14px]'
          }`}
        >
          {PROFILE_DATA.name}
        </div>
        <div
          className={`mt-0.5 line-clamp-2 font-normal leading-[1.22] text-[#333333] ${
            compact ? 'text-[10px]' : 'text-[11px]'
          }`}
        >
          {PROFILE_DATA.tagline}
        </div>
        <div
          className={`flex items-center gap-1 font-medium text-[#1A7F37] ${
            compact ? 'mt-1 text-[9.5px]' : 'mt-1.5 text-[10px]'
          }`}
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#22C55E]" aria-hidden="true" />
          <span className="truncate">{PROFILE_DATA.availability}</span>
        </div>
      </div>
    </button>
  );
}

export function CurrentlyExploringWidgetCard({
  onClick,
  compact = false,
}: {
  onClick?: () => void;
  compact?: boolean;
}) {
  const [topicIdx, setTopicIdx] = useState(0);
  const topic = EXPLORING_TOPICS[topicIdx];

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClick?.();
      }}
      aria-label={topic.title}
      className={`flex h-full w-full cursor-pointer flex-col justify-between rounded-[20px] text-left text-white shadow-lg transition-transform active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-white ${
        compact ? 'px-3 py-2.5' : 'p-3.5'
      }`}
      style={{
        background: 'linear-gradient(135deg, #061A4D 0%, #0D358C 55%, #1A56DB 100%)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#93C5FD]">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          <span>Currently exploring</span>
        </div>

        <button
          type="button"
          aria-label="Next topic"
          onClick={(e) => {
            e.stopPropagation();
            setTopicIdx((prev) => (prev + 1) % EXPLORING_TOPICS.length);
          }}
          className="flex items-center gap-0.5 rounded-md bg-white/12 px-1.5 py-0.5 text-[10px] text-white/90 hover:bg-white/22"
        >
          <span>{topic.tag}</span>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>

      <div className={compact ? 'mt-1' : 'mt-1.5'}>
        <div
          className={`truncate font-semibold leading-[1.25] text-white ${
            compact ? 'text-[12px]' : 'text-[12.5px]'
          }`}
        >
          {topic.title}
        </div>
        <div className="mt-0.5 truncate text-[10px] leading-[1.25] text-white/75">
          {topic.subtitle}
        </div>
      </div>
    </div>
  );
}
