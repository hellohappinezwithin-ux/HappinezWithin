import { useTranslation } from 'react-i18next';

export function useForceTranslation() {
  const { t, i18n } = useTranslation();
  return { t, i18n, currentLanguage: i18n.language };
}