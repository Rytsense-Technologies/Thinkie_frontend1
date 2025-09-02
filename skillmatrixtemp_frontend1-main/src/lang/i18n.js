import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend';
import translationEN from './locales/en_US.json';
import translationMS from './locales/ms_MY.json';
import translationFR from './locales/fr_FR.json';
import translationDE from './locales/de_DE.json';
import translationJA from './locales/ja_JP.json';
import translationRU from './locales/ru_RU.json';
import translationES from './locales/es_ES.json';

const resources = {
  en: { translation: translationEN }, // English
  ms: { translation: translationMS }, // Malay
  fr: { translation: translationFR }, // French
  de: { translation: translationDE }, // German
  ja: { translation: translationJA }, // Japanese
  ru: { translation: translationRU }, // Russian
  es: { translation: translationES }, // Spanish
};

const fallbackLng = ['en', 'ms', 'fr', 'de', 'ja', 'ru', 'es'];
const availableLanguages = ['en', 'ms', 'fr', 'de', 'ja', 'ru', 'es'];

i18n
  .use(HttpApi)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: availableLanguages,
    fallbackLng,

    detection: {
      checkWhitelist: true,
    },

    debug: false,

    whitelist: availableLanguages,

    react: {
      useSuspense: false,
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
