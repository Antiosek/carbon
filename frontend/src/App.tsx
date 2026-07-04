import { useEffect, useState } from 'react';
import EnergyMixSection from './sections/EnergyMixSection';
import ChargingSection from './sections/ChargingSection';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') {
      return 'light';
    }

    const stored = window.localStorage.getItem('cobility-theme');

    if (stored === 'dark') {
      return 'dark';
    }

    window.localStorage.setItem('cobility-theme', 'light');
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');
    document.body.classList.toggle('dark-theme', theme === 'dark');
    document.body.classList.toggle('light-theme', theme === 'light');
    window.localStorage.setItem('cobility-theme', theme);
  }, [theme]);

  return (
    <div className="app-shell min-h-screen bg-slate-50 text-slate-800 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <header className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-10 md:px-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold sm:text-4xl">Monitor miksu energetycznego i optymalnego ładowania EV</h1>
          </div>
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800 text-white"
          >
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
        <p className="max-w-3xl text-base text-slate-600 dark:text-slate-400">Sprawdzaj dzisiejszy i przewidywany miks energii oraz wybieraj najlepszy moment na ładowanie auta.</p>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-10 md:px-8">
        <section className="panel-card rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 text-xl font-semibold">Miks energetyczny — 3 dni</h2>
          <EnergyMixSection />
        </section>

        <section className="panel-card rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 text-xl font-semibold">Najlepsze okno ładowania</h2>
          <ChargingSection />
        </section>
      </main>
    </div>
  )
}

export default App
