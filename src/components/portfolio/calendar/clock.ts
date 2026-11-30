import { useEffect, useState } from "react";

const ZONE = "Asia/Kolkata";

/** Today in India as "YYYY-MM-DD". */
export function indiaDate(now: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function indiaHour(now: Date) {
  const hour = new Intl.DateTimeFormat("en-GB", {
    timeZone: ZONE,
    hour: "2-digit",
    hourCycle: "h23",
  }).format(now);
  return Number(hour);
}

export function formatDay(now: Date, style: "long" | "short" = "long") {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: ZONE,
    weekday: style,
    day: "numeric",
    month: style,
    year: style === "long" ? "numeric" : undefined,
  }).format(now);
}

export function formatTime(now: Date, seconds = false) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: seconds ? "2-digit" : undefined,
    hour12: true,
  }).format(now);
}

/** Formats a "YYYY-MM-DD" date such as "Tue, 1 Dec". */
export function formatListDate(iso: string) {
  return formatDay(new Date(`${iso}T12:00:00+05:30`), "short");
}

export function greeting(hour: number) {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  if (hour >= 17 && hour < 22) return "Good evening";
  return "Hello";
}

/** The current time, or null on the server and during the first render. */
export function useNow(interval = 1000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, interval);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [interval]);
  return now;
}

/** Date and hour in India. Only changes when one of them does, so it is cheap to use high up. */
export function useToday() {
  const [stamp, setStamp] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setStamp(`${indiaDate(now)} ${indiaHour(now)}`);
    };
    tick();
    const timer = window.setInterval(tick, 30_000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  if (!stamp) return null;
  const [iso, hour] = stamp.split(" ") as [string, string];
  return { iso, hour: Number(hour) };
}
