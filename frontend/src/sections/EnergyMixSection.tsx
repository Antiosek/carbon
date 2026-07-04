import { useEffect, useState } from 'react';
import { fetchEnergyMix } from '../api/energy';
import EnergyChart from '../components/EnergyChart';

type EnergyDay = {
  date?: string;
  intervalCount?: number;
  cleanEnergyPercent?: number;
  sources?: Record<string, number>;
};

export default function EnergyMixSection() {
  const [days, setDays] = useState<EnergyDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchEnergyMix()
      .then((data) => {
        const payload = data as { days?: EnergyDay[] };
        setDays(Array.isArray(payload.days) ? payload.days : []);
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Wystąpił błąd'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Pobieram dane...</p>;
  if (error) return <p>Błąd: {error}</p>;

  const safeDays = Array.isArray(days) ? days : [];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {safeDays.map((day, index) => (
        <EnergyChart key={day?.date ?? `day-${index}`} day={day} />
      ))}
    </div>
  );
}
