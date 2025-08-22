import React from 'react';
import { Building2, BarChart3, Zap, Settings, Users } from 'lucide-react';
import { translations, Language } from '../translations';

interface HomePageProps {
  language: Language;
  setCurrentPage: (page: string) => void;
}

export function HomePage({ language, setCurrentPage }: HomePageProps) {
  const t = translations[language];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-16 pb-20 bg-gradient-to-br from-green-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              {t.hero.title}
              <span className="text-green-600 block">
                {t.hero.titleHighlight}
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-lg">
                {t.hero.viewApps}
              </button>
              <button
                onClick={() => setCurrentPage('support')}
                className="px-8 py-3 border-2 border-green-600 text-green-600 font-semibold rounded-lg hover:bg-green-600 hover:text-white transition-colors"
              >
                {t.hero.contact}
              </button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t.features.stockControl.title}
              </h3>
              <p className="text-gray-600">
                {t.features.stockControl.description}
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t.features.integration.title}
              </h3>
              <p className="text-gray-600">
                {t.features.integration.description}
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Settings className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t.features.easySetup.title}
              </h3>
              <p className="text-gray-600">
                {t.features.easySetup.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Information */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t.developer.title}
            </h2>
            <p className="text-lg text-gray-600">{t.developer.subtitle}</p>
          </div>

          <div className="bg-green-50 rounded-2xl p-8">
            <div className="text-center">
              <p className="text-gray-700 mb-6 text-lg">
                {t.developer.aboutTeamText1}
              </p>
              <button
                onClick={() => setCurrentPage('developer')}
                className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
              >
                {t.nav.developer}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}