const { CLEAN_SOURCES, round, normalizeSourceName } = require('./cleanEnergy');

function buildIntervalList(intervals) {
  return intervals
    .map((interval) => {
      let cleanPercent = Number(interval.cleanPercent || 0);

      if (!Number.isFinite(cleanPercent) || cleanPercent === 0) {
        const mix = Array.isArray(interval.generationmix) ? interval.generationmix : [];
        cleanPercent = 0;

        mix.forEach((source) => {
          const fuel = normalizeSourceName(source.fuel);
          const percentage = Number(source.perc || 0);

          if (CLEAN_SOURCES.has(fuel)) {
            cleanPercent += percentage;
          }
        });
      }

      return {
        from: interval.from,
        to: interval.to,
        cleanPercent,
      };
    })
    .sort((a, b) => new Date(a.from) - new Date(b.from));
}

module.exports = { buildIntervalList };
