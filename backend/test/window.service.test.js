const test = require('node:test');
const assert = require('node:assert/strict');
const { findOptimalChargingWindow } = require('../src/services/window.service');

test('findOptimalChargingWindow picks the window with the highest average clean energy share', () => {
  const intervals = [
    { from: '2026-07-04T00:00:00Z', to: '2026-07-04T00:30:00Z', cleanPercent: 30 },
    { from: '2026-07-04T00:30:00Z', to: '2026-07-04T01:00:00Z', cleanPercent: 70 },
    { from: '2026-07-04T01:00:00Z', to: '2026-07-04T01:30:00Z', cleanPercent: 80 },
    { from: '2026-07-04T01:30:00Z', to: '2026-07-04T02:00:00Z', cleanPercent: 90 },
    { from: '2026-07-04T02:00:00Z', to: '2026-07-04T02:30:00Z', cleanPercent: 60 },
    { from: '2026-07-04T02:30:00Z', to: '2026-07-04T03:00:00Z', cleanPercent: 50 },
  ];

  const result = findOptimalChargingWindow(intervals, 2);

  assert.equal(result.start, '2026-07-04T00:30:00Z');
  assert.equal(result.end, '2026-07-04T02:30:00Z');
  assert.equal(result.averageCleanPercent, 75);
});

test('findOptimalChargingWindow returns null when there are not enough intervals', () => {
  const intervals = [
    { from: '2026-07-04T00:00:00Z', to: '2026-07-04T00:30:00Z', cleanPercent: 40 },
    { from: '2026-07-04T00:30:00Z', to: '2026-07-04T01:00:00Z', cleanPercent: 50 },
  ];

  const result = findOptimalChargingWindow(intervals, 3);

  assert.equal(result, null);
});
