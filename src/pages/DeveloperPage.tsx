import React from 'react';
import { Users, ChevronRight } from 'lucide-react';
import { translations, Language } from '../translations';

interface DeveloperPageProps {
  language: Language;
}

export function DeveloperPage({ language }: DeveloperPageProps) {
  const t = translations[language];

  return (
    <section className="pt-16 py-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Users className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {t.developer.title}
          </h1>
          <p className="text-lg text-gray-600">{t.developer.subtitle}</p>
        </div>

        <div className="bg-green-50 rounded-2xl p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.developer.aboutTeam}
              </h3>
              <p className="text-gray-700 mb-4">
                {t.developer.aboutTeamText1}
              </p>
              <p className="text-gray-700 mb-4">
                {t.developer.aboutTeamText2}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.developer.developmentProcess}
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <ChevronRight className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                  {t.developer.process1}
                </li>
                <li className="flex items-center text-gray-700">
                  <ChevronRight className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                  {t.developer.process2}
                </li>
                <li className="flex items-center text-gray-700">
                  <ChevronRight className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                  {t.developer.process3}
                </li>
                <li className="flex items-center text-gray-700">
                  <ChevronRight className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                  {t.developer.process4}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-green-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.developer.contactInfo}
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-700">
                  <strong>{t.developer.company}:</strong> Centry Solutions
                </p>
                <p className="text-gray-700">
                  <strong>{t.developer.website}:</strong> -{' '}
                </p>
              </div>
              <div>
                <p className="text-gray-700">
                  <strong>{t.developer.supportEmail}: </strong>
                  centrydev1@gmail.com
                </p>
                <p className="text-gray-700">
                  <strong>{t.developer.privacyPolicy}:</strong>{' '}
                  {t.developer.availableOnPage}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}