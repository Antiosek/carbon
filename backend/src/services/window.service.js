const { fetchGenerationData } = require('../api/carbon.service');
const { buildIntervalList } = require('../utils/intervalUtils');
const { round } = require('../utils/cleanEnergy');

function findOptimalChargingWindow(intervals, hours) {
  const windowIntervals = hours * 2;
  const orderedIntervals = buildIntervalList(intervals);

  if (!orderedIntervals.length || orderedIntervals.length < windowIntervals) {
    return null;
  }

  let bestWindow = null;

  for (let startIndex = 0; startIndex <= orderedIntervals.length - windowIntervals; startIndex++) {
    const slice = orderedIntervals.slice(startIndex, startIndex + windowIntervals);
    const averageCleanPercent = slice.reduce((sum, entry) => sum + entry.cleanPercent, 0) / windowIntervals;

    if (!bestWindow || averageCleanPercent > bestWindow.averageCleanPercent) {
      bestWindow = {
        start: slice[0].from,
        end: slice[slice.length - 1].to,
        averageCleanPercent: round(averageCleanPercent),
      };
    }
  }

  return bestWindow;
}

async function getOptimalWindow(hours) {
  const dates = [0, 1].map((offset) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d;
  });

  const intervals = (await Promise.all(dates.map(fetchGenerationData))).flat();

  return findOptimalChargingWindow(intervals, hours);
}

module.exports = { getOptimalWindow, findOptimalChargingWindow };
