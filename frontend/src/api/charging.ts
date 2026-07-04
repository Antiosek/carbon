export async function fetchChargingWindow(hours: number) {
  const res = await fetch(`/api/window?hours=${hours}`);
  if (!res.ok) {
    const payload = await res.json().catch(() => ({}));
    throw new Error(payload.error || `Błąd ${res.status}`);
  }
  return res.json();
}