import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSettings = () => {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const lang = params.get('lang');
    if (lang && (lang.includes('en') || lang.includes('ms'))) {
      const languageCode = lang.slice(0, 2);
      i18n.changeLanguage(languageCode);
    }
  }, [location.search]);

  return<></>
};

export default LanguageSettings;
