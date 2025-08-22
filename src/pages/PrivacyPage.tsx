import React from 'react';
import { Shield } from 'lucide-react';
import { translations, Language } from '../translations';

interface PrivacyPageProps {
  language: Language;
}

export function PrivacyPage({ language }: PrivacyPageProps) {
  const t = translations[language];

  return (
    <section className="pt-16 py-20 bg-gradient-to-br from-green-50 to-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {t.privacy.title}
          </h1>
          <p className="text-lg text-gray-600">{t.privacy.lastUpdated}</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.privacy.section1.title}
            </h3>
            <p className="text-gray-700 mb-4">{t.privacy.section1.intro}</p>
            <ul className="text-gray-700 space-y-2 mb-6 ml-6">
              <li>• {t.privacy.section1.item1}</li>
              <li>• {t.privacy.section1.item2}</li>
              <li>• {t.privacy.section1.item3}</li>
              <li>• {t.privacy.section1.item4}</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.privacy.section2.title}
            </h3>
            <p className="text-gray-700 mb-4">{t.privacy.section2.intro}</p>
            <ul className="text-gray-700 space-y-2 mb-6 ml-6">
              <li>• {t.privacy.section2.item1}</li>
              <li>• {t.privacy.section2.item2}</li>
              <li>• {t.privacy.section2.item3}</li>
              <li>• {t.privacy.section2.item4}</li>
              <li>• {t.privacy.section2.item5}</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.privacy.section3.title}
            </h3>
            <p className="text-gray-700 mb-6">{t.privacy.section3.content}</p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.privacy.section4.title}
            </h3>
            <p className="text-gray-700 mb-6">{t.privacy.section4.content}</p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.privacy.section5.title}
            </h3>
            <p className="text-gray-700 mb-6">{t.privacy.section5.content}</p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.privacy.section6.title}
            </h3>
            <p className="text-gray-700 mb-4">{t.privacy.section6.intro}</p>
            <ul className="text-gray-700 space-y-2 mb-6 ml-6">
              <li>• {t.privacy.section6.item1}</li>
              <li>• {t.privacy.section6.item2}</li>
              <li>• {t.privacy.section6.item3}</li>
              <li>• {t.privacy.section6.item4}</li>
              <li>• {t.privacy.section6.item5}</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.privacy.section7.title}
            </h3>
            <p className="text-gray-700 mb-6">{t.privacy.section7.content}</p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.privacy.section8.title}
            </h3>
            <p className="text-gray-700">
              {t.privacy.section8.content} <strong>privacy@centry.com</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}