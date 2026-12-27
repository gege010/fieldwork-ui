// Date helpers shared by DatePicker and DateRangePicker. All dates are UTC ISO days.
export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
export const iso = (d: Date) => d.toISOString().slice(0, 10);
export const parse = (s: string) => {
  const d = new Date(s + "T00:00:00Z");
  return Number.isNaN(d.getTime()) ? null : d;
};
export const add = (s: string, days: number) => {
  const d = parse(s)!;
  d.setUTCDate(d.getUTCDate() + days);
  return iso(d);
};
/** Weeks of a month, Monday first, as ISO dates or null for padding. */
export function weeks(year: number, month: number) {
  const first = new Date(Date.UTC(year, month, 1)),
    pad = (first.getUTCDay() + 6) % 7,
    count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate(),
    cells: (string | null)[] = Array(pad).fill(null);
  for (let d = 1; d <= count; d++)
    cells.push(iso(new Date(Date.UTC(year, month, d))));
  while (cells.length % 7) cells.push(null);
  const out = [];
  for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7));
  return out;
}
