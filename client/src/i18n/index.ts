
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import hi from './locales/hi.json';
import gu from './locales/gu.json';

const resources = {
  en: { translation: en },
  hi: { translation: hi },
  gu: { translation: gu },
};

// Initialize i18n
const initializeI18n = async () => {
  await i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: 'en',
      debug: false,
      lng: localStorage.getItem('i18nextLng') || 'en',
      interpolation: {
        escapeValue: false,
      },
      detection: {
        order: ['localStorage', 'navigator', 'htmlTag'],
        caches: ['localStorage'],
      },
      react: {
        useSuspense: false,
        bindI18n: 'languageChanged loaded',
        bindI18nStore: 'added removed',
        transEmptyNodeValue: '',
        transSupportBasicHtmlNodes: true,
        transKeepBasicHtmlNodesFor: ['br', 'strong', 'i'],
      },
    });

  console.log('🌐 i18n initialized with language:', i18n.language);
};

// Initialize immediately
initializeI18n();

// Enhanced language change handler
i18n.on('languageChanged', (lng) => {
  console.log('🌐 Language changed to:', lng);
  
  // Update localStorage
  localStorage.setItem('i18nextLng', lng);
  
  // Update document language
  document.documentElement.lang = lng;
  
  // Dispatch custom event for components that need to re-render
  window.dispatchEvent(new CustomEvent('languageChanged', { 
    detail: { 
      language: lng,
      timestamp: Date.now()
    } 
  }));
  
  // Force React to re-render all components
  setTimeout(() => {
    window.dispatchEvent(new Event('resize'));
  }, 100);
});

export default i18n;
