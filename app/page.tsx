'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Sprout,
  Cloud,
  TrendingUp,
  Smartphone,
  Globe,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Droplets,
  Bug,
  DollarSign
} from 'lucide-react';

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');

  const translations = {
    en: {
      heroTitle: 'Transform Your Oilseed Farming',
      heroSubtitle: 'AI-powered platform to maximize yields and reduce import dependency',
      getStarted: 'Get Started',
      learnMore: 'Learn More',
      featuresTitle: 'Key Features',
      statsTitle: 'Impact Metrics',
    },
    hi: {
      heroTitle: 'अपनी तिलहन खेती को बदलें',
      heroSubtitle: 'उपज को अधिकतम करने और आयात निर्भरता को कम करने के लिए एआई-संचालित मंच',
      getStarted: 'शुरू करें',
      learnMore: 'और जानें',
      featuresTitle: 'मुख्य विशेषताएं',
      statsTitle: 'प्रभाव मेट्रिक्स',
    },
  };

  const t = translations[language];

  const features = [
    {
      icon: <TrendingUp className="w-12 h-12 text-primary-600" />,
      title: language === 'en' ? 'Yield Prediction' : 'उपज पूर्वानुमान',
      description: language === 'en'
        ? 'Advanced ML models predict potential yields based on multiple factors'
        : 'उन्नत एमएल मॉडल कई कारकों के आधार पर संभावित उपज की भविष्यवाणी करते हैं',
    },
    {
      icon: <Smartphone className="w-12 h-12 text-primary-600" />,
      title: language === 'en' ? 'Precision Advisory' : 'सटीक सलाह',
      description: language === 'en'
        ? 'Real-time recommendations for irrigation, pest control, and fertilization'
        : 'सिंचाई, कीट नियंत्रण और उर्वरक के लिए वास्तविक समय की सिफारिशें',
    },
    {
      icon: <Cloud className="w-12 h-12 text-primary-600" />,
      title: language === 'en' ? 'Weather Insights' : 'मौसम की जानकारी',
      description: language === 'en'
        ? 'Hyperlocal weather forecasts and climate pattern analysis'
        : 'हाइपरलोकल मौसम पूर्वानुमान और जलवायु पैटर्न विश्लेषण',
    },
    {
      icon: <DollarSign className="w-12 h-12 text-primary-600" />,
      title: language === 'en' ? 'Market Intelligence' : 'बाजार खुफिया',
      description: language === 'en'
        ? 'Price trends and optimal selling recommendations'
        : 'मूल्य रुझान और इष्टतम बिक्री सिफारिशें',
    },
    {
      icon: <Droplets className="w-12 h-12 text-primary-600" />,
      title: language === 'en' ? 'Soil Health Monitoring' : 'मिट्टी स्वास्थ्य निगरानी',
      description: language === 'en'
        ? 'Real-time soil health analysis and nutrient management'
        : 'वास्तविक समय मिट्टी स्वास्थ्य विश्लेषण और पोषक तत्व प्रबंधन',
    },
    {
      icon: <Bug className="w-12 h-12 text-primary-600" />,
      title: language === 'en' ? 'Pest Management' : 'कीट प्रबंधन',
      description: language === 'en'
        ? 'Early pest detection and AI-powered control strategies'
        : 'प्रारंभिक कीट पहचान और एआई-संचालित नियंत्रण रणनीतियाँ',
    },
  ];

  const stats = [
    {
      value: '35%',
      label: language === 'en' ? 'Average Yield Increase' : 'औसत उपज वृद्धि',
    },
    {
      value: '50K+',
      label: language === 'en' ? 'Farmers Benefited' : 'लाभान्वित किसान',
    },
    {
      value: '15%',
      label: language === 'en' ? 'Import Reduction Potential' : 'आयात कमी क्षमता',
    },
    {
      value: '₹8000/acre',
      label: language === 'en' ? 'Cost Savings' : 'लागत बचत',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Sprout className="w-8 h-8 text-primary-600" />
              <span className="text-xl font-bold text-gray-900">
                {language === 'en' ? 'Oilseed Yield Optimizer' : 'तिलहन उपज अनुकूलक'}
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50 transition"
              >
                {language === 'en' ? 'हिंदी' : 'English'}
              </button>
              <Link
                href="/dashboard"
                className="px-6 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition"
              >
                {language === 'en' ? 'Dashboard' : 'डैशबोर्ड'}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-primary-100 rounded-full">
                <Sprout className="w-16 h-16 text-primary-600" />
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 animate-fade-in">
              {t.heroTitle}
            </h1>

            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {t.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition shadow-lg hover:shadow-xl"
              >
                {t.getStarted}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>

              <a
                href="#features"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-primary-600 bg-white border-2 border-primary-600 rounded-lg hover:bg-primary-50 transition"
              >
                {t.learnMore}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {t.featuresTitle}
            </h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition border border-gray-100 hover:border-primary-300"
              >
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {t.statsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white bg-opacity-10 backdrop-blur-lg rounded-xl"
              >
                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-lg text-primary-100">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {language === 'en' ? 'Atmanirbhar Bharat Initiative' : 'आत्मनिर्भर भारत पहल'}
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  {language === 'en'
                    ? 'Supporting India\'s mission to reduce oilseed import dependency by empowering farmers with AI-driven insights and precision agriculture techniques.'
                    : 'एआई-संचालित अंतर्दृष्टि और सटीक कृषि तकनीकों के साथ किसानों को सशक्त बनाकर तिलहन आयात निर्भरता को कम करने के भारत के मिशन का समर्थन करना।'}
                </p>
                <ul className="space-y-3">
                  {[
                    language === 'en' ? 'Close yield gaps to global standards' : 'वैश्विक मानकों के लिए उपज अंतर को बंद करें',
                    language === 'en' ? 'Reduce ₹16B annual import costs' : '₹16B वार्षिक आयात लागत कम करें',
                    language === 'en' ? 'Improve farmer incomes by 35%' : 'किसान आय में 35% सुधार करें',
                    language === 'en' ? 'Sustainable agriculture practices' : 'टिकाऊ कृषि प्रथाएं',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-primary-50 rounded-lg">
                  <BarChart3 className="w-8 h-8 text-primary-600 mb-2" />
                  <div className="text-2xl font-bold text-gray-900">2800</div>
                  <div className="text-sm text-gray-600">
                    {language === 'en' ? 'Global Benchmark (kg/ha)' : 'वैश्विक बेंचमार्क (किलो/हेक्टेयर)'}
                  </div>
                </div>

                <div className="p-4 bg-secondary-50 rounded-lg">
                  <Globe className="w-8 h-8 text-secondary-600 mb-2" />
                  <div className="text-2xl font-bold text-gray-900">950</div>
                  <div className="text-sm text-gray-600">
                    {language === 'en' ? 'India Average (kg/ha)' : 'भारत औसत (किलो/हेक्टेयर)'}
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <TrendingUp className="w-8 h-8 text-green-600 mb-2" />
                  <div className="text-2xl font-bold text-gray-900">72%</div>
                  <div className="text-sm text-gray-600">
                    {language === 'en' ? 'Rainfed Cultivation' : 'वर्षा आधारित खेती'}
                  </div>
                </div>

                <div className="p-4 bg-red-50 rounded-lg">
                  <AlertTriangle className="w-8 h-8 text-red-600 mb-2" />
                  <div className="text-2xl font-bold text-gray-900">56%</div>
                  <div className="text-sm text-gray-600">
                    {language === 'en' ? 'Import Dependency' : 'आयात निर्भरता'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sprout className="w-6 h-6" />
                <span className="text-lg font-semibold">
                  {language === 'en' ? 'Oilseed Yield Optimizer' : 'तिलहन उपज अनुकूलक'}
                </span>
              </div>
              <p className="text-gray-400">
                {language === 'en'
                  ? 'Empowering Indian farmers with AI-driven insights for better yields and sustainable agriculture.'
                  : 'बेहतर उपज और टिकाऊ कृषि के लिए एआई-संचालित अंतर्दृष्टि के साथ भारतीय किसानों को सशक्त बनाना।'}
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">
                {language === 'en' ? 'Quick Links' : 'त्वरित लिंक'}
              </h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
                <li><Link href="/dashboard" className="hover:text-white">Weather</Link></li>
                <li><Link href="/dashboard" className="hover:text-white">Market</Link></li>
                <li><Link href="/dashboard" className="hover:text-white">Advisories</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">
                {language === 'en' ? 'Contact' : 'संपर्क'}
              </h4>
              <p className="text-gray-400">
                {language === 'en' ? 'Support:' : 'सहायता:'} support@oilseedoptimizer.in
              </p>
              <p className="text-gray-400 mt-2">
                {language === 'en' ? 'Toll-Free:' : 'टोल-फ्री:'} 1800-XXX-XXXX
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Oilseed Yield Optimizer. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
