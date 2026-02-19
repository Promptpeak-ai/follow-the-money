'use client';

import { useMemo } from 'react';
import {
  sectors,
  getTopDonors,
  getTopRecipients,
  formatAmount,
} from '@/data/aid-data';

interface MobilePanelProps {
  year: number;
  onYearChange: (year: number) => void;
  sectorFilter: string | null;
  onSectorFilterChange: (sector: string | null) => void;
  onCountryClick: (countryCode: string) => void;
  activeTab: 'map' | 'filters' | 'rankings';
  onTabChange: (tab: 'map' | 'filters' | 'rankings') => void;
}

export function MobilePanel({
  year,
  onYearChange,
  sectorFilter,
  onSectorFilterChange,
  onCountryClick,
  activeTab,
  onTabChange,
}: MobilePanelProps) {
  const topDonors = useMemo(() => getTopDonors(year, sectorFilter, 5), [year, sectorFilter]);
  const topRecipients = useMemo(() => getTopRecipients(year, sectorFilter, 5), [year, sectorFilter]);

  return (
    <div className="bg-gray-950/95 backdrop-blur-md border-t border-gray-800/50">
      {/* Tab bar */}
      <div className="flex border-b border-gray-800/50">
        {(['map', 'filters', 'rankings'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`flex-1 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors ${
              activeTab === tab
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-gray-500 hover:text-gray-400'
            }`}
          >
            {tab === 'map' ? 'Karte' : tab === 'filters' ? 'Filter' : 'Rankings'}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'map' && (
        <div className="p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500">Jahr:</span>
            <input
              type="range"
              min={2014}
              max={2023}
              value={year}
              onChange={(e) => onYearChange(parseInt(e.target.value))}
              className="w-40"
            />
            <span className="text-sm font-bold text-blue-400">{year}</span>
          </div>
        </div>
      )}

      {activeTab === 'filters' && (
        <div className="p-3 max-h-48 overflow-y-auto">
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => onSectorFilterChange(null)}
              className={`px-2.5 py-1 rounded-full text-xs transition-all ${
                sectorFilter === null
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  : 'bg-gray-800/50 text-gray-400 border border-gray-700/50'
              }`}
            >
              Alle
            </button>
            {sectors.map(sector => (
              <button
                key={sector.id}
                onClick={() => onSectorFilterChange(sectorFilter === sector.id ? null : sector.id)}
                className={`px-2.5 py-1 rounded-full text-xs flex items-center gap-1 transition-all ${
                  sectorFilter === sector.id
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    : 'bg-gray-800/50 text-gray-400 border border-gray-700/50'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: sector.color }} />
                {sector.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'rankings' && (
        <div className="p-3 max-h-48 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Top 5 Geber</h4>
              <div className="space-y-1">
                {topDonors.map((d, i) => (
                  <button
                    key={d.country.code}
                    onClick={() => onCountryClick(d.country.code)}
                    className="w-full text-left flex items-center justify-between text-xs"
                  >
                    <span className="text-gray-300">
                      <span className="text-gray-600">{i + 1}.</span> {d.country.name}
                    </span>
                    <span className="text-gray-500 font-mono text-[10px]">{formatAmount(d.amount)}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Top 5 Empfänger</h4>
              <div className="space-y-1">
                {topRecipients.map((r, i) => (
                  <button
                    key={r.country.code}
                    onClick={() => onCountryClick(r.country.code)}
                    className="w-full text-left flex items-center justify-between text-xs"
                  >
                    <span className="text-gray-300">
                      <span className="text-gray-600">{i + 1}.</span> {r.country.name}
                    </span>
                    <span className="text-gray-500 font-mono text-[10px]">{formatAmount(r.amount)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
