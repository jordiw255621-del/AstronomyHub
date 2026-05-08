export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(d: Date | string) {
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleDateString("en-AU", {
    weekday: "short", day: "2-digit", month: "short", year: "numeric",
  });
}

/** Format a Date as 12-hour time, e.g. "6:30 am" or "7:45 pm". */
export function formatTime12(d: Date | string) {
  const date = typeof d === "string" ? new Date(d) : d;
  return date
    .toLocaleTimeString("en-AU", { hour: "numeric", minute: "2-digit", hour12: true })
    .toLowerCase()
    .replace(/\s+/g, " ");
}

/** Format an "HH:mm" 24-hour string into 12-hour "h:mm am/pm". */
export function to12h(hhmm: string) {
  const [hStr, mStr] = hhmm.split(":");
  const h = parseInt(hStr, 10);
  const m = (mStr || "00").padStart(2, "0");
  const period = h >= 12 ? "pm" : "am";
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${m} ${period}`;
}

export function hslVar(name: string, alpha = 1) {
  return `hsl(var(--${name}) / ${alpha})`;
}
