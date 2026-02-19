'use client';

export function Footer() {
  return (
    <footer className="relative z-20 bg-gray-950/80 backdrop-blur-md border-t border-gray-800/50 px-4 py-2 flex items-center justify-between text-xs text-gray-500">
      <div className="flex items-center gap-3">
        <span>Daten: OECD DAC 2014–2023 (vereinfacht)</span>
        <span className="text-gray-700">•</span>
        <span>Bilaterale ODA, Top 20 Geber, Top 40 Empfänger</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="text-gray-600">Built by</span>
        <a
          href="https://promptpeak.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-blue-400 transition-colors font-medium"
        >
          PromptPeak
        </a>
      </div>
    </footer>
  );
}
