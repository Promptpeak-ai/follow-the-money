'use client';

import { useMemo } from 'react';
import {
  sectors,
  getTopDonors,
  getTopRecipients,
  formatAmount,
  getTotalODA,
} from '@/data/aid-data';

interface SidebarProps {
  year: number;
  onYearChange: (year: number) => void;
  sectorFilter: string | null;
  onSectorFilterChange: (sector: string | null) => void;
  onCountryClick: (countryCode: string) => void;
}

export function Sidebar({
  year,
  onYearChange,
  sectorFilter,
  onSectorFilterChange,
  onCountryClick,
}: SidebarProps) {
  const topDonors = useMemo(() => getTopDonors(year, sectorFilter), [year, sectorFilter]);
  const topRecipients = useMemo(() => getTopRecipients(year, sectorFilter), [year, sectorFilter]);
  const totalODA = useMemo(() => getTotalODA(year, sectorFilter), [year, sectorFilter]);

  const maxDonorAmount = topDonors[0]?.amount || 1;
  const maxRecipientAmount = topRecipients[0]?.amount || 1;

  return (
    <div className="h-full bg-gray-950/95 backdrop-blur-sm border-r border-gray-800/50 overflow-y-auto">
      <div className="p-4 space-y-5">
        {/* Year Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Zeitraum</h3>
            <span className="text-sm font-bold text-blue-400">{year}</span>
          </div>
          <input
            type="range"
            min={2014}
            max={2023}
            value={year}
            onChange={(e) => onYearChange(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>2014</span>
            <span>2023</span>
          </div>
        </div>

        {/* Total ODA */}
        <div className="bg-gray-900/60 border border-gray-800/50 rounded-lg p-3">
          <div className="text-xs text-gray-500 uppercase tracking-wider">Bilaterale ODA {year}</div>
          <div className="text-xl font-bold text-white mt-0.5">{formatAmount(totalODA)}</div>
          {sectorFilter && (
            <div className="text-xs text-gray-400 mt-1">
              Gefiltert: {sectors.find(s => s.id === sectorFilter)?.name}
            </div>
          )}
        </div>

        {/* Sector Filter */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Sektoren</h3>
          <div className="space-y-1">
            <button
              onClick={() => onSectorFilterChange(null)}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-all ${
                sectorFilter === null
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-300'
              }`}
            >
              Alle Sektoren
            </button>
            {sectors.map(sector => (
              <button
                key={sector.id}
                onClick={() => onSectorFilterChange(sectorFilter === sector.id ? null : sector.id)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center gap-2 transition-all ${
                  sectorFilter === sector.id
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-300'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: sector.color }}
                />
                {sector.name}
              </button>
            ))}
          </div>
        </div>

        {/* Top Donors */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Top 10 Geberländer
          </h3>
          <div className="space-y-1.5">
            {topDonors.map((donor, i) => (
              <button
                key={donor.country.code}
                onClick={() => onCountryClick(donor.country.code)}
                className="w-full text-left group"
              >
                <div className="flex items-center justify-between text-xs mb-0.5">
                  <span className="text-gray-300 group-hover:text-blue-300 transition-colors">
                    <span className="text-gray-600 w-4 inline-block">{i + 1}.</span>
                    {' '}{donor.country.name}
                  </span>
                  <span className="text-gray-500 font-mono text-[11px]">
                    {formatAmount(donor.amount)}
                  </span>
                </div>
                <div className="h-1 bg-gray-800/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-500"
                    style={{ width: `${(donor.amount / maxDonorAmount) * 100}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Top Recipients */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Top 10 Empfängerländer
          </h3>
          <div className="space-y-1.5">
            {topRecipients.map((recipient, i) => (
              <button
                key={recipient.country.code}
                onClick={() => onCountryClick(recipient.country.code)}
                className="w-full text-left group"
              >
                <div className="flex items-center justify-between text-xs mb-0.5">
                  <span className="text-gray-300 group-hover:text-orange-300 transition-colors">
                    <span className="text-gray-600 w-4 inline-block">{i + 1}.</span>
                    {' '}{recipient.country.name}
                  </span>
                  <span className="text-gray-500 font-mono text-[11px]">
                    {formatAmount(recipient.amount)}
                  </span>
                </div>
                <div className="h-1 bg-gray-800/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-600 to-orange-400 rounded-full transition-all duration-500"
                    style={{ width: `${(recipient.amount / maxRecipientAmount) * 100}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
