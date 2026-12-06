import { useEffect, useState } from 'react';

interface TimeNowIpResponse {
  abbreviation?: string;
  datetime?: string;
  timezone?: string;
  unixtime?: number;
  utc_datetime?: string;
  utc_offset?: string;
  raw_offset?: number;
  dst_offset?: number;
}

export interface IpDateTimeState {
  dateLabel: string;
  timeLabel: string;
  compactTimeLabel: string;
  dayShort: string;
  monthShort: string;
  dayNumber: string;
  timezone: string | undefined;
}

interface SharedSyncState {
  clockOffsetMs: number;
  timezone?: string;
  fallbackOffsetMinutes?: number;
  fetchedAt: number;
}

let cachedSync: SharedSyncState | null = null;
let inflightPromise: Promise<SharedSyncState | null> | null = null;

function parseUtcOffsetMinutes(utcOffset?: string): number | undefined {
  if (!utcOffset) return undefined;
  const match = /^([+-])(\d{2}):(\d{2})$/.exec(utcOffset.trim());
  if (!match) return undefined;
  const sign = match[1] === '-' ? -1 : 1;
  return sign * (Number(match[2]) * 60 + Number(match[3]));
}

async function fetchIpTimeSync(): Promise<SharedSyncState | null> {
  if (cachedSync && Date.now() - cachedSync.fetchedAt < 5 * 60 * 1000) {
    return cachedSync;
  }
  if (inflightPromise) return inflightPromise;

  inflightPromise = fetch('https://time.now/developer/api/ip', {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })
    .then(async (res) => {
      if (!res.ok) return null;
      const data = (await res.json()) as TimeNowIpResponse;
      const parsedUtc = data.utc_datetime
        ? Date.parse(data.utc_datetime)
        : data.datetime
          ? Date.parse(data.datetime)
          : data.unixtime
            ? data.unixtime * 1000
            : NaN;

      if (!Number.isFinite(parsedUtc)) return null;

      const fallbackOffsetMinutes =
        parseUtcOffsetMinutes(data.utc_offset) ??
        (typeof data.raw_offset === 'number'
          ? Math.round((data.raw_offset + (data.dst_offset ?? 0)) / 60)
          : undefined);

      cachedSync = {
        clockOffsetMs: parsedUtc - Date.now(),
        timezone: data.timezone,
        fallbackOffsetMinutes,
        fetchedAt: Date.now(),
      };
      return cachedSync;
    })
    .catch(() => null)
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

function formatWithSync(sync: SharedSyncState | null): IpDateTimeState {
  const nowMs = Date.now() + (sync?.clockOffsetMs ?? 0);
  const dateObj = new Date(nowMs);
  const tz = sync?.timezone;

  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).formatToParts(dateObj);

    const get = (type: Intl.DateTimeFormatPartTypes) =>
      parts.find((p) => p.type === type)?.value ?? '';

    const weekday = get('weekday');
    const month = get('month');
    const day = get('day');
    const hour = get('hour');
    const minute = get('minute');
    const dayPeriod = get('dayPeriod');

    const timeLabel = `${hour}:${minute} ${dayPeriod}`.trim();
    const compactTimeLabel = `${hour}:${minute}`;
    const dateLabel = `${weekday} ${month} ${day}`.trim();

    return {
      dateLabel,
      timeLabel,
      compactTimeLabel,
      dayShort: weekday.toUpperCase(),
      monthShort: month.toUpperCase(),
      dayNumber: day,
      timezone: tz,
    };
  } catch {
    // Fallback if Intl rejects timezone name: shift using UTC + offset minutes
    const offsetMin = sync?.fallbackOffsetMinutes ?? -dateObj.getTimezoneOffset();
    const shifted = new Date(nowMs + offsetMin * 60_000);
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const weekday = weekdays[shifted.getUTCDay()];
    const month = months[shifted.getUTCMonth()];
    const day = String(shifted.getUTCDate());
    const h24 = shifted.getUTCHours();
    const h12 = h24 % 12 || 12;
    const min = String(shifted.getUTCMinutes()).padStart(2, '0');
    const period = h24 >= 12 ? 'PM' : 'AM';

    return {
      dateLabel: `${weekday} ${month} ${day}`,
      timeLabel: `${h12}:${min} ${period}`,
      compactTimeLabel: `${h12}:${min}`,
      dayShort: weekday.toUpperCase(),
      monthShort: month.toUpperCase(),
      dayNumber: day,
      timezone: tz,
    };
  }
}

export function useIpDateTime(): IpDateTimeState {
  const [sync, setSync] = useState<SharedSyncState | null>(() => cachedSync);
  const [formatted, setFormatted] = useState<IpDateTimeState>(() =>
    formatWithSync(cachedSync),
  );

  useEffect(() => {
    let active = true;

    const load = () => {
      fetchIpTimeSync().then((res) => {
        if (!active || !res) return;
        setSync(res);
        setFormatted(formatWithSync(res));
      });
    };

    load();
    const resyncId = window.setInterval(load, 5 * 60 * 1000);
    return () => {
      active = false;
      window.clearInterval(resyncId);
    };
  }, []);

  useEffect(() => {
    setFormatted(formatWithSync(sync));
    const tickId = window.setInterval(() => {
      setFormatted(formatWithSync(sync));
    }, 1000);
    return () => window.clearInterval(tickId);
  }, [sync]);

  return formatted;
}
