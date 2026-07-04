async function fetchGenerationData(date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  const end = new Date(date);
  end.setHours(23, 59, 59, 999);

  const url = `https://api.carbonintensity.org.uk/generation/${start.toISOString()}/${end.toISOString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  const payload = await response.json();
  return Array.isArray(payload.data) ? payload.data : [];
}

module.exports = { fetchGenerationData };
