
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

export function useTranslationDebugger() {
  const { i18n, t } = useTranslation();
  const [missingKeys, setMissingKeys] = useState<string[]>([]);

  useEffect(() => {
    console.log('🌐 i18n Debug Info:');
    console.log('Current language:', i18n.language);
    console.log('Available languages:', Object.keys(i18n.options.resources || {}));
    console.log('Resources loaded:', !!i18n.options.resources);
    
    // Check if resources are properly loaded
    const currentResources = i18n.getResourceBundle(i18n.language, 'translation');
    console.log('Current language resources:', currentResources ? 'Loaded' : 'Missing');
    
    // Log a sample translation to verify it works
    const sampleTranslation = t('nav.home');
    console.log('Sample translation (nav.home):', sampleTranslation);
    
    if (sampleTranslation === 'nav.home') {
      console.error('⚠️ Translation not working! Key returned as-is.');
    }
  }, [i18n, t, i18n.language]);

  const trackMissingKey = (key: string) => {
    if (!missingKeys.includes(key)) {
      setMissingKeys(prev => [...prev, key]);
      console.warn(`🔍 Missing translation: ${key} [${i18n.language}]`);
    }
  };

  return { currentLanguage: i18n.language, t, trackMissingKey, missingKeys };
}

export default function TranslationDebugger() {
  const { currentLanguage, missingKeys } = useTranslationDebugger();
  
  if (process.env.NODE_ENV === 'development') {
    return (
      <div className="fixed bottom-4 left-4 bg-black/90 text-white p-3 rounded-lg text-xs z-50 max-w-xs">
        <div className="font-bold mb-1">🌐 i18n Debug</div>
        <div>Language: {currentLanguage}</div>
        {missingKeys.length > 0 && (
          <div className="mt-2">
            <div className="text-red-300">Missing Keys:</div>
            <div className="max-h-20 overflow-y-auto text-xs">
              {missingKeys.slice(-3).map((key, idx) => (
                <div key={idx} className="text-red-200">• {key}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
  
  return null;
}
