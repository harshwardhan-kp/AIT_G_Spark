'use client';

import { useState, useEffect } from 'react';
import {
  TrendingUp,
  Cloud,
  Droplets,
  Sprout,
  AlertTriangle,
  DollarSign,
  BarChart3,
  Settings,
  Home,
  Navigation,
  Bell,
  Sun,
  CloudRain,
  Wind,
  Activity,
  Target,
  Award,
  Calendar,
  MapPin,
  ChevronRight,
} from 'lucide-react';
import {
  mockFarmData,
  mockWeatherForecast,
  mockYieldData,
  mockSoilHealth,
  mockAdvisories,
  mockMarketData,
  mockAlerts,
  getYieldGapData,
  getSatelliteData,
} from '@/lib/mockData';

export default function Dashboard() {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const translations = {
    en: {
      dashboard: 'Dashboard',
      welcome: 'Welcome back',
      farmOverview: 'Farm Overview',
      totalArea: 'Total Farm Area',
      currentCrop: 'Current Crop',
      soilHealth: 'Soil Health',
      yieldForecast: 'Yield Forecast',
      quickActions: 'Quick Actions',
      viewWeather: 'View Weather',
      checkSoil: 'Check Soil',
      getAdvisory: 'Get Advisory',
      marketPrices: 'Market Prices',
      recentAlerts: 'Recent Alerts',
      performance: 'Performance Metrics',
      yieldTrend: 'Yield Trend',
      currentSeason: 'Current Season',
      expectedYield: 'Expected Yield',
      excellent: 'Excellent',
      good: 'Good',
      needsAttention: 'Needs Attention',
      viewDetails: 'View Details',
      acres: 'acres',
      kgPerHa: 'kg/ha',
    },
    hi: {
      dashboard: 'डैशबोर्ड',
      welcome: 'स्वागत है',
      farmOverview: 'खेत अवलोकन',
      totalArea: 'कुल खेत क्षेत्र',
      currentCrop: 'वर्तमान फसल',
      soilHealth: 'मिट्टी स्वास्थ्य',
      yieldForecast: 'उपज पूर्वानुमान',
      quickActions: 'त्वरित क्रियाएं',
      viewWeather: 'मौसम देखें',
      checkSoil: 'मिट्टी जांचें',
      getAdvisory: 'सलाह प्राप्त करें',
      marketPrices: 'बाजार मूल्य',
      recentAlerts: 'हाल की चेतावनियां',
      performance: 'प्रदर्शन मेट्रिक्स',
      yieldTrend: 'उपज प्रवृत्ति',
      currentSeason: 'वर्तमान सीजन',
      expectedYield: 'अपेक्षित उपज',
      excellent: 'उत्कृष्ट',
      good: 'अच्छा',
      needsAttention: 'ध्यान चाहिए',
      viewDetails: 'विवरण देखें',
      acres: 'एकड़',
      kgPerHa: 'किलो/हेक्टेयर',
    },
  };

  const t = translations[language];
  const currentWeather = mockWeatherForecast[0];
  const yieldGap = getYieldGapData();
  const satelliteData = getSatelliteData();

  const getSoilHealthStatus = () => {
    const avg = (mockSoilHealth.nitrogen + mockSoilHealth.phosphorus + mockSoilHealth.potassium) / 3;
    if (avg >= 75) return { status: t.excellent, color: 'text-green-600', bg: 'bg-green-100' };
    if (avg >= 60) return { status: t.good, color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { status: t.needsAttention, color: 'text-red-600', bg: 'bg-red-100' };
  };

  const soilHealthStatus = getSoilHealthStatus();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <Sprout className="w-8 h-8 text-primary-600" />
                <span className="text-xl font-bold text-gray-900">
                  {language === 'en' ? 'OYO' : 'तउअ'}
                </span>
              </div>

              <div className="hidden md:flex space-x-4">
                <a href="/" className="text-gray-600 hover:text-gray-900 flex items-center">
                  <Home className="w-4 h-4 mr-1" />
                  {language === 'en' ? 'Home' : 'होम'}
                </a>
                <a href="/dashboard" className="text-primary-600 font-medium flex items-center">
                  <BarChart3 className="w-4 h-4 mr-1" />
                  {t.dashboard}
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-gray-900">
                <Bell className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <button
                onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
              >
                {language === 'en' ? 'हिं' : 'Eng'}
              </button>

              <button className="p-2 text-gray-600 hover:text-gray-900">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.welcome}, {language === 'en' ? 'Farmer' : 'किसान'}!
          </h1>
          <p className="text-gray-600 flex items-center">
            <MapPin className="w-4 h-4 mr-1" />
            {mockFarmData.location}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary-100 rounded-lg">
                <Navigation className="w-6 h-6 text-primary-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{mockFarmData.area}</span>
            </div>
            <h3 className="text-gray-600 text-sm font-medium">{t.totalArea}</h3>
            <p className="text-xs text-gray-500 mt-1">{t.acres}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Sprout className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{mockFarmData.cropType}</span>
            </div>
            <h3 className="text-gray-600 text-sm font-medium">{t.currentCrop}</h3>
            <p className="text-xs text-gray-500 mt-1">{mockFarmData.variety}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 ${soilHealthStatus.bg} rounded-lg`}>
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <span className={`text-lg font-bold ${soilHealthStatus.color}`}>
                {soilHealthStatus.status}
              </span>
            </div>
            <h3 className="text-gray-600 text-sm font-medium">{t.soilHealth}</h3>
            <p className="text-xs text-gray-500 mt-1">NPK: {mockSoilHealth.nitrogen}/{mockSoilHealth.phosphorus}/{mockSoilHealth.potassium}%</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Target className="w-6 h-6 text-yellow-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{yieldGap.yourPotential}</span>
            </div>
            <h3 className="text-gray-600 text-sm font-medium">{t.yieldForecast}</h3>
            <p className="text-xs text-gray-500 mt-1">{t.kgPerHa}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">{t.yieldTrend}</h2>
              <span className="text-sm text-gray-500">{t.currentSeason}</span>
            </div>

            <div className="h-64 flex items-end justify-between space-x-2">
              {mockYieldData.map((data, index) => {
                const maxYield = Math.max(...mockYieldData.map(d => Math.max(d.predicted, d.actual || 0)));
                const predictedHeight = (data.predicted / maxYield) * 100;
                const actualHeight = data.actual ? (data.actual / maxYield) * 100 : 0;

                return (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div className="w-full flex items-end justify-center space-x-1 h-48">
                      <div
                        className="bg-primary-200 rounded-t w-1/2 transition-all hover:bg-primary-300"
                        style={{ height: `${predictedHeight}%` }}
                        title={`Predicted: ${data.predicted}`}
                      ></div>
                      {data.actual > 0 && (
                        <div
                          className="bg-primary-600 rounded-t w-1/2 transition-all hover:bg-primary-700"
                          style={{ height: `${actualHeight}%` }}
                          title={`Actual: ${data.actual}`}
                        ></div>
                      )}
                    </div>
                    <span className="text-xs text-gray-600 mt-2">{data.month}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-center space-x-6 mt-4 pt-4 border-t">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary-200 rounded mr-2"></div>
                <span className="text-sm text-gray-600">Predicted</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary-600 rounded mr-2"></div>
                <span className="text-sm text-gray-600">Actual</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Current Weather</h2>
              <Cloud className="w-6 h-6 text-blue-500" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <Sun className="w-8 h-8 text-yellow-500 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Temperature</p>
                    <p className="text-2xl font-bold text-gray-900">{currentWeather.temperature}°C</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <Droplets className="w-8 h-8 text-blue-500 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Humidity</p>
                    <p className="text-2xl font-bold text-gray-900">{currentWeather.humidity}%</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <CloudRain className="w-8 h-8 text-blue-600 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Rainfall</p>
                    <p className="text-2xl font-bold text-gray-900">{currentWeather.rainfall}mm</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <Wind className="w-8 h-8 text-gray-500 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Wind Speed</p>
                    <p className="text-2xl font-bold text-gray-900">{currentWeather.windSpeed} km/h</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">{t.recentAlerts}</h2>
              <Bell className="w-5 h-5 text-gray-400" />
            </div>

            <div className="space-y-3">
              {mockAlerts.slice(0, 3).map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border-l-4 ${
                    alert.severity === 'warning'
                      ? 'bg-yellow-50 border-yellow-500'
                      : alert.severity === 'alert'
                      ? 'bg-red-50 border-red-500'
                      : 'bg-blue-50 border-blue-500'
                  }`}
                >
                  <div className="flex items-start">
                    <AlertTriangle
                      className={`w-5 h-5 mr-3 mt-0.5 ${
                        alert.severity === 'warning'
                          ? 'text-yellow-600'
                          : alert.severity === 'alert'
                          ? 'text-red-600'
                          : 'text-blue-600'
                      }`}
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{alert.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{alert.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">{t.marketPrices}</h2>
              <DollarSign className="w-5 h-5 text-gray-400" />
            </div>

            <div className="space-y-3">
              {mockMarketData.slice(0, 3).map((market, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{market.crop}</span>
                    <span
                      className={`text-sm font-semibold ${
                        market.trend === 'up'
                          ? 'text-green-600'
                          : market.trend === 'down'
                          ? 'text-red-600'
                          : 'text-gray-600'
                      }`}
                    >
                      {market.trend === 'up' ? '↑' : market.trend === 'down' ? '↓' : '→'}{' '}
                      ₹{market.marketPrice}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">MSP: ₹{market.msp}</span>
                    <span className="text-gray-500">{market.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <button className="bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl p-6 hover:shadow-lg transition text-left">
            <Cloud className="w-8 h-8 mb-3" />
            <h3 className="font-semibold text-lg mb-2">{t.viewWeather}</h3>
            <p className="text-sm text-primary-100">7-day forecast & alerts</p>
            <ChevronRight className="w-5 h-5 mt-2" />
          </button>

          <button className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl p-6 hover:shadow-lg transition text-left">
            <Droplets className="w-8 h-8 mb-3" />
            <h3 className="font-semibold text-lg mb-2">{t.checkSoil}</h3>
            <p className="text-sm text-green-100">Detailed nutrient analysis</p>
            <ChevronRight className="w-5 h-5 mt-2" />
          </button>

          <button className="bg-gradient-to-r from-yellow-600 to-yellow-700 text-white rounded-xl p-6 hover:shadow-lg transition text-left">
            <Award className="w-8 h-8 mb-3" />
            <h3 className="font-semibold text-lg mb-2">{t.getAdvisory}</h3>
            <p className="text-sm text-yellow-100">AI-powered recommendations</p>
            <ChevronRight className="w-5 h-5 mt-2" />
          </button>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl p-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Yield Gap Analysis</h2>
              <p className="text-purple-100 mb-4">
                Your potential vs benchmarks
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-purple-200">Your Potential</p>
                  <p className="text-3xl font-bold">{yieldGap.yourPotential}</p>
                </div>
                <div>
                  <p className="text-sm text-purple-200">Regional Avg</p>
                  <p className="text-3xl font-bold">{yieldGap.regionalAverage}</p>
                </div>
                <div>
                  <p className="text-sm text-purple-200">National Avg</p>
                  <p className="text-3xl font-bold">{yieldGap.nationalAverage}</p>
                </div>
                <div>
                  <p className="text-sm text-purple-200">Global Benchmark</p>
                  <p className="text-3xl font-bold">{yieldGap.globalBenchmark}</p>
                </div>
              </div>
            </div>
            <TrendingUp className="w-16 h-16 text-purple-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
