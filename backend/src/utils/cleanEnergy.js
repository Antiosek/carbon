const CLEAN_SOURCES = new Set(['biomass', 'nuclear', 'hydro', 'wind', 'solar']);

function round(value) {
  return Number(value.toFixed(2));
}

function normalizeSourceName(name) {
  return String(name || '').trim().toLowerCase();
}

module.exports = {
  CLEAN_SOURCES,
  round,
  normalizeSourceName
};
