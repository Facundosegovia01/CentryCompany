import React from 'react';
import { Menu, X, Building2, Globe } from 'lucide-react';
import { translations, Language } from '../translations';

interface NavigationProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  language: Language;
  toggleLanguage: () => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export function Navigation({ 
  isMenuOpen, 
  toggleMenu, 
  language, 
  toggleLanguage, 
  currentPage, 
  setCurrentPage 
}: NavigationProps) {
  const t = translations[language];

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    toggleMenu();
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-green-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button 
            onClick={() => setCurrentPage('home')}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">Centry</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => setCurrentPage('home')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'home'
                  ? 'text-green-600'
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              {t.nav.home}
            </button>
            <button
              onClick={() => setCurrentPage('developer')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'developer'
                  ? 'text-green-600'
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              {t.nav.developer}
            </button>
            <button
              onClick={() => setCurrentPage('support')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'support'
                  ? 'text-green-600'
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              {t.nav.support}
            </button>
            <button
              onClick={() => setCurrentPage('terms')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'terms'
                  ? 'text-green-600'
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              {t.nav.terms}
            </button>
            <button
              onClick={() => setCurrentPage('privacy')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'privacy'
                  ? 'text-green-600'
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              {t.nav.privacy}
            </button>
          </div>

          {/* Language toggle and Mobile menu button */}
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 px-3 py-1 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors border border-gray-300 rounded-md hover:border-green-600"
            >
              <Globe className="w-4 h-4" />
              <span>{language.toUpperCase()}</span>
            </button>
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-600 hover:text-green-600 transition-colors"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-green-100">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button
              onClick={() => navigateTo('home')}
              className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
            >
              {t.nav.home}
            </button>
            <button
              onClick={() => navigateTo('developer')}
              className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
            >
              {t.nav.developer}
            </button>
            <button
              onClick={() => navigateTo('support')}
              className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
            >
              {t.nav.support}
            </button>
            <button
              onClick={() => navigateTo('terms')}
              className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
            >
              {t.nav.terms}
            </button>
            <button
              onClick={() => navigateTo('privacy')}
              className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
            >
              {t.nav.privacy}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}