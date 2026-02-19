'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { CountryDetail } from '@/components/CountryDetail';
import { Footer } from '@/components/Footer';
import { MobilePanel } from '@/components/MobilePanel';

const AidMap = dynamic(() => import('@/components/AidMap').then(m => ({ default: m.AidMap })), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-950">
      <div className="text-center">
        <div className="w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-400 text-sm">Karte wird geladen...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  const [year, setYear] = useState(2023);
  const [sectorFilter, setSectorFilter] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileTab, setMobileTab] = useState<'map' | 'filters' | 'rankings'>('map');

  const handleCountryClick = useCallback((countryCode: string | null) => {
    setSelectedCountry(countryCode);
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <Header year={year} />

      <div className="flex-1 flex relative overflow-hidden">
        {/* Desktop sidebar */}
        <div className={`hidden lg:block transition-all duration-300 ${sidebarOpen ? 'w-80' : 'w-0'} flex-shrink-0`}>
          {sidebarOpen && (
            <Sidebar
              year={year}
              onYearChange={setYear}
              sectorFilter={sectorFilter}
              onSectorFilterChange={setSectorFilter}
              onCountryClick={handleCountryClick}
            />
          )}
        </div>

        {/* Toggle sidebar button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-gray-900/90 backdrop-blur-sm border border-gray-700/50 rounded-r-lg px-1.5 py-4 hover:bg-gray-800 transition-colors"
          style={{ left: sidebarOpen ? '320px' : '0' }}
        >
          <svg
            className={`w-4 h-4 text-gray-400 transition-transform ${sidebarOpen ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Map */}
        <div className="flex-1 relative">
          <AidMap
            year={year}
            sectorFilter={sectorFilter}
            selectedCountry={selectedCountry}
            onCountryClick={handleCountryClick}
          />
        </div>

        {/* Country detail panel */}
        {selectedCountry && (
          <div className="absolute right-4 top-4 z-10 w-80 max-h-[calc(100vh-12rem)] overflow-y-auto">
            <CountryDetail
              countryCode={selectedCountry}
              year={year}
              onClose={() => setSelectedCountry(null)}
            />
          </div>
        )}
      </div>

      {/* Mobile bottom panel */}
      <div className="lg:hidden">
        <MobilePanel
          year={year}
          onYearChange={setYear}
          sectorFilter={sectorFilter}
          onSectorFilterChange={setSectorFilter}
          onCountryClick={handleCountryClick}
          activeTab={mobileTab}
          onTabChange={setMobileTab}
        />
      </div>

      <Footer />
    </div>
  );
}
