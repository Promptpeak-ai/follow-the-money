'use client';

import { formatAmount, getTotalODA } from '@/data/aid-data';

interface HeaderProps {
  year: number;
}

export function Header({ year }: HeaderProps) {
  const totalODA = getTotalODA(year);

  return (
    <header className="relative z-20 bg-gray-950/80 backdrop-blur-md border-b border-gray-800/50">
      <div className="px-4 lg:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-xl lg:text-2xl font-bold tracking-tight header-glow">
              <span className="text-blue-400">Follow</span>{' '}
              <span className="text-white">the</span>{' '}
              <span className="text-orange-400">Money</span>
            </h1>
            <p className="text-xs lg:text-sm text-gray-400 -mt-0.5">
              Globale Entwicklungshilfe — wer gibt wem wieviel
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 bg-gray-900/60 border border-gray-700/40 rounded-lg px-3 py-1.5">
            <span className="text-xs text-gray-500 uppercase tracking-wider">ODA Gesamt {year}</span>
            <span className="text-lg font-bold text-white">{formatAmount(totalODA)}</span>
          </div>
          <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-lg px-3 py-1.5">
            <span className="text-2xl font-bold text-blue-400">{year}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
