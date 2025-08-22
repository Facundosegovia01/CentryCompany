import React from 'react';
import { HelpCircle, Mail, MapPin } from 'lucide-react';
import { translations, Language } from '../translations';

interface SupportPageProps {
  language: Language;
}

export function SupportPage({ language }: SupportPageProps) {
  const t = translations[language];

  return (
    <section className="pt-16 py-20 bg-gradient-to-br from-green-50 to-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {t.support.title}
          </h1>
          <p className="text-lg text-gray-600">{t.support.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.support.directContact}
            </h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-green-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">
                    {t.support.email}
                  </p>
                  <p className="text-gray-600">centrydev1@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center"></div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-green-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">
                    {t.support.location}
                  </p>
                  <p className="text-gray-600">{t.support.remoteSupport}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.support.helpResources}
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  {t.support.responseTime}
                </h4>
                <p className="text-gray-600">{t.support.responseTimeText}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  {t.support.supportTypes}
                </h4>
                <ul className="text-gray-600 space-y-1">
                  <li>• {t.support.supportType1}</li>
                  <li>• {t.support.supportType2}</li>
                  <li>• {t.support.supportType3}</li>
                  <li>• {t.support.supportType4}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl p-8 shadow-sm border border-green-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            {t.support.faq}
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                {t.support.faqQ1}
              </h4>
              <p className="text-gray-600">{t.support.faqA1}</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                {t.support.faqQ2}
              </h4>
              <p className="text-gray-600">{t.support.faqA2}</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                {t.support.faqQ3}
              </h4>
              <p className="text-gray-600">{t.support.faqA3}</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                {t.support.faqQ4}
              </h4>
              <p className="text-gray-600">{t.support.faqA4}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}