export function isSameDay(d1: Date, d2: Date): boolean {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

export function isToday(d: Date, now: Date = new Date()): boolean {
  return isSameDay(d, now);
}

export function isYesterday(d: Date, now: Date = new Date()): boolean {
  const y = new Date(now);
  y.setDate(y.getDate() - 1);
  return isSameDay(d, y);
}

export function formatDisplayDate(d: Date, now: Date = new Date()): string {
  const dateStr = d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });

  if (isToday(d, now)) {
    return `Today, ${dateStr}`;
  }
  if (isYesterday(d, now)) {
    return `Yesterday, ${dateStr}`;
  }

  const currentYear = now.getFullYear();
  if (d.getFullYear() === currentYear) {
    return d.toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  }

  return d.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getPreviousDay(d: Date): Date {
  const prev = new Date(d);
  prev.setDate(prev.getDate() - 1);
  return prev;
}

export function getNextDay(d: Date): Date {
  const next = new Date(d);
  next.setDate(next.getDate() + 1);
  return next;
}
