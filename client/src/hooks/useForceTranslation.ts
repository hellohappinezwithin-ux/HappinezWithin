
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

export function useForceTranslation() {
  const { i18n, t } = useTranslation();
  const [, forceUpdate] = useState({});

  useEffect(() => {
    const handleLanguageChange = () => {
      // Force re-render by updating state
      forceUpdate({});
    };

    const handleCustomLanguageChange = () => {
      // Force re-render on custom language change event
      forceUpdate({});
    };

    i18n.on('languageChanged', handleLanguageChange);
    window.addEventListener('languagechange', handleCustomLanguageChange);
    
    return () => {
      i18n.off('languageChanged', handleLanguageChange);
      window.removeEventListener('languagechange', handleCustomLanguageChange);
    };
  }, [i18n]);

  return { t, i18n, currentLanguage: i18n.language };
}
