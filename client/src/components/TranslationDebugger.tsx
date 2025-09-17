
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

export function useTranslationDebugger() {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    // Log current language and available resources
    console.log('Current language:', i18n.language);
    console.log('Available languages:', Object.keys(i18n.options.resources || {}));
    
    // Override t function to log missing translations
    const originalT = t;
    // @ts-ignore
    window.t = (key: string, options?: any) => {
      const result = originalT(key, options);
      if (result === key) {
        console.warn(`Missing translation for key: ${key} in language: ${i18n.language}`);
      }
      return result;
    };
  }, [i18n, t]);

  return { currentLanguage: i18n.language, t };
}

export default function TranslationDebugger() {
  const { currentLanguage } = useTranslationDebugger();
  
  if (process.env.NODE_ENV === 'development') {
    return (
      <div className="fixed bottom-4 left-4 bg-black/80 text-white px-3 py-2 rounded text-xs z-50">
        Lang: {currentLanguage}
      </div>
    );
  }
  
  return null;
}
