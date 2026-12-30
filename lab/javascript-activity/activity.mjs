const TYPES = new Set(['walk', 'run', 'gym', 'other']);
export function summarizeActivity(entries) {
  if (!Array.isArray(entries)) throw new TypeError('Expected array');
  const seen = new Set();
  const days = new Set();
  const counts = Object.fromEntries([...TYPES].map(type => [type, 0]));
  let totalMinutes = 0;
  for (const entry of entries) {
    if (!entry || typeof entry.id !== 'string' || !entry.id || seen.has(entry.id) ||
        !TYPES.has(entry.type) || !Number.isSafeInteger(entry.minutes) || entry.minutes <= 0 ||
        entry.minutes > 1440 || typeof entry.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(entry.date))
      throw new Error('Invalid activity');
    const parsed = new Date(`${entry.date}T00:00:00.000Z`);
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== entry.date)
      throw new Error('Invalid date');
    seen.add(entry.id);
    days.add(entry.date);
    counts[entry.type]++;
    totalMinutes += entry.minutes;
    if (!Number.isSafeInteger(totalMinutes)) throw new Error('Total out of range');
  }
  return { sessions: seen.size, activeDays: days.size, totalMinutes, counts };
}
