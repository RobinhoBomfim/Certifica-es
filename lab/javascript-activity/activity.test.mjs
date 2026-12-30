import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeActivity } from './activity.mjs';
const entry = { id: 'e1', type: 'walk', minutes: 20, date: '2026-01-02' };
test('summarizes sessions and distinct days', () => {
  const result = summarizeActivity([entry, { ...entry, id: 'e2', type: 'run', minutes: 10 }, { ...entry, id: 'e3', date: '2026-01-03' }]);
  assert.deepEqual([result.sessions, result.activeDays, result.totalMinutes], [3, 2, 50]);
});
test('empty data returns zero', () => assert.equal(summarizeActivity([]).totalMinutes, 0));
test('rejects duplicate session ids', () => assert.throws(() => summarizeActivity([entry, entry])));
test('rejects invalid dates', () => assert.throws(() => summarizeActivity([{ ...entry, date: '2026-02-30' }])));
test('rejects invalid types and minutes', () => {
  assert.throws(() => summarizeActivity([{ ...entry, type: 'custom' }]));
  assert.throws(() => summarizeActivity([{ ...entry, minutes: -1 }]));
});
