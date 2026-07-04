export async function fetchEnergyMix() {
  const res = await fetch('/api/mix');
  if (!res.ok) throw new Error(`Błąd ${res.status}`);
  return res.json();
}