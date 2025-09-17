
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

    i18n.on('languageChanged', handleLanguageChange);
    
    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  return { t, i18n };
}
