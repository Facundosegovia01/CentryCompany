import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DeveloperPage } from './pages/DeveloperPage';
import { SupportPage } from './pages/SupportPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { Language } from './translations';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [language, setLanguage] = useState<Language>('es');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLanguage = () => setLanguage(language === 'es' ? 'en' : 'es');

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage language={language} setCurrentPage={setCurrentPage} />;
      case 'developer':
        return <DeveloperPage language={language} />;
      case 'support':
        return <SupportPage language={language} />;
      case 'terms':
        return <TermsPage language={language} />;
      case 'privacy':
        return <PrivacyPage language={language} />;
      default:
        return <HomePage language={language} setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation
        isMenuOpen={isMenuOpen}
        toggleMenu={toggleMenu}
        language={language}
        toggleLanguage={toggleLanguage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <main>{renderCurrentPage()}</main>

      <Footer language={language} setCurrentPage={setCurrentPage} />
    </div>
  );
}

export default App;