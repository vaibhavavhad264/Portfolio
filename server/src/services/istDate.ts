const IST_TIMEZONE = "Asia/Kolkata";

const istDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: IST_TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function getIstDateString(date: Date = new Date()): string {
  return istDateFormatter.format(date);
}

export function addDaysToIsoDate(isoDate: string, deltaDays: number): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const utcMs = Date.UTC(year, month - 1, day + deltaDays);
  return new Date(utcMs).toISOString().slice(0, 10);
}

export function getRecentIstDates(count = 14, now: Date = new Date()): string[] {
  const todayIst = getIstDateString(now);
  const dates: string[] = [];
  for (let offset = count - 1; offset >= 0; offset -= 1) {
    dates.push(addDaysToIsoDate(todayIst, -offset));
  }
  return dates;
}
