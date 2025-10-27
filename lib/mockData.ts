export interface FarmData {
  id: string;
  name: string;
  location: string;
  area: number;
  soilType: string;
  irrigationType: string;
  cropType: string;
  variety: string;
  sowingDate: string;
  expectedHarvest: string;
  growthStage: string;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  date: string;
}

export interface YieldData {
  year: number;
  month: string;
  predicted: number;
  actual: number;
}

export interface SoilHealthData {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  ph: number;
  organicMatter: number;
  moisture: number;
}

export interface AdvisoryData {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
  date: string;
  completed: boolean;
}

export interface MarketData {
  crop: string;
  msp: number;
  marketPrice: number;
  trend: 'up' | 'down' | 'stable';
  date: string;
}

export const mockFarmData: FarmData = {
  id: '1',
  name: 'Green Valley Farm',
  location: 'Maharashtra, India',
  area: 10,
  soilType: 'Clay Loam',
  irrigationType: 'Drip Irrigation',
  cropType: 'Soybean',
  variety: 'JS 335',
  sowingDate: '2024-06-15',
  expectedHarvest: '2024-10-20',
  growthStage: 'Flowering',
};

export const mockWeatherForecast: WeatherData[] = [
  { temperature: 28, humidity: 65, rainfall: 0, windSpeed: 12, date: '2024-01-15' },
  { temperature: 30, humidity: 70, rainfall: 5, windSpeed: 15, date: '2024-01-16' },
  { temperature: 27, humidity: 75, rainfall: 15, windSpeed: 18, date: '2024-01-17' },
  { temperature: 26, humidity: 80, rainfall: 25, windSpeed: 20, date: '2024-01-18' },
  { temperature: 29, humidity: 68, rainfall: 2, windSpeed: 14, date: '2024-01-19' },
  { temperature: 31, humidity: 62, rainfall: 0, windSpeed: 10, date: '2024-01-20' },
  { temperature: 32, humidity: 60, rainfall: 0, windSpeed: 8, date: '2024-01-21' },
];

export const mockYieldData: YieldData[] = [
  { year: 2024, month: 'Jan', predicted: 1200, actual: 1150 },
  { year: 2024, month: 'Feb', predicted: 1250, actual: 1280 },
  { year: 2024, month: 'Mar', predicted: 1300, actual: 1320 },
  { year: 2024, month: 'Apr', predicted: 1350, actual: 1340 },
  { year: 2024, month: 'May', predicted: 1400, actual: 1420 },
  { year: 2024, month: 'Jun', predicted: 1450, actual: 1480 },
  { year: 2024, month: 'Jul', predicted: 1500, actual: 0 },
  { year: 2024, month: 'Aug', predicted: 1550, actual: 0 },
];

export const mockSoilHealth: SoilHealthData = {
  nitrogen: 75,
  phosphorus: 68,
  potassium: 82,
  ph: 6.5,
  organicMatter: 3.2,
  moisture: 65,
};

export const mockAdvisories: AdvisoryData[] = [
  {
    id: '1',
    title: 'Irrigation Advisory',
    description: 'Based on current soil moisture levels and weather forecast, irrigate your fields in the next 2 days. Apply 25-30mm of water.',
    priority: 'high',
    category: 'irrigation',
    date: '2024-01-15',
    completed: false,
  },
  {
    id: '2',
    title: 'Pest Alert: Aphid Infestation',
    description: 'High risk of aphid infestation detected in your region. Monitor your crops closely and apply neem oil solution if needed.',
    priority: 'high',
    category: 'pest_control',
    date: '2024-01-14',
    completed: false,
  },
  {
    id: '3',
    title: 'Fertilizer Application',
    description: 'Apply NPK fertilizer (19:19:19) @ 50 kg/acre at the current growth stage for optimal yield.',
    priority: 'medium',
    category: 'fertilization',
    date: '2024-01-13',
    completed: true,
  },
  {
    id: '4',
    title: 'Weather Alert',
    description: 'Heavy rainfall expected in 3-4 days. Ensure proper drainage in your fields to prevent waterlogging.',
    priority: 'high',
    category: 'weather',
    date: '2024-01-15',
    completed: false,
  },
];

export const mockMarketData: MarketData[] = [
  { crop: 'Soybean', msp: 4300, marketPrice: 4550, trend: 'up', date: '2024-01-15' },
  { crop: 'Groundnut', msp: 5850, marketPrice: 6100, trend: 'up', date: '2024-01-15' },
  { crop: 'Sunflower', msp: 6400, marketPrice: 6250, trend: 'down', date: '2024-01-15' },
  { crop: 'Mustard', msp: 5450, marketPrice: 5600, trend: 'stable', date: '2024-01-15' },
];

export const mockAlerts = [
  {
    id: '1',
    type: 'weather',
    message: 'Heavy rainfall expected in next 48 hours',
    severity: 'warning',
    date: '2024-01-15',
  },
  {
    id: '2',
    type: 'pest',
    message: 'Aphid activity detected in nearby fields',
    severity: 'alert',
    date: '2024-01-14',
  },
  {
    id: '3',
    type: 'price',
    message: 'Soybean prices increased by 5% in local market',
    severity: 'info',
    date: '2024-01-15',
  },
];

export const getYieldGapData = () => {
  return {
    yourPotential: 1850,
    regionalAverage: 1250,
    nationalAverage: 950,
    globalBenchmark: 2800,
  };
};

export const getProductivityFactors = () => {
  return [
    { name: 'Soil Quality', score: 78, max: 100 },
    { name: 'Water Availability', score: 65, max: 100 },
    { name: 'Seed Quality', score: 85, max: 100 },
    { name: 'Pest Pressure', score: 45, max: 100 },
    { name: 'Weather Conditions', score: 70, max: 100 },
  ];
};

export const getScenarioAnalysis = () => {
  return [
    { scenario: 'Optimistic', yield: 2100, probability: 30 },
    { scenario: 'Realistic', yield: 1850, probability: 50 },
    { scenario: 'Pessimistic', yield: 1400, probability: 20 },
  ];
};

export const getNearbyMarkets = () => {
  return [
    { name: 'Pune APMC', distance: 45, bestPrice: 4650, crop: 'Soybean' },
    { name: 'Nashik Mandi', distance: 78, bestPrice: 4550, crop: 'Soybean' },
    { name: 'Ahmednagar Market', distance: 32, bestPrice: 4580, crop: 'Soybean' },
  ];
};

export const getSatelliteData = () => {
  return {
    ndvi: 0.72,
    health: 'Healthy',
    stressAreas: 12,
    lastUpdated: '2024-01-14',
  };
};

export const getHistoricalYield = () => {
  return [
    { year: 2020, yield: 1100 },
    { year: 2021, yield: 1250 },
    { year: 2022, yield: 1400 },
    { year: 2023, yield: 1650 },
    { year: 2024, yield: 1850 },
  ];
};
