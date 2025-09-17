
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

export default function TranslationDebugger() {
  const { i18n, ready } = useTranslation();
  const [debugInfo, setDebugInfo] = useState({
    currentLang: '',
    ready: false,
    resourcesLoaded: false
  });
  
  useEffect(() => {
    const updateDebugInfo = () => {
      const info = {
        currentLang: i18n.language,
        ready: ready,
        resourcesLoaded: !!i18n.options.resources
      };
      
      setDebugInfo(info);
      
      console.log('🌐 i18n Debug Info:', {
        currentLanguage: i18n.language,
        availableLanguages: Object.keys(i18n.options.resources || {}),
        resourcesLoaded: !!i18n.options.resources,
        ready: ready,
        localStorage: localStorage.getItem('i18nextLng')
      });
    };

    updateDebugInfo();
    
    const handleLanguageChanged = (lng: string) => {
      console.log('🔄 Language changed to:', lng);
      updateDebugInfo();
    };

    const handleCustomLanguageChange = (event: CustomEvent) => {
      console.log('🔄 Custom language change event:', event.detail);
      updateDebugInfo();
    };

    i18n.on('languageChanged', handleLanguageChanged);
    window.addEventListener('languageChanged', handleCustomLanguageChange as EventListener);
    
    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
      window.removeEventListener('languageChanged', handleCustomLanguageChange as EventListener);
    };
  }, [i18n, ready]);
  
  if (process.env.NODE_ENV === 'development') {
    return (
      <div className="fixed bottom-4 left-4 bg-black/90 text-white px-3 py-2 rounded text-xs z-50 space-y-1">
        <div>Lang: {debugInfo.currentLang}</div>
        <div>Ready: {debugInfo.ready ? '✅' : '❌'}</div>
        <div>Resources: {debugInfo.resourcesLoaded ? '✅' : '❌'}</div>
      </div>
    );
  }
  
  return null;
}
