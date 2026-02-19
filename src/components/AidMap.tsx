'use client';

import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { Map as MapGL } from 'react-map-gl/maplibre';
import DeckGL from '@deck.gl/react';
import { ArcLayer, ScatterplotLayer } from '@deck.gl/layers';
import { MapViewState } from '@deck.gl/core';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  getAggregatedFlows,
  countries,
  sectors,
  formatAmount,
  type AggregatedFlow,
  type Country,
} from '@/data/aid-data';

interface AidMapProps {
  year: number;
  sectorFilter: string | null;
  selectedCountry: string | null;
  onCountryClick: (countryCode: string | null) => void;
}

const INITIAL_VIEW_STATE: MapViewState = {
  longitude: 15,
  latitude: 20,
  zoom: 1.8,
  pitch: 20,
  bearing: 0,
};

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

// Color scheme
const DONOR_COLOR: [number, number, number] = [59, 130, 246]; // blue
const RECIPIENT_COLOR: [number, number, number] = [249, 115, 22]; // orange

function getSectorColor(sectorId: string): [number, number, number] {
  const sector = sectors.find(s => s.id === sectorId);
  if (!sector) return [107, 114, 128];
  const hex = sector.color;
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

export function AidMap({ year, sectorFilter, selectedCountry, onCountryClick }: AidMapProps) {
  const [viewState, setViewState] = useState<MapViewState>(INITIAL_VIEW_STATE);
  const [hoveredFlow, setHoveredFlow] = useState<AggregatedFlow | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [animationTime, setAnimationTime] = useState(0);
  const animationRef = useRef<number>(0);

  // Animation loop
  useEffect(() => {
    let running = true;
    const animate = () => {
      if (!running) return;
      setAnimationTime(t => (t + 1) % 1000);
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      running = false;
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const flows = useMemo(
    () => getAggregatedFlows(year, sectorFilter),
    [year, sectorFilter]
  );

  const maxFlowAmount = useMemo(
    () => Math.max(...flows.map(f => f.totalAmount), 1),
    [flows]
  );

  // Country points with aggregated data
  const countryPoints = useMemo(() => {
    const donorTotals = new globalThis.Map<string, number>();
    const recipientTotals = new globalThis.Map<string, number>();

    for (const flow of flows) {
      donorTotals.set(flow.donorCode, (donorTotals.get(flow.donorCode) || 0) + flow.totalAmount);
      recipientTotals.set(flow.recipientCode, (recipientTotals.get(flow.recipientCode) || 0) + flow.totalAmount);
    }

    return countries.map(country => {
      const donorAmount = donorTotals.get(country.code) || 0;
      const recipientAmount = recipientTotals.get(country.code) || 0;
      const totalAmount = donorAmount + recipientAmount;
      const isDonor = donorAmount > recipientAmount;

      return {
        ...country,
        donorAmount,
        recipientAmount,
        totalAmount,
        isDonor,
        position: [country.lng, country.lat] as [number, number],
      };
    }).filter(c => c.totalAmount > 0);
  }, [flows]);

  const filteredFlows = useMemo(() => {
    if (!selectedCountry) return flows;
    return flows.filter(
      f => f.donorCode === selectedCountry || f.recipientCode === selectedCountry
    );
  }, [flows, selectedCountry]);

  const handleHover = useCallback((info: { object?: AggregatedFlow; x?: number; y?: number }) => {
    if (info.object) {
      setHoveredFlow(info.object);
      setTooltipPos({ x: info.x || 0, y: info.y || 0 });
    } else {
      setHoveredFlow(null);
      setTooltipPos(null);
    }
  }, []);

  const layers = useMemo(() => {
    const arcPhase = (animationTime % 1000) / 1000;

    return [
      // Arc layer for aid flows
      new ArcLayer<AggregatedFlow>({
        id: 'aid-arcs',
        data: filteredFlows,
        getSourcePosition: (d: AggregatedFlow) => [d.donor.lng, d.donor.lat],
        getTargetPosition: (d: AggregatedFlow) => [d.recipient.lng, d.recipient.lat],
        getSourceColor: (d: AggregatedFlow) => {
          if (sectorFilter) {
            const color = getSectorColor(sectorFilter);
            return [...color, 200] as [number, number, number, number];
          }
          return [...DONOR_COLOR, 180] as [number, number, number, number];
        },
        getTargetColor: (d: AggregatedFlow) => {
          if (sectorFilter) {
            const color = getSectorColor(sectorFilter);
            return [...color, 120] as [number, number, number, number];
          }
          return [...RECIPIENT_COLOR, 160] as [number, number, number, number];
        },
        getWidth: (d: AggregatedFlow) => {
          const normalized = d.totalAmount / maxFlowAmount;
          return Math.max(0.5, normalized * 8);
        },
        getHeight: 0.4,
        greatCircle: true,
        widthMinPixels: 0.5,
        widthMaxPixels: 12,
        pickable: true,
        onHover: handleHover,
        getTilt: () => arcPhase * 0,
        updateTriggers: {
          getSourceColor: [sectorFilter],
          getTargetColor: [sectorFilter],
          getWidth: [maxFlowAmount],
        },
      }),

      // Donor/Recipient points
      new ScatterplotLayer({
        id: 'country-points',
        data: countryPoints,
        getPosition: (d: (typeof countryPoints)[0]) => d.position,
        getFillColor: (d: (typeof countryPoints)[0]) => {
          if (selectedCountry === d.code) return [255, 255, 255, 255];
          return d.isDonor
            ? [...DONOR_COLOR, 220] as [number, number, number, number]
            : [...RECIPIENT_COLOR, 220] as [number, number, number, number];
        },
        getRadius: (d: (typeof countryPoints)[0]) => {
          const base = Math.sqrt(d.totalAmount / 100) * 8000;
          return Math.max(20000, Math.min(base, 200000));
        },
        radiusMinPixels: 4,
        radiusMaxPixels: 25,
        stroked: true,
        getLineColor: (d: (typeof countryPoints)[0]) => {
          if (selectedCountry === d.code) return [255, 255, 255, 255];
          return d.isDonor
            ? [59, 130, 246, 255]
            : [249, 115, 22, 255];
        },
        lineWidthMinPixels: 1,
        pickable: true,
        onClick: (info: { object?: (typeof countryPoints)[0] }) => {
          if (info.object) {
            onCountryClick(
              selectedCountry === info.object.code ? null : info.object.code
            );
          }
        },
        onHover: (info: { object?: (typeof countryPoints)[0]; x?: number; y?: number }) => {
          if (info.object && !hoveredFlow) {
            // Don't override arc tooltip
          }
        },
        updateTriggers: {
          getFillColor: [selectedCountry],
          getLineColor: [selectedCountry],
        },
      }),

      // Glow effect for selected country
      ...(selectedCountry ? [new ScatterplotLayer({
        id: 'selected-glow',
        data: countryPoints.filter(c => c.code === selectedCountry),
        getPosition: (d: (typeof countryPoints)[0]) => d.position,
        getFillColor: [255, 255, 255, 40] as [number, number, number, number],
        getRadius: 300000,
        radiusMinPixels: 30,
        radiusMaxPixels: 50,
      })] : []),
    ];
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredFlows, countryPoints, maxFlowAmount, selectedCountry, sectorFilter, handleHover, animationTime]);

  return (
    <div className="w-full h-full relative">
      <DeckGL
        viewState={viewState}
        onViewStateChange={({ viewState: vs }) => setViewState(vs as MapViewState)}
        controller={true}
        layers={layers}
        getCursor={({ isHovering }: { isHovering: boolean }) => isHovering ? 'pointer' : 'grab'}
      >
        <MapGL
          mapStyle={MAP_STYLE}
          attributionControl={false}
        />
      </DeckGL>

      {/* Arc tooltip */}
      {hoveredFlow && tooltipPos && (
        <div
          className="absolute z-30 pointer-events-none animate-fade-in"
          style={{ left: tooltipPos.x + 15, top: tooltipPos.y - 10 }}
        >
          <div className="bg-gray-900/95 backdrop-blur-sm border border-gray-700/50 rounded-xl px-4 py-3 shadow-2xl max-w-xs">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="font-medium text-sm">{hoveredFlow.donor.name}</span>
              <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="font-medium text-sm">{hoveredFlow.recipient.name}</span>
            </div>
            <div className="text-lg font-bold text-white">
              {formatAmount(hoveredFlow.totalAmount)}
            </div>
            <div className="mt-1.5 space-y-0.5">
              {Object.entries(hoveredFlow.sectors)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 3)
                .map(([sectorId, amount]) => {
                  const sector = sectors.find(s => s.id === sectorId);
                  return (
                    <div key={sectorId} className="flex items-center justify-between text-xs text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: sector?.color }} />
                        {sector?.name}
                      </span>
                      <span>{formatAmount(amount)}</span>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-6 left-4 z-10 bg-gray-900/90 backdrop-blur-sm border border-gray-700/50 rounded-xl px-4 py-3">
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span>Geberländer</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span>Empfängerländer</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-0.5 bg-gradient-to-r from-blue-500 to-orange-500 rounded" />
            <span>Geldfluss</span>
          </div>
        </div>
      </div>
    </div>
  );
}
