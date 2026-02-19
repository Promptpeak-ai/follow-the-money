'use client';

import { useMemo } from 'react';
import { getCountryDetails, formatAmount, sectors } from '@/data/aid-data';

interface CountryDetailProps {
  countryCode: string;
  year: number;
  onClose: () => void;
}

export function CountryDetail({ countryCode, year, onClose }: CountryDetailProps) {
  const details = useMemo(() => getCountryDetails(countryCode, year), [countryCode, year]);

  if (!details) return null;

  const { country, isDonor, isRecipient, donorTotal, recipientTotal, topRecipients, topDonors, donorSectors, recipientSectors } = details;

  return (
    <div className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl shadow-2xl animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800/50">
        <div>
          <h3 className="text-lg font-bold text-white">{country.name}</h3>
          <div className="flex items-center gap-2 mt-0.5">
            {isDonor && (
              <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full border border-blue-500/30">
                Geberland
              </span>
            )}
            {isRecipient && (
              <span className="text-xs bg-orange-500/20 text-orange-300 px-2 py-0.5 rounded-full border border-orange-500/30">
                Empfängerland
              </span>
            )}
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 hover:bg-gray-800/50 rounded-lg transition-colors"
        >
          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Total volumes */}
        <div className="grid grid-cols-2 gap-3">
          {isDonor && (
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
              <div className="text-xs text-blue-300/70 uppercase tracking-wider">Gegeben</div>
              <div className="text-lg font-bold text-blue-300 mt-0.5">{formatAmount(donorTotal)}</div>
            </div>
          )}
          {isRecipient && (
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-3">
              <div className="text-xs text-orange-300/70 uppercase tracking-wider">Empfangen</div>
              <div className="text-lg font-bold text-orange-300 mt-0.5">{formatAmount(recipientTotal)}</div>
            </div>
          )}
        </div>

        {/* Top recipients (if donor) */}
        {isDonor && topRecipients.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Top Empfänger
            </h4>
            <div className="space-y-1.5">
              {topRecipients.map((r) => (
                <div key={r.country.code} className="flex items-center justify-between text-xs">
                  <span className="text-gray-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    {r.country.name}
                  </span>
                  <span className="text-gray-500 font-mono">{formatAmount(r.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Top donors (if recipient) */}
        {isRecipient && topDonors.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Top Geber
            </h4>
            <div className="space-y-1.5">
              {topDonors.map((d) => (
                <div key={d.country.code} className="flex items-center justify-between text-xs">
                  <span className="text-gray-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {d.country.name}
                  </span>
                  <span className="text-gray-500 font-mono">{formatAmount(d.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sectors breakdown */}
        {isDonor && donorSectors.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Sektoren (Geber)
            </h4>
            <div className="space-y-1">
              {donorSectors.slice(0, 5).map(({ sector: s, amount }) => (
                <div key={s.id} className="flex items-center gap-2">
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs mb-0.5">
                      <span className="text-gray-400 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                        {s.name}
                      </span>
                      <span className="text-gray-500 font-mono text-[11px]">{formatAmount(amount)}</span>
                    </div>
                    <div className="h-1 bg-gray-800/50 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(amount / donorSectors[0].amount) * 100}%`,
                          backgroundColor: s.color,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {isRecipient && recipientSectors.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Sektoren (Empfänger)
            </h4>
            <div className="space-y-1">
              {recipientSectors.slice(0, 5).map(({ sector: s, amount }) => (
                <div key={s.id} className="flex items-center gap-2">
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs mb-0.5">
                      <span className="text-gray-400 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                        {s.name}
                      </span>
                      <span className="text-gray-500 font-mono text-[11px]">{formatAmount(amount)}</span>
                    </div>
                    <div className="h-1 bg-gray-800/50 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(amount / recipientSectors[0].amount) * 100}%`,
                          backgroundColor: s.color,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
