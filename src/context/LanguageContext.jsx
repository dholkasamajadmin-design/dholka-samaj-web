import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  // Requirement: Website should open in English by default.
  const [lang, setLang] = useState(() => {
    try {
      const stored = localStorage.getItem('dholka_samaj_language');
      // If user previously made an explicit choice, honor it; otherwise English by default!
      return stored === 'gu' || stored === 'en' ? stored : 'en';
    } catch (e) {
      return 'en';
    }
  });

  const [showLanguageModal, setShowLanguageModal] = useState(false);

  // Prevent browser Google Translate from overriding the app's native EN/GU switcher
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('translate', 'no');
    document.documentElement.classList.add('notranslate');
  }, [lang]);

  const setLanguage = (selectedLang) => {
    const validLang = selectedLang === 'gu' ? 'gu' : 'en';
    setLang(validLang);
    try {
      localStorage.setItem('dholka_samaj_language', validLang);
      localStorage.setItem('dholka_samaj_language_selected', 'true');
    } catch (e) {
      console.error("Failed to persist language:", e);
    }
  };

  const toggleLanguage = () => {
    const next = lang === 'en' ? 'gu' : 'en';
    setLanguage(next);
  };

  const t = translations[lang] || translations.en;

  return (
    <LanguageContext.Provider value={{ 
      lang, 
      setLanguage, 
      toggleLanguage, 
      showLanguageModal, 
      setShowLanguageModal, 
      t 
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
