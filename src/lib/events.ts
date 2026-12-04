import { EVENTS, type HealthEvent } from '../data/site';

/** 建置當下的台北日期（YYYY-MM-DD）。 */
export function taipeiToday(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

/** 依建置日期分成即將舉辦（由近到遠）與活動回顧（由近到遠）。頁面另有小段 script 在瀏覽器端補標過期場次。 */
export function splitEvents(today = taipeiToday()): { upcoming: HealthEvent[]; past: HealthEvent[] } {
  const sorted = [...EVENTS].sort((a, b) => a.date.localeCompare(b.date));
  return {
    upcoming: sorted.filter((event) => event.date >= today),
    past: sorted.filter((event) => event.date < today).reverse(),
  };
}

/** 2026-12-05 → 12/5 */
export function shortDate(date: string): string {
  const [, month, day] = date.split('-');
  return `${Number(month)}/${Number(day)}`;
}
