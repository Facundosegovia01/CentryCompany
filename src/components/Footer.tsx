import React from 'react';
import { Building2 } from 'lucide-react';
import { translations, Language } from '../translations';

interface FooterProps {
  language: Language;
  setCurrentPage: (page: string) => void;
}

export function Footer({ language, setCurrentPage }: FooterProps) {
  const t = translations[language];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold">Centry</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              {t.footer.description}
            </p>
            <p className="text-gray-400 text-sm">
              © 2025 Centry Solutions. {t.footer.rights}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.resources}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button
                  onClick={() => setCurrentPage('developer')}
                  className="hover:text-green-400 transition-colors"
                >
                  {t.nav.developer}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('support')}
                  className="hover:text-green-400 transition-colors"
                >
                  {t.nav.support}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('terms')}
                  className="hover:text-green-400 transition-colors"
                >
                  {t.nav.terms}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('privacy')}
                  className="hover:text-green-400 transition-colors"
                >
                  {t.nav.privacy}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.contact}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>centrydev1@gmail.com</li>
              <li>Google Workspace Marketplace</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}