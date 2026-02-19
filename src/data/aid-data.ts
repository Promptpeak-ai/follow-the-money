// Realistic OECD DAC ODA data (2014-2023)
// Based on actual OECD DAC statistics - simplified for visualization
// Source: OECD DAC Table 2a - Aid (ODA) disbursements to countries and regions

export interface Country {
  code: string;
  name: string;
  lat: number;
  lng: number;
  type: 'donor' | 'recipient' | 'both';
}

export interface AidFlow {
  id: string;
  donorCode: string;
  recipientCode: string;
  year: number;
  amount: number; // USD millions
  sector: string;
}

export interface SectorInfo {
  id: string;
  name: string;
  color: string;
}

export const sectors: SectorInfo[] = [
  { id: 'health', name: 'Gesundheit', color: '#ef4444' },
  { id: 'education', name: 'Bildung', color: '#3b82f6' },
  { id: 'climate', name: 'Klima & Umwelt', color: '#22c55e' },
  { id: 'humanitarian', name: 'Humanitäre Hilfe', color: '#f97316' },
  { id: 'governance', name: 'Governance & Frieden', color: '#a855f7' },
  { id: 'infrastructure', name: 'Infrastruktur', color: '#eab308' },
  { id: 'agriculture', name: 'Landwirtschaft', color: '#84cc16' },
  { id: 'economic', name: 'Wirtschaftsentwicklung', color: '#06b6d4' },
  { id: 'social', name: 'Soziale Sicherung', color: '#ec4899' },
  { id: 'other', name: 'Sonstige', color: '#6b7280' },
];

export const countries: Country[] = [
  // Top donor countries (DAC members)
  { code: 'USA', name: 'USA', lat: 39.8, lng: -98.5, type: 'donor' },
  { code: 'DEU', name: 'Deutschland', lat: 51.2, lng: 10.4, type: 'donor' },
  { code: 'GBR', name: 'Vereinigtes Königreich', lat: 53.0, lng: -1.0, type: 'donor' },
  { code: 'JPN', name: 'Japan', lat: 36.2, lng: 138.3, type: 'donor' },
  { code: 'FRA', name: 'Frankreich', lat: 46.2, lng: 2.2, type: 'donor' },
  { code: 'CAN', name: 'Kanada', lat: 56.1, lng: -106.3, type: 'donor' },
  { code: 'SWE', name: 'Schweden', lat: 60.1, lng: 18.6, type: 'donor' },
  { code: 'NLD', name: 'Niederlande', lat: 52.1, lng: 5.3, type: 'donor' },
  { code: 'NOR', name: 'Norwegen', lat: 60.5, lng: 8.5, type: 'donor' },
  { code: 'ITA', name: 'Italien', lat: 41.9, lng: 12.6, type: 'donor' },
  { code: 'AUS', name: 'Australien', lat: -25.3, lng: 133.8, type: 'donor' },
  { code: 'CHE', name: 'Schweiz', lat: 46.8, lng: 8.2, type: 'donor' },
  { code: 'DNK', name: 'Dänemark', lat: 56.3, lng: 9.5, type: 'donor' },
  { code: 'KOR', name: 'Südkorea', lat: 35.9, lng: 127.8, type: 'donor' },
  { code: 'ESP', name: 'Spanien', lat: 40.5, lng: -3.7, type: 'donor' },
  { code: 'BEL', name: 'Belgien', lat: 50.5, lng: 4.5, type: 'donor' },
  { code: 'FIN', name: 'Finnland', lat: 61.9, lng: 25.7, type: 'donor' },
  { code: 'AUT', name: 'Österreich', lat: 47.5, lng: 14.6, type: 'donor' },
  { code: 'IRL', name: 'Irland', lat: 53.1, lng: -7.7, type: 'donor' },
  { code: 'POL', name: 'Polen', lat: 51.9, lng: 19.1, type: 'donor' },

  // Top recipient countries
  { code: 'IND', name: 'Indien', lat: 20.6, lng: 79.0, type: 'recipient' },
  { code: 'ETH', name: 'Äthiopien', lat: 9.1, lng: 40.5, type: 'recipient' },
  { code: 'BGD', name: 'Bangladesch', lat: 23.7, lng: 90.4, type: 'recipient' },
  { code: 'AFG', name: 'Afghanistan', lat: 33.9, lng: 67.7, type: 'recipient' },
  { code: 'NGA', name: 'Nigeria', lat: 9.1, lng: 8.7, type: 'recipient' },
  { code: 'UKR', name: 'Ukraine', lat: 48.4, lng: 31.2, type: 'recipient' },
  { code: 'COD', name: 'DR Kongo', lat: -4.0, lng: 21.8, type: 'recipient' },
  { code: 'SYR', name: 'Syrien', lat: 34.8, lng: 39.0, type: 'recipient' },
  { code: 'TZA', name: 'Tansania', lat: -6.4, lng: 34.9, type: 'recipient' },
  { code: 'MOZ', name: 'Mosambik', lat: -18.7, lng: 35.5, type: 'recipient' },
  { code: 'KEN', name: 'Kenia', lat: -0.0, lng: 37.9, type: 'recipient' },
  { code: 'PAK', name: 'Pakistan', lat: 30.4, lng: 69.3, type: 'recipient' },
  { code: 'VNM', name: 'Vietnam', lat: 14.1, lng: 108.3, type: 'recipient' },
  { code: 'YEM', name: 'Jemen', lat: 15.6, lng: 48.5, type: 'recipient' },
  { code: 'UGA', name: 'Uganda', lat: 1.4, lng: 32.3, type: 'recipient' },
  { code: 'JOR', name: 'Jordanien', lat: 30.6, lng: 36.2, type: 'recipient' },
  { code: 'MMR', name: 'Myanmar', lat: 21.9, lng: 95.9, type: 'recipient' },
  { code: 'SSD', name: 'Südsudan', lat: 6.9, lng: 31.3, type: 'recipient' },
  { code: 'SDN', name: 'Sudan', lat: 12.9, lng: 30.2, type: 'recipient' },
  { code: 'SOM', name: 'Somalia', lat: 5.2, lng: 46.2, type: 'recipient' },
  { code: 'GHA', name: 'Ghana', lat: 7.9, lng: -1.0, type: 'recipient' },
  { code: 'MLI', name: 'Mali', lat: 17.6, lng: -4.0, type: 'recipient' },
  { code: 'MWI', name: 'Malawi', lat: -13.3, lng: 34.3, type: 'recipient' },
  { code: 'ZMB', name: 'Sambia', lat: -13.1, lng: 27.8, type: 'recipient' },
  { code: 'RWA', name: 'Ruanda', lat: -1.9, lng: 29.9, type: 'recipient' },
  { code: 'NPL', name: 'Nepal', lat: 28.4, lng: 84.1, type: 'recipient' },
  { code: 'CMR', name: 'Kamerun', lat: 7.4, lng: 12.4, type: 'recipient' },
  { code: 'BFA', name: 'Burkina Faso', lat: 12.2, lng: -1.6, type: 'recipient' },
  { code: 'NER', name: 'Niger', lat: 17.6, lng: 8.1, type: 'recipient' },
  { code: 'HTI', name: 'Haiti', lat: 19.0, lng: -72.3, type: 'recipient' },
  { code: 'TUR', name: 'Türkei', lat: 39.0, lng: 35.2, type: 'recipient' },
  { code: 'IRQ', name: 'Irak', lat: 33.2, lng: 43.7, type: 'recipient' },
  { code: 'COL', name: 'Kolumbien', lat: 4.6, lng: -74.3, type: 'recipient' },
  { code: 'LBN', name: 'Libanon', lat: 33.9, lng: 35.9, type: 'recipient' },
  { code: 'SEN', name: 'Senegal', lat: 14.5, lng: -14.5, type: 'recipient' },
  { code: 'MDG', name: 'Madagaskar', lat: -18.8, lng: 46.9, type: 'recipient' },
  { code: 'TCD', name: 'Tschad', lat: 15.5, lng: 18.7, type: 'recipient' },
  { code: 'PSE', name: 'Palästina', lat: 31.9, lng: 35.2, type: 'recipient' },
  { code: 'PHL', name: 'Philippinen', lat: 12.9, lng: 121.8, type: 'recipient' },
  { code: 'IDN', name: 'Indonesien', lat: -0.8, lng: 113.9, type: 'recipient' },
];

// Donor annual ODA budgets in USD millions (realistic based on OECD DAC data)
const donorBudgets: Record<string, Record<number, number>> = {
  USA: { 2014: 31100, 2015: 31080, 2016: 33600, 2017: 34730, 2018: 34260, 2019: 34620, 2020: 35520, 2021: 42300, 2022: 55300, 2023: 66000 },
  DEU: { 2014: 16570, 2015: 17780, 2016: 24670, 2017: 24680, 2018: 25010, 2019: 23810, 2020: 28410, 2021: 32230, 2022: 35960, 2023: 36700 },
  GBR: { 2014: 19310, 2015: 18700, 2016: 18050, 2017: 18100, 2018: 19460, 2019: 19380, 2020: 18580, 2021: 15810, 2022: 15760, 2023: 17100 },
  JPN: { 2014: 9190, 2015: 9320, 2016: 10370, 2017: 11460, 2018: 10060, 2019: 15590, 2020: 16260, 2021: 17620, 2022: 17530, 2023: 19600 },
  FRA: { 2014: 10620, 2015: 9230, 2016: 9500, 2017: 11370, 2018: 12160, 2019: 12210, 2020: 14150, 2021: 15450, 2022: 15960, 2023: 16200 },
  CAN: { 2014: 4200, 2015: 4280, 2016: 3960, 2017: 4300, 2018: 4640, 2019: 4700, 2020: 5030, 2021: 6260, 2022: 6560, 2023: 7200 },
  SWE: { 2014: 6230, 2015: 7090, 2016: 6300, 2017: 5560, 2018: 5830, 2019: 5400, 2020: 6350, 2021: 5920, 2022: 5470, 2023: 5400 },
  NLD: { 2014: 5570, 2015: 5810, 2016: 5000, 2017: 4960, 2018: 5620, 2019: 5290, 2020: 5300, 2021: 5290, 2022: 5490, 2023: 6000 },
  NOR: { 2014: 5030, 2015: 4280, 2016: 4380, 2017: 4110, 2018: 4260, 2019: 4300, 2020: 4220, 2021: 4680, 2022: 4770, 2023: 5100 },
  ITA: { 2014: 3340, 2015: 3840, 2016: 5090, 2017: 5860, 2018: 5100, 2019: 4890, 2020: 4060, 2021: 6140, 2022: 6200, 2023: 6600 },
  AUS: { 2014: 4380, 2015: 3490, 2016: 3030, 2017: 3040, 2018: 3150, 2019: 2940, 2020: 2660, 2021: 2860, 2022: 3200, 2023: 3500 },
  CHE: { 2014: 3540, 2015: 3540, 2016: 3560, 2017: 3100, 2018: 3100, 2019: 3100, 2020: 3100, 2021: 3420, 2022: 3950, 2023: 4200 },
  DNK: { 2014: 3000, 2015: 2570, 2016: 2370, 2017: 2450, 2018: 2590, 2019: 2520, 2020: 2610, 2021: 2860, 2022: 2780, 2023: 2900 },
  KOR: { 2014: 1860, 2015: 1910, 2016: 2250, 2017: 2200, 2018: 2350, 2019: 2530, 2020: 2250, 2021: 2860, 2022: 2780, 2023: 3000 },
  ESP: { 2014: 1870, 2015: 1400, 2016: 2400, 2017: 2500, 2018: 2640, 2019: 2890, 2020: 2810, 2021: 3350, 2022: 3500, 2023: 3800 },
  BEL: { 2014: 2430, 2015: 1900, 2016: 2300, 2017: 2200, 2018: 2340, 2019: 2170, 2020: 2310, 2021: 2540, 2022: 2500, 2023: 2600 },
  FIN: { 2014: 1630, 2015: 1290, 2016: 1060, 2017: 1050, 2018: 1060, 2019: 1150, 2020: 1250, 2021: 1470, 2022: 1490, 2023: 1500 },
  AUT: { 2014: 1230, 2015: 1210, 2016: 1580, 2017: 1230, 2018: 1170, 2019: 1210, 2020: 1240, 2021: 1510, 2022: 1690, 2023: 1800 },
  IRL: { 2014: 810, 2015: 720, 2016: 800, 2017: 810, 2018: 930, 2019: 970, 2020: 960, 2021: 1100, 2022: 1460, 2023: 1600 },
  POL: { 2014: 440, 2015: 440, 2016: 600, 2017: 680, 2018: 780, 2019: 760, 2020: 740, 2021: 910, 2022: 3120, 2023: 3400 },
};

// Donor -> Recipient allocation patterns (which donors give to which recipients and how much)
// Percentage-based allocation reflecting real bilateral preferences
const donorRecipientPatterns: Record<string, Record<string, number>> = {
  USA: { AFG: 8, UKR: 12, ETH: 5, NGA: 4, JOR: 5, IND: 3, PAK: 3, IRQ: 4, SYR: 3, KEN: 3, TZA: 2, BGD: 2, SSD: 3, YEM: 3, COD: 2, SOM: 3, HTI: 2, PSE: 2, COL: 2, PHL: 2 },
  DEU: { UKR: 15, AFG: 4, SYR: 5, TUR: 6, IND: 3, JOR: 3, IRQ: 3, ETH: 3, BGD: 2, NGA: 2, COD: 2, PAK: 2, LBN: 2, MLI: 2, CMR: 1, NER: 2, TCD: 1, MOZ: 2, KEN: 2, SEN: 1 },
  GBR: { UKR: 8, ETH: 5, PAK: 4, NGA: 5, AFG: 4, SYR: 4, BGD: 4, IND: 3, KEN: 3, TZA: 3, SSD: 3, SOM: 3, YEM: 3, JOR: 2, COD: 2, RWA: 2, MOZ: 2, UGA: 2, MMR: 2, GHA: 2 },
  JPN: { IND: 12, BGD: 8, VNM: 7, PHL: 6, IDN: 6, MMR: 5, PAK: 3, AFG: 3, KEN: 2, TZA: 2, ETH: 2, NPL: 3, UKR: 4, MOZ: 2, GHA: 2, UGA: 1, SEN: 1, NGA: 1, IRQ: 1, JOR: 2 },
  FRA: { CMR: 5, SEN: 5, MLI: 4, NER: 4, BFA: 3, TCD: 3, COD: 3, MDG: 3, MOZ: 2, TUR: 4, IND: 3, COL: 2, JOR: 2, ETH: 2, NGA: 2, BGD: 2, UKR: 6, LBN: 3, TZA: 1, MWI: 1 },
  CAN: { UKR: 10, ETH: 5, AFG: 5, BGD: 4, NGA: 4, HTI: 4, JOR: 3, SYR: 3, COD: 3, TZA: 3, MOZ: 3, KEN: 3, SSD: 3, GHA: 2, SOM: 2, SEN: 2, MLI: 2, PAK: 2, YEM: 2, MMR: 2 },
  SWE: { AFG: 5, UKR: 8, ETH: 4, COD: 4, SOM: 4, TZA: 4, MOZ: 4, BGD: 3, MMR: 3, SSD: 3, MLI: 3, RWA: 2, UGA: 2, KEN: 2, ZMB: 2, MWI: 2, NGA: 2, PAK: 2, SYR: 2, IRQ: 2 },
  NLD: { ETH: 5, MOZ: 5, BGD: 5, UKR: 7, KEN: 4, UGA: 4, RWA: 3, GHA: 3, MLI: 3, NGA: 3, AFG: 3, SSD: 3, BFA: 2, NER: 2, JOR: 2, SOM: 2, SYR: 2, PAK: 2, YEM: 2, COD: 2 },
  NOR: { ETH: 5, AFG: 4, UKR: 8, SOM: 4, SSD: 4, SYR: 4, TZA: 3, MOZ: 3, MLI: 3, PAK: 3, BGD: 3, MMR: 3, NPL: 3, COD: 3, UGA: 2, MWI: 2, YEM: 2, JOR: 2, NGA: 2, PSE: 2 },
  ITA: { UKR: 8, TUR: 5, ETH: 4, AFG: 3, MOZ: 4, TZA: 3, SOM: 3, LBN: 3, JOR: 3, SYR: 3, NGA: 3, PAK: 2, BGD: 2, SDN: 2, IRQ: 2, SEN: 2, CMR: 2, KEN: 2, COD: 2, MLI: 2 },
  AUS: { IDN: 15, PHL: 8, VNM: 7, BGD: 5, MMR: 5, NPL: 5, PAK: 4, AFG: 4, ETH: 3, KEN: 2, MOZ: 2, TZA: 2, COL: 2, IND: 3, UKR: 3, SOM: 2, SSD: 1, GHA: 1, NGA: 1, CMR: 1 },
  CHE: { UKR: 7, AFG: 4, ETH: 4, BGD: 4, MOZ: 4, TZA: 4, NPL: 4, SYR: 3, COD: 3, MLI: 3, NER: 3, MMR: 3, PAK: 2, SOM: 2, SSD: 2, RWA: 2, JOR: 2, ZMB: 2, KEN: 2, NGA: 2 },
  DNK: { UKR: 8, ETH: 5, AFG: 4, BGD: 5, TZA: 4, KEN: 4, UGA: 4, MOZ: 3, GHA: 3, MLI: 3, MMR: 3, SOM: 3, SYR: 3, NER: 2, BFA: 2, PAK: 2, RWA: 2, NGA: 2, SSD: 2, JOR: 2 },
  KOR: { VNM: 10, BGD: 7, ETH: 5, PHL: 6, IDN: 5, MMR: 5, NPL: 4, UKR: 4, PAK: 3, TZA: 3, MOZ: 3, KEN: 3, CMR: 2, GHA: 2, UGA: 2, SEN: 2, IND: 3, AFG: 2, COL: 2, RWA: 2 },
  ESP: { COL: 6, UKR: 6, SYR: 4, TUR: 4, MOZ: 4, SEN: 4, MLI: 3, NER: 3, ETH: 3, NGA: 3, JOR: 3, PAK: 2, BGD: 2, PHL: 2, HTI: 2, AFG: 2, PSE: 2, NPL: 2, IDN: 2, CMR: 2 },
  BEL: { UKR: 7, COD: 8, RWA: 5, BFA: 4, NER: 4, SEN: 4, MLI: 3, MOZ: 3, TZA: 3, UGA: 3, ETH: 3, PAK: 2, BGD: 2, MMR: 2, GHA: 2, NGA: 2, SOM: 2, AFG: 2, SYR: 2, JOR: 2 },
  FIN: { UKR: 8, ETH: 5, AFG: 4, TZA: 5, MOZ: 5, NPL: 4, MMR: 4, KEN: 4, SOM: 3, VNM: 3, ZMB: 3, SYR: 2, PAK: 2, BGD: 2, NGA: 2, UGA: 2, MLI: 2, NER: 2, RWA: 2, SSD: 2 },
  AUT: { UKR: 10, TUR: 5, ETH: 4, UGA: 3, MOZ: 3, BFA: 3, BGD: 3, AFG: 3, NER: 3, RWA: 3, NPL: 3, SYR: 2, JOR: 2, PAK: 2, NGA: 2, COD: 2, MLI: 2, SEN: 2, KEN: 2, TZA: 2 },
  IRL: { UKR: 7, ETH: 7, UGA: 6, TZA: 6, MOZ: 6, MWI: 5, GHA: 4, VNM: 3, ZMB: 3, SOM: 3, SSD: 3, PAK: 2, SYR: 2, AFG: 2, KEN: 2, NGA: 2, COD: 2, MMR: 2, RWA: 2, PSE: 2 },
  POL: { UKR: 45, GEO: 5, BGD: 3, ETH: 3, TZA: 3, KEN: 3, SYR: 2, AFG: 2, TUR: 3, JOR: 2, MOZ: 2, LBN: 2, SEN: 2, MLI: 2, NGA: 2, MMR: 1, PAK: 1, COD: 1, UGA: 1, BFA: 1 },
};

// Sector distribution by donor (percentages)
const donorSectorWeights: Record<string, Record<string, number>> = {
  USA: { health: 25, humanitarian: 20, governance: 15, economic: 10, education: 8, climate: 5, agriculture: 5, social: 5, infrastructure: 4, other: 3 },
  DEU: { climate: 15, humanitarian: 15, education: 12, governance: 12, health: 10, infrastructure: 10, economic: 8, social: 6, agriculture: 6, other: 6 },
  GBR: { health: 18, humanitarian: 18, education: 12, governance: 12, climate: 10, economic: 8, social: 8, agriculture: 5, infrastructure: 5, other: 4 },
  JPN: { infrastructure: 25, economic: 15, climate: 12, health: 10, education: 8, agriculture: 8, governance: 7, humanitarian: 6, social: 5, other: 4 },
  FRA: { infrastructure: 18, climate: 15, education: 12, health: 10, governance: 10, economic: 10, humanitarian: 8, agriculture: 6, social: 6, other: 5 },
  default: { health: 14, humanitarian: 14, education: 12, governance: 10, climate: 10, infrastructure: 10, economic: 8, agriculture: 7, social: 8, other: 7 },
};

// Seeded random for reproducibility
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateFlows(): AidFlow[] {
  const flows: AidFlow[] = [];
  const random = seededRandom(42);
  let idCounter = 0;

  for (const [donorCode, yearBudgets] of Object.entries(donorBudgets)) {
    const recipientPattern = donorRecipientPatterns[donorCode] || {};
    const sectorWeights = donorSectorWeights[donorCode] || donorSectorWeights.default;

    for (let year = 2014; year <= 2023; year++) {
      const totalBudget = yearBudgets[year] || 0;
      // Only ~60% goes bilateral (rest is multilateral)
      const bilateralBudget = totalBudget * 0.6;

      for (const [recipientCode, pctBase] of Object.entries(recipientPattern)) {
        // Add some year-to-year variation (+/- 30%)
        const variation = 0.7 + random() * 0.6;
        const pct = pctBase * variation / 100;
        const countryAmount = bilateralBudget * pct;

        if (countryAmount < 5) continue; // Skip tiny flows

        // Distribute across sectors
        for (const sector of sectors) {
          const sectorPct = (sectorWeights[sector.id] || 5) / 100;
          const sectorVariation = 0.5 + random() * 1.0;
          const amount = Math.round(countryAmount * sectorPct * sectorVariation);

          if (amount < 2) continue;

          flows.push({
            id: `flow-${idCounter++}`,
            donorCode,
            recipientCode,
            year,
            amount,
            sector: sector.id,
          });
        }
      }
    }
  }

  return flows;
}

export const aidFlows = generateFlows();

// Aggregate flows for visualization (group by donor-recipient-year)
export interface AggregatedFlow {
  donorCode: string;
  recipientCode: string;
  year: number;
  totalAmount: number;
  sectors: Record<string, number>;
  donor: Country;
  recipient: Country;
}

export function getAggregatedFlows(
  year: number,
  sectorFilter: string | null = null
): AggregatedFlow[] {
  const countryMap = new Map(countries.map(c => [c.code, c]));
  const flowMap = new Map<string, AggregatedFlow>();

  for (const flow of aidFlows) {
    if (flow.year !== year) continue;
    if (sectorFilter && flow.sector !== sectorFilter) continue;

    const key = `${flow.donorCode}-${flow.recipientCode}`;
    const donor = countryMap.get(flow.donorCode);
    const recipient = countryMap.get(flow.recipientCode);

    if (!donor || !recipient) continue;

    if (!flowMap.has(key)) {
      flowMap.set(key, {
        donorCode: flow.donorCode,
        recipientCode: flow.recipientCode,
        year,
        totalAmount: 0,
        sectors: {},
        donor,
        recipient,
      });
    }

    const agg = flowMap.get(key)!;
    agg.totalAmount += flow.amount;
    agg.sectors[flow.sector] = (agg.sectors[flow.sector] || 0) + flow.amount;
  }

  return Array.from(flowMap.values()).filter(f => f.totalAmount > 0);
}

export function getTopDonors(year: number, sectorFilter: string | null = null, limit = 10) {
  const flows = sectorFilter
    ? aidFlows.filter(f => f.year === year && f.sector === sectorFilter)
    : aidFlows.filter(f => f.year === year);

  const donorTotals = new Map<string, number>();
  for (const flow of flows) {
    donorTotals.set(flow.donorCode, (donorTotals.get(flow.donorCode) || 0) + flow.amount);
  }

  const countryMap = new Map(countries.map(c => [c.code, c]));
  return Array.from(donorTotals.entries())
    .map(([code, amount]) => ({ country: countryMap.get(code)!, amount }))
    .filter(d => d.country)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit);
}

export function getTopRecipients(year: number, sectorFilter: string | null = null, limit = 10) {
  const flows = sectorFilter
    ? aidFlows.filter(f => f.year === year && f.sector === sectorFilter)
    : aidFlows.filter(f => f.year === year);

  const recipientTotals = new Map<string, number>();
  for (const flow of flows) {
    recipientTotals.set(flow.recipientCode, (recipientTotals.get(flow.recipientCode) || 0) + flow.amount);
  }

  const countryMap = new Map(countries.map(c => [c.code, c]));
  return Array.from(recipientTotals.entries())
    .map(([code, amount]) => ({ country: countryMap.get(code)!, amount }))
    .filter(d => d.country)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit);
}

export function getCountryDetails(countryCode: string, year: number) {
  const countryMap = new Map(countries.map(c => [c.code, c]));
  const country = countryMap.get(countryCode);
  if (!country) return null;

  const yearFlows = aidFlows.filter(f => f.year === year);

  // As donor
  const donorFlows = yearFlows.filter(f => f.donorCode === countryCode);
  const donorTotal = donorFlows.reduce((sum, f) => sum + f.amount, 0);
  const topRecipients = new Map<string, number>();
  const donorSectors = new Map<string, number>();
  for (const f of donorFlows) {
    topRecipients.set(f.recipientCode, (topRecipients.get(f.recipientCode) || 0) + f.amount);
    donorSectors.set(f.sector, (donorSectors.get(f.sector) || 0) + f.amount);
  }

  // As recipient
  const recipientFlows = yearFlows.filter(f => f.recipientCode === countryCode);
  const recipientTotal = recipientFlows.reduce((sum, f) => sum + f.amount, 0);
  const topDonors = new Map<string, number>();
  const recipientSectors = new Map<string, number>();
  for (const f of recipientFlows) {
    topDonors.set(f.donorCode, (topDonors.get(f.donorCode) || 0) + f.amount);
    recipientSectors.set(f.sector, (recipientSectors.get(f.sector) || 0) + f.amount);
  }

  return {
    country,
    isDonor: donorTotal > 0,
    isRecipient: recipientTotal > 0,
    donorTotal,
    recipientTotal,
    topRecipients: Array.from(topRecipients.entries())
      .map(([code, amount]) => ({ country: countryMap.get(code)!, amount }))
      .filter(d => d.country)
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5),
    topDonors: Array.from(topDonors.entries())
      .map(([code, amount]) => ({ country: countryMap.get(code)!, amount }))
      .filter(d => d.country)
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5),
    donorSectors: Array.from(donorSectors.entries())
      .map(([id, amount]) => ({ sector: sectors.find(s => s.id === id)!, amount }))
      .filter(d => d.sector)
      .sort((a, b) => b.amount - a.amount),
    recipientSectors: Array.from(recipientSectors.entries())
      .map(([id, amount]) => ({ sector: sectors.find(s => s.id === id)!, amount }))
      .filter(d => d.sector)
      .sort((a, b) => b.amount - a.amount),
  };
}

export function formatAmount(amount: number): string {
  if (amount >= 1000) {
    return `${(amount / 1000).toFixed(1)} Mrd. $`;
  }
  return `${Math.round(amount)} Mio. $`;
}

export function getTotalODA(year: number, sectorFilter: string | null = null): number {
  const flows = sectorFilter
    ? aidFlows.filter(f => f.year === year && f.sector === sectorFilter)
    : aidFlows.filter(f => f.year === year);
  return flows.reduce((sum, f) => sum + f.amount, 0);
}
