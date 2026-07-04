const { fetchGenerationData } = require('../api/carbon.service');
const { CLEAN_SOURCES, round, normalizeSourceName } = require('../utils/cleanEnergy');

function buildDailySources(intervals) {
  const totals = new Map();

  (intervals || []).forEach((interval) => {
    const mix = Array.isArray(interval.generationmix) ? interval.generationmix : [];

    mix.forEach((source) => {
      const fuel = normalizeSourceName(source.fuel);
      const percentage = Number(source.perc || 0);

      if (!Number.isFinite(percentage)) {
        return;
      }

      totals.set(fuel, (totals.get(fuel) || 0) + percentage);
    });
  });

  const sourceEntries = Array.from(totals.entries())
    .map(([fuel, total]) => [fuel, round(total / Math.max(intervals.length, 1))])
    .sort(([leftFuel], [rightFuel]) => leftFuel.localeCompare(rightFuel));

  const sources = Object.fromEntries(sourceEntries);
  const cleanEnergyPercent = round(
    sourceEntries
      .filter(([fuel]) => CLEAN_SOURCES.has(fuel))
      .reduce((sum, [, value]) => sum + value, 0)
  );

  return { sources, cleanEnergyPercent };
}

async function getThreeDayMix() {
  const dates = [0, 1, 2].map((offset) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + offset);
    return date;
  });

  const days = await Promise.all(
    dates.map(async (date) => {
      const intervals = await fetchGenerationData(date);
      const { sources, cleanEnergyPercent } = buildDailySources(intervals);

      return {
        date: date.toISOString().split('T')[0],
        intervalCount: intervals.length,
        sources,
        cleanEnergyPercent,
      };
    })
  );

  return days;
}

module.exports = { getThreeDayMix };
