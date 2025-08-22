import React from 'react';
import { FileText } from 'lucide-react';
import { translations, Language } from '../translations';

interface TermsPageProps {
  language: Language;
}

export function TermsPage({ language }: TermsPageProps) {
  const t = translations[language];

  return (
    <section className="pt-16 py-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileText className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {t.terms.title}
          </h1>
          <p className="text-lg text-gray-600">{t.terms.lastUpdated}</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="bg-green-50 rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.terms.section1.title}
            </h3>
            <p className="text-gray-700 mb-6">{t.terms.section1.content}</p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.terms.section2.title}
            </h3>
            <p className="text-gray-700 mb-6">{t.terms.section2.content}</p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.terms.section3.title}
            </h3>
            <p className="text-gray-700 mb-4">{t.terms.section3.intro}</p>
            <ul className="text-gray-700 space-y-2 mb-6 ml-6">
              <li>• {t.terms.section3.item1}</li>
              <li>• {t.terms.section3.item2}</li>
              <li>• {t.terms.section3.item3}</li>
              <li>• {t.terms.section3.item4}</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.terms.section4.title}
            </h3>
            <p className="text-gray-700 mb-6">{t.terms.section4.content}</p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.terms.section5.title}
            </h3>
            <p className="text-gray-700 mb-6">{t.terms.section5.content}</p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.terms.section6.title}
            </h3>
            <p className="text-gray-700 mb-6">{t.terms.section6.content}</p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.terms.section7.title}
            </h3>
            <p className="text-gray-700 mb-6">{t.terms.section7.content}</p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.terms.section8.title}
            </h3>
            <p className="text-gray-700">
              {t.terms.section8.content} <strong>legal@centry.com</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}