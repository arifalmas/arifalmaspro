const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Absolute month number, so that months can be subtracted. */
export function monthIndex(value: string | Date): number {
  if (value instanceof Date) return value.getFullYear() * 12 + value.getMonth();
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month - 1;
}

export function formatMonth(value: string): string {
  const [year, month] = value.split("-").map(Number);
  return `${MONTHS[month - 1]} ${year}`;
}

/** Inclusive duration, e.g. "1 yr 5 mos". */
export function formatDuration(start: string, end?: string): string {
  const total = monthIndex(end ?? new Date()) - monthIndex(start) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [
    years && `${years} ${years > 1 ? "yrs" : "yr"}`,
    months && `${months} ${months > 1 ? "mos" : "mo"}`,
  ]
    .filter(Boolean)
    .join(" ");
}
