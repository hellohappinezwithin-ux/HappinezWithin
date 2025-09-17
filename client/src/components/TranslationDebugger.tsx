
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

export default function TranslationDebugger() {
  const { i18n } = useTranslation();
  
  useEffect(() => {
    console.log('🌐 i18n Debug Info:');
    console.log('Current language:', i18n.language);
    console.log('Available languages:', Object.keys(i18n.options.resources || {}));
    console.log('Resources loaded:', !!i18n.options.resources);
    
    const handleLanguageChanged = (lng: string) => {
      console.log('🔄 Language changed to:', lng);
    };

    i18n.on('languageChanged', handleLanguageChanged);
    
    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
    };
  }, [i18n]);
  
  if (process.env.NODE_ENV === 'development') {
    return (
      <div className="fixed bottom-4 left-4 bg-black/80 text-white px-3 py-2 rounded text-xs z-50">
        Lang: {i18n.language}
      </div>
    );
  }
  
  return null;
}
