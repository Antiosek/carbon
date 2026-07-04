import { useState, type FormEvent } from 'react';
import { fetchChargingWindow } from '../api/charging';
import { formatDateTime } from '../utils/format';

type ChargingResult = {
  start: string;
  end: string;
  averageCleanPercent: number;
};

export default function ChargingSection() {
  const [hours, setHours] = useState(3);
  const [result, setResult] = useState<ChargingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await fetchChargingWindow(hours);
      setResult(data as ChargingResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Wystąpił błąd');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex flex-col text-sm font-medium text-slate-700 dark:text-slate-300">
          Długość okna (1–6 h)
          <input
            className="mt-1 rounded-xl border border-slate-300 bg-white dark:bg-slate-950 px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            type="number"
            min="1"
            max="6"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
          />
        </label>
        <button className="rounded-xl bg-cyan-600 px-4 py-2 font-semibold text-white transition hover:bg-cyan-700">Oblicz</button>
      </form>

      {loading && <p className="text-slate-600 dark:text-slate-400">Obliczam...</p>}
      {error && <p className="text-red-600">Błąd: {error}</p>}

      {result && (
        <div className="panel-card-muted rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
          <p><span className="font-semibold">Start:</span> {formatDateTime(result.start)}</p>
          <p><span className="font-semibold">Koniec:</span> {formatDateTime(result.end)}</p>
          <p><span className="font-semibold">Czysta energia:</span> {result.averageCleanPercent}%</p>
        </div>
      )}
    </section>
  );
}
