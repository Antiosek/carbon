import { sourceColors } from './colors';

export function buildConicGradient(sources: Array<[string, number]>) {
  if (!sources.length) {
    return 'linear-gradient(135deg, #e2e8f0, #cbd5e1)';
  }

  const total = sources.reduce((sum, [, value]) => sum + value, 0);
  let start = 0;

  const segments = sources.map(([source, value]) => {
    const end = start + (value / total) * 100;
    const color = (sourceColors as Record<string, string>)[source] ?? '#64748b';
    const segment = `${color} ${start}% ${end}%`;
    start = end;
    return segment;
  });

  return `conic-gradient(${segments.join(', ')})`;
}
