import { useMemo } from 'react';
import { buildConicGradient } from '../utils/gradient';
import { sourceColors, sourceLabels } from '../utils/colors';
import { formatDateLabel } from '../utils/format';
// import './EnergyChart.css';

type EnergyChartDay = {
  date?: string;
  intervalCount?: number;
  cleanEnergyPercent?: number;
  sources?: Record<string, number>;
};

type EnergyChartProps = {
  day?: EnergyChartDay;
};

export default function EnergyChart({ day }: EnergyChartProps) {
  const safeDay = day ?? {};
  const sources = safeDay.sources ?? {};

  const entries = useMemo<[string, number][]>(() => {
    return Object.entries(sources)
      .filter(([, value]) => Number(value) > 0)
      .sort((a, b) => Number(b[1]) - Number(a[1])) as [string, number][];
  }, [sources]);

  return (
    <article className="panel-card-muted rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{formatDateLabel(safeDay.date ?? 'Brak danych')}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{safeDay.intervalCount ?? 0} interwałów półgodzinnych</p>
        </div>
        <div className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-semibold text-cyan-700">Czysta energia: {safeDay.cleanEnergyPercent ?? 0}%</div>
      </div>

      <div className="mb-4 flex justify-center">
        <div className="flex h-44 w-44 items-center justify-center rounded-full border-[8px] border-white shadow-inner" style={{ background: buildConicGradient(entries) }} />
      </div>

      <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
        {entries.map(([source, value]) => (
          <li key={source} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: (sourceColors as Record<string, string>)[source] }} />
            <span className="flex-1">{(sourceLabels as Record<string, string>)[source]}</span>
            <strong>{Number(value).toFixed(1)}%</strong>
          </li>
        ))}
      </ul>
    </article>
  );
}
